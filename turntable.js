"use strict";

// Each file is a single Blender rig. The painted meshes stay on the GPU while
// the player interpolates two adjacent 30 Hz samples for each moving part.
function turntable(stage) {
  const canvas=stage.querySelector("canvas"), status=stage.querySelector("[role=status]");
  const controls=stage.querySelector(".motion"), play=controls.querySelector("[data-play]");
  const slider=controls.querySelector("input"), poster=stage.querySelector("img");
  const gl=canvas.getContext("webgl2",{alpha:true,antialias:true,premultipliedAlpha:false});
  let program,uniforms,request,animation,previous,rig,drag;
  let yaw=0,frame=0,visible=false,playing=!matchMedia("(prefers-reduced-motion: reduce)").matches;
  const matrix=new Float32Array(12);

  function init(){
    program=gl.createProgram();
    function source(type,code){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,"#version 300 es\n"+code);
      gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program,shader);
      gl.deleteShader(shader);
    }
    source(gl.VERTEX_SHADER,`
      precision highp float;
      layout(location=0) in vec3 p;
      layout(location=1) in vec3 n;
      layout(location=2) in float finish;
      layout(location=3) in vec4 tint;
      uniform mat3x4 pose;
      uniform mat3 view;
      uniform vec3 center, scale;
      uniform float lift;
      uniform bool shadow;
      out vec2 screen;
      out vec3 normal;
      out vec4 paint;
      flat out int kind;
      void main(){
        vec3 world=vec4(p,1.)*pose-center;
        if(shadow){
          world.xy += vec2(.12,.16)*world.z;
          world.z=0.;
        }
        vec3 pos=(view*world)*scale;
        pos.y+=shadow?-.70:lift;
        screen=pos.xy;
        gl_Position=vec4(screen,shadow?.99:pos.z,1.);
        normal=view*inverse(mat3(pose))*n;
        paint=tint;
        kind=int(finish);
      }`);
    source(gl.FRAGMENT_SHADER,`
      precision highp float;
      in vec2 screen;
      in vec3 normal;
      in vec4 paint;
      flat in int kind;
      uniform bool shadow;
      out vec4 result;
      void main(){
        if(shadow){
          float edge=length((screen+vec2(0.,.7))/vec2(.68,.26));
          result=vec4(.015,.045,.068,.28*(1.-smoothstep(.48,.94,edge)));
          return;
        }
        vec3 n=normalize(normal), light=normalize(vec3(-.46,.76,.72));
        vec3 key=vec3(1.11,.96,.81);
        float diff=max(0.,dot(n,light)*.84+.16);
        float spec=max(0.,dot(n,normalize(light+vec3(0,0,1))));
        float rim=pow(1.-max(0.,n.z),3.);
        float sky=clamp(.58+.5*n.y,0.,1.);
        vec3 day=mix(vec3(.30,.18,.23),vec3(.36,.51,.69),sky);
        vec3 dye=pow(paint.rgb,vec3(2.2));
        vec3 c=dye*(day+key*diff);
        if(kind==2 || kind==5){
          c+=mix(dye,vec3(1.,.91,.71),.39)*key*(2.1*pow(spec,37.)+.44*pow(spec,8.));
          c+=vec3(.96,.78,.52)*rim*(.11+.35*sky);
          if(kind==5)c+=dye*.28+vec3(.24,.48,.81)*rim;
        }else if(kind==3 || kind==10){
          c=dye*1.29+sqrt(dye)*.54+vec3(.08,.04,.018);
        }else{
          c+=key*pow(spec,kind==13?36.:15.)*(kind==13?.24:.043);
          c+=rim*(dye*.25+vec3(.05,.09,.15))*(.35+.65*sky);
        }
        c*=max(.28,1.-paint.a*1.18);
        result=vec4(pow(c,vec3(1./2.2)),1.);
      }`);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    uniforms={};
    for(const key of ["center","scale","lift","shadow","view","pose"])uniforms[key]=gl.getUniformLocation(program,key);
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
  }

  function upload(data){
    const [magic,count,length,pose]=new Uint32Array(data,0,4);
    if(magic!==0x31304456)throw Error("Unsupported model");
    const [x,y,z,width,bottom,top,tilt]=new Float32Array(data,16,7);
    const parts=[];
    let pos=44;
    for(let i=0;i<count;i++){
      const [samples,vertices,indices]=new Uint32Array(data,pos,3);
      const poses=new Float32Array(data,pos+12,samples*12);
      pos+=12+poses.byteLength;
      const vao=gl.createVertexArray();
      gl.bindVertexArray(vao);
      function buffer(type,size){
        const b=gl.createBuffer();
        gl.bindBuffer(type,b);
        gl.bufferData(type,new Uint8Array(data,pos,size),gl.STATIC_DRAW);
        pos+=size;
        return b;
      }
      const points=buffer(gl.ARRAY_BUFFER,vertices*20);
      const faces=buffer(gl.ELEMENT_ARRAY_BUFFER,indices*2);
      if(indices%2)pos+=2;
      gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);
      gl.vertexAttribPointer(1,3,gl.BYTE,true,20,12);
      gl.vertexAttribPointer(2,1,gl.UNSIGNED_BYTE,false,20,15);
      gl.vertexAttribPointer(3,4,gl.UNSIGNED_BYTE,true,20,16);
      for(let j=0;j<4;j++)gl.enableVertexAttribArray(j);
      parts.push({vao,points,faces,poses,samples,indices});
    }
    frame=pose%length;
    slider.max=length-1;
    gl.uniform3f(uniforms.center,x,y,z);
    return {parts,length,width,bottom,top,tilt};
  }

  function draw(){
    if(!rig)return;
    const ratio=Math.min(2,window.devicePixelRatio||1);
    const w=Math.round(canvas.clientWidth*ratio), h=Math.round(canvas.clientHeight*ratio);
    if(!w || !h)return;
    if(canvas.width!==w || canvas.height!==h){canvas.width=w;canvas.height=h;}
    gl.viewport(0,0,w,h);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const c=Math.cos(yaw),s=Math.sin(yaw),u=Math.cos(rig.tilt),v=Math.sin(rig.tilt);
    gl.uniformMatrix3fv(uniforms.view,false,[c,-s*v,s*u, s,c*v,-c*u, 0,u,v]);
    const {top,bottom,width}=rig;
    const scale=Math.min(1.8/(top-bottom),1.84*w/(width*h));
    const lift=rig.flying?-(top+bottom)*scale/2:Math.min(.9-top*scale,Math.max(-.7,-.9-bottom*scale));
    gl.uniform1f(uniforms.lift,lift);
    gl.uniform3f(uniforms.scale,scale*h/w,scale,-.65/Math.max(top,width));
    const a=Math.floor(frame),t=frame-a;
    slider.value=a;
    for(const shadow of [true,false]){
      gl.uniform1i(uniforms.shadow,shadow);
      for(const part of rig.parts){
        const i=a%part.samples*12,j=(a+1)%part.samples*12;
        for(let k=0;k<12;k++)matrix[k]=part.poses[i+k]*(1-t)+part.poses[j+k]*t;
        gl.uniformMatrix3x4fv(uniforms.pose,false,matrix);
        gl.bindVertexArray(part.vao);
        gl.drawElements(gl.TRIANGLES,part.indices,gl.UNSIGNED_SHORT,0);
      }
    }
    gl.bindVertexArray(null);
  }
  function tick(now){
    if(previous)frame=(frame+Math.min(80,now-previous)*rig.length/rig.period)%rig.length;
    previous=now;
    draw();
    animation=requestAnimationFrame(tick);
  }
  function update(){
    cancelAnimationFrame(animation);
    previous=0;
    play.textContent=playing?"Pause":"Play";
    play.setAttribute("aria-label",playing?"Pause animation":"Play animation");
    if(visible && playing && rig && !document.hidden)animation=requestAnimationFrame(tick);
  }
  function reset(){
    request?.abort();
    cancelAnimationFrame(animation);
    if(!rig)return;
    for(const part of rig.parts){
      gl.deleteBuffer(part.points);
      gl.deleteBuffer(part.faces);
      gl.deleteVertexArray(part.vao);
    }
    rig=null;
  }
  function fallback(){
    reset();
    stage.classList.remove("ready");
    status.textContent="Portrait view · 3D unavailable";
    controls.hidden=true;
    canvas.tabIndex=-1;
    canvas.setAttribute("aria-hidden","true");
  }
  const resize=new ResizeObserver(draw);
  resize.observe(canvas);
  const onScreen=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()});
  onScreen.observe(canvas);
  document.addEventListener("visibilitychange",update);
  canvas.addEventListener("webglcontextlost",fallback);
  play.onclick=()=>{playing=!playing;update()};
  slider.oninput=()=>{playing=false;frame=Number(slider.value);update();draw()};
  for(const b of stage.querySelectorAll("[data-turn]"))b.onclick=()=>{yaw-=Number(b.dataset.turn)*Math.PI/6;draw()};
  canvas.onpointerdown=e=>{
    if(!rig || !e.isPrimary || e.button!==0)return;
    drag={yaw,x:e.clientX};
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(!drag || !canvas.hasPointerCapture(e.pointerId))return;
    yaw=drag.yaw+(drag.x-e.clientX)*Math.PI*2/canvas.clientWidth;
    draw();
  };
  canvas.onlostpointercapture=()=>{drag=null};
  canvas.onkeydown=e=>{
    if(e.key==="ArrowLeft" || e.key==="ArrowRight"){
      e.preventDefault();
      yaw-=(e.key==="ArrowLeft"?-1:1)*Math.PI/12;
      draw();
    }
    if(e.key===" "){e.preventDefault();play.click()}
  };
  return {
    async show(creature){
      reset();
      const {id,name}=creature;
      const flying=creature.type==="Dragon" || id==="GaleMoth" || id==="Ashwing";
      stage.classList.remove("ready");
      controls.hidden=true;
      canvas.tabIndex=-1;
      canvas.setAttribute("aria-hidden","true");
      poster.src="portraits/"+id+".webp?v=21";
      poster.alt=name;
      status.textContent="Loading model…";
      if(!gl || !window.DecompressionStream){fallback();return}
      const abort=request=new AbortController();
      try{
        if(!program)init();
        const response=await fetch("models/"+id+".bin?v=21",{signal:abort.signal});
        if(!response.ok)throw Error("Model unavailable");
        const bytes=await new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
        if(abort.signal.aborted)return;
        rig=upload(bytes);
        rig.period=id==="CinderHare"?1250:id==="GaleMoth"?1100:flying?2450:2800;
        rig.flying=flying;
        yaw=flying?.75:.66;
        canvas.tabIndex=0;
        canvas.removeAttribute("aria-hidden");
        canvas.setAttribute("aria-label",name+" in 3D. Use left and right arrows to rotate, space to play or pause.");
        stage.classList.add("ready");
        status.textContent="Drag to rotate";
        controls.hidden=false;
        draw();
        update();
      }catch(error){
        if(!abort.signal.aborted){console.warn("Bestiary",error);fallback()}
      }
    },
    dispose(){
      reset();
      resize.disconnect();
      onScreen.disconnect();
      document.removeEventListener("visibilitychange",update);
      canvas.removeEventListener("webglcontextlost",fallback);
      if(program)gl.deleteProgram(program);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}

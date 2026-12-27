var Pn=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Ym=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Sr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function tn(i,e,t){return Math.max(e,Math.min(t,i))}function L0(i,e){return(i%e+e)%e}function Qc(i,e,t){return(1-t)*i+t*e}function Hr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function An(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Fd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function D0(){let i=to("canvas");return i.style.display="block",i}function $r(i){i in yf||(yf[i]=!0,console.warn(i))}function U0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function N0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function F0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function il(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xs.fromArray(i,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),c=e.dot(xs),u=t.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>a)return!1}return!0}function gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Y0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let u=c-127;u<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):u<-14?(n[c]=1024>>-u-14,n[c|256]=1024>>-u-14|32768,s[c]=-u-1,s[c|256]=-u-1):u<=15?(n[c]=u+15<<10,n[c|256]=u+15<<10|32768,s[c]=13,s[c|256]=13):u<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let u=c<<13,h=0;for(;(u&8388608)===0;)u<<=1,h-=8388608;u&=-8388609,h+=947912704,r[c]=u|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function $0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=tn(i,-65504,65504),Ci.floatView[0]=i;let e=Ci.uint32View[0],t=e>>23&511;return Ci.baseTable[t]+((e&8388607)>>Ci.shiftTable[t])}function Z0(i){let e=i>>10;return Ci.uint32View[0]=Ci.mantissaTable[Ci.offsetTable[e]+(i&1023)]+Ci.exponentTable[e],Ci.floatView[0]}function K0(i,e,t,n,s,r,o,a){let c;if(e.side===pn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ss,a),c===null)return null;ha.copy(a),ha.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(ha);return u<t.near||u>t.far?null:{distance:u,point:ha.clone(),object:i}}function fa(i,e,t,n,s,r,o,a,c,u){i.getVertexPosition(a,aa),i.getVertexPosition(c,ca),i.getVertexPosition(u,la);let h=K0(i,e,t,n,aa,ca,la,zf);if(h){let l=new D;Es.getBarycoord(zf,aa,ca,la,l),s&&(h.uv=Es.getInterpolatedAttribute(s,a,c,u,l,new Me)),r&&(h.uv1=Es.getInterpolatedAttribute(r,a,c,u,l,new Me)),o&&(h.normal=Es.getInterpolatedAttribute(o,a,c,u,l,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:u,normal:new D,materialIndex:0};Es.getNormal(aa,ca,la,f.normal),h.face=f,h.barycoord=l}return h}function mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=mr(i[t]);for(let s in n)e[s]=n[s]}return e}function j0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}function Hd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sg(i){let e=new WeakMap;function t(a,c){let u=a.array,h=a.usage,l=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,h),a.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:l}}function n(a,c,u){let h=c.array,l=c.updateRanges;if(i.bindBuffer(u,a),l.length===0)i.bufferSubData(u,0,h);else{l.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<l.length;d++){let m=l[f],x=l[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,l[f]=x)}l.length=f+1;for(let d=0,m=l.length;d<m;d++){let x=l[d];i.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,c),u.version=a.version}}return{get:s,remove:r,update:o}}function Bv(i,e,t,n,s,r,o){let a=new qe(0),c=r===!0?0:1,u,h,l=null,f=0,d=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,v=m(y);v===null?p(a,c):v&&v.isColor&&(p(v,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let v=m(_);v&&(v.isCubeTexture||v.mapping===sc)?(h===void 0&&(h=new ot(new xt(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:mr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ys.copy(_.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(ys)),h.material.toneMapped=lt.getTransfer(v.colorSpace)!==Mt,(l!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,l=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(u===void 0&&(u=new ot(new _n(2,2),new qt({name:"BackgroundMaterial",uniforms:mr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=v,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=lt.getTransfer(v.colorSpace)!==Mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),u.material.uniforms.uvTransform.value.copy(v.matrix),(l!==v||f!==v.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,l=v,f=v.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function p(y,_){y.getRGB(pa,Bd(i)),n.buffers.color.setClear(pa.r,pa.g,pa.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g}}function Hv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,T,L,N,O){let B=!1,z=l(N,L,T);r!==z&&(r=z,u(r.object)),B=d(M,N,L,O),B&&m(M,N,L,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(M,T,L,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function u(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function l(M,T,L){let N=L.wireframe===!0,O=n[M.id];O===void 0&&(O={},n[M.id]=O);let B=O[T.id];B===void 0&&(B={},O[T.id]=B);let z=B[N];return z===void 0&&(z=f(c()),B[N]=z),z}function f(M){let T=[],L=[],N=[];for(let O=0;O<t;O++)T[O]=0,L[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:L,attributeDivisors:N,object:M,attributes:{},index:null}}function d(M,T,L,N){let O=r.attributes,B=T.attributes,z=0,q=L.getAttributes();for(let k in q)if(q[k].location>=0){let pe=O[k],de=B[k];if(de===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),pe===void 0||pe.attribute!==de||de&&pe.data!==de.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function m(M,T,L,N){let O={},B=T.attributes,z=0,q=L.getAttributes();for(let k in q)if(q[k].location>=0){let pe=B[k];pe===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor));let de={};de.attribute=pe,pe&&pe.data&&(de.data=pe.data),O[k]=de,z++}r.attributes=O,r.attributesNum=z,r.index=N}function x(){let M=r.newAttributes;for(let T=0,L=M.length;T<L;T++)M[T]=0}function g(M){p(M,0)}function p(M,T){let L=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;L[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),O[M]!==T&&(i.vertexAttribDivisor(M,T),O[M]=T)}function y(){let M=r.newAttributes,T=r.enabledAttributes;for(let L=0,N=T.length;L<N;L++)T[L]!==M[L]&&(i.disableVertexAttribArray(L),T[L]=0)}function _(M,T,L,N,O,B,z){z===!0?i.vertexAttribIPointer(M,T,L,O,B):i.vertexAttribPointer(M,T,L,N,O,B)}function v(M,T,L,N){x();let O=N.attributes,B=L.getAttributes(),z=T.defaultAttributeValues;for(let q in B){let k=B[q];if(k.location>=0){let re=O[q];if(re===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),re!==void 0){let pe=re.normalized,de=re.itemSize,be=e.get(re);if(be===void 0)continue;let Pe=be.buffer,X=be.type,oe=be.bytesPerElement,ce=X===i.INT||X===i.UNSIGNED_INT||re.gpuType===nh;if(re.isInterleavedBufferAttribute){let J=re.data,_e=J.stride,we=re.offset;if(J.isInstancedInterleavedBuffer){for(let te=0;te<k.locationSize;te++)p(k.location+te,J.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let te=0;te<k.locationSize;te++)g(k.location+te);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let te=0;te<k.locationSize;te++)_(k.location+te,de/k.locationSize,X,pe,_e*oe,(we+de/k.locationSize*te)*oe,ce)}else{if(re.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)p(k.location+J,re.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let J=0;J<k.locationSize;J++)g(k.location+J);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let J=0;J<k.locationSize;J++)_(k.location+J,de/k.locationSize,X,pe,de*oe,de/k.locationSize*J*oe,ce)}}else if(z!==void 0){let pe=z[q];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(k.location,pe);break;case 3:i.vertexAttrib3fv(k.location,pe);break;case 4:i.vertexAttrib4fv(k.location,pe);break;default:i.vertexAttrib1fv(k.location,pe)}}}}y()}function C(){R();for(let M in n){let T=n[M];for(let L in T){let N=T[L];for(let O in N)h(N[O].object),delete N[O];delete T[L]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let T=n[M.id];for(let L in T){let N=T[L];for(let O in N)h(N[O].object),delete N[O];delete T[L]}delete n[M.id]}function b(M){for(let T in n){let L=n[T];if(L[M.id]===void 0)continue;let N=L[M.id];for(let O in N)h(N[O].object),delete N[O];delete L[M.id]}}function R(){S(),o=!0,r!==s&&(r=s,u(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function kv(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function o(u,h,l){l!==0&&(i.drawArraysInstanced(n,u,h,l),t.update(h,n,l))}function a(u,h,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,l);let d=0;for(let m=0;m<l;m++)d+=h[m];t.update(d,n,1)}function c(u,h,l,f){if(l===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<u.length;m++)o(u[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,u,0,h,0,f,0,l);let m=0;for(let x=0;x<l;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Vv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Un&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let R=b===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ni&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==pi&&!R)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=c(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let l=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:l,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:C,maxSamples:w}}function Gv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ti,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){let d=l.length!==0||f||n!==0||s;return s=f,n=l.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,f){t=h(l,f,0)},this.setState=function(l,f,d){let m=l.clippingPlanes,x=l.clipIntersection,g=l.clipShadows,p=i.get(l);if(!s||m===null||m.length===0||r&&!g)r?h(null):u();else{let y=r?0:n,_=y*4,v=p.clippingState||null;c.value=v,v=h(m,f,_,d);for(let C=0;C!==_;++C)v[C]=t[C];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(l,f,d,m){let x=l!==null?l.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(l[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Wv(i){let e=new WeakMap;function t(o,a){return a===Hl?o.mapping=ur:a===kl&&(o.mapping=hr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Hl||a===kl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let u=new Mu(c.height);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function Xv(i){let e=[],t=[],n=[],s=i,r=i-ir+1+Hf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-ir?c=Hf[o-i+ir-1]:o===0&&(c=0),n.push(c);let u=1/(a-2),h=-u,l=1+u,f=[h,h,l,h,l,l,h,h,l,l,h,l],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),_=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let w=0;w<d;w++){let b=w%3*2/3-1,R=w>2?0:-1,S=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];y.set(S,x*m*w),_.set(f,g*m*w);let M=[w,w,w,w,w,w];v.set(M,p*m*w)}let C=new ct;C.setAttribute("position",new ft(y,x)),C.setAttribute("uv",new ft(_,g)),C.setAttribute("faceIndex",new ft(v,p)),e.push(C),s>ir&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gf(i,e,t){let n=new vn(i,e,t);return n.texture.mapping=sc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ma(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function qv(i,e,t){let n=new Float32Array(ws),s=new D(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Wf(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Xf(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function uh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Yv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,u=c===Hl||c===kl,h=c===ur||c===hr;if(u||h){let l=e.get(a),f=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new gr(i)),l=u?t.fromEquirectangular(a,l):t.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),l.texture;if(l!==void 0)return l.texture;{let d=a.image;return u&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new gr(i)),l=u?t.fromEquirectangular(a):t.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),a.addEventListener("dispose",r),l.texture):null}}}return a}function s(a){let c=0,u=6;for(let h=0;h<u;h++)a[h]!==void 0&&c++;return c===u}function r(a){let c=a.target;c.removeEventListener("dispose",r);let u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function $v(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zv(i,e,t,n){let s={},r=new WeakMap;function o(l){let f=l.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(l,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(l){let f=l.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER);let d=l.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],i.ARRAY_BUFFER)}}function u(l){let f=[],d=l.index,m=l.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let C=y[_+0],w=y[_+1],b=y[_+2];f.push(C,w,w,b,b,C)}}else if(m!==void 0){let y=m.array;x=m.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let C=_+0,w=_+1,b=_+2;f.push(C,w,w,b,b,C)}}else return;let g=new(Fd(f)?Fa:Na)(f,1);g.version=x;let p=r.get(l);p&&e.remove(p),r.set(l,g)}function h(l){let f=r.get(l);if(f){let d=l.index;d!==null&&f.version<d.version&&u(l)}else u(l);return r.get(l)}return{get:a,update:c,getWireframeAttribute:h}}function Jv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function u(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function l(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)u(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=l}function Kv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jv(i,e,t){let n=new WeakMap,s=new ht;function r(o,a,c){let u=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==l){let S=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*C*4*l),b=new pr(w,v,C,l);b.type=pi,b.needsUpdate=!0;let R=_*4;for(let M=0;M<l;M++){let T=g[M],L=p[M],N=y[M],O=v*C*4*M;for(let B=0;B<T.count;B++){let z=B*R;d===!0&&(s.fromBufferAttribute(T,B),w[O+z+0]=s.x,w[O+z+1]=s.y,w[O+z+2]=s.z,w[O+z+3]=0),m===!0&&(s.fromBufferAttribute(L,B),w[O+z+4]=s.x,w[O+z+5]=s.y,w[O+z+6]=s.z,w[O+z+7]=0),x===!0&&(s.fromBufferAttribute(N,B),w[O+z+8]=s.x,w[O+z+9]=s.y,w[O+z+10]=s.z,w[O+z+11]=N.itemSize===4?s.w:1)}}f={count:l,texture:b,size:new Me(v,C)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<u.length;x++)d+=u[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Qv(i,e,t,n){let s=new WeakMap;function r(c){let u=n.render.frame,h=c.geometry,l=e.get(c,h);if(s.get(l)!==u&&(e.update(l),s.set(l,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return l}function o(){s=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}function Er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oc(i,e){let t=$f[e];t===void 0&&(t=new Int32Array(e),$f[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function e_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function s_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),$t(t,n)}}function r_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,n))return;Jf.set(n),i.uniformMatrix3fv(this.addr,!1,Jf),$t(t,n)}}function o_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,n))return;Zf.set(n),i.uniformMatrix4fv(this.addr,!1,Zf),$t(t,n)}}function a_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function h_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function m_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qf.compareFunction=Nd,r=qf):r=kd,t.setTexture2D(e||r,s)}function g_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gd,s)}function x_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Wd,s)}function v_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vd,s)}function __(i){switch(i){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return o_;case 5124:case 35670:return a_;case 35667:case 35671:return c_;case 35668:case 35672:return l_;case 35669:case 35673:return u_;case 5125:return h_;case 36294:return f_;case 36295:return d_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return v_}}function y_(i,e){i.uniform1fv(this.addr,e)}function M_(i,e){let t=Er(e,this.size,2);i.uniform2fv(this.addr,t)}function b_(i,e){let t=Er(e,this.size,3);i.uniform3fv(this.addr,t)}function S_(i,e){let t=Er(e,this.size,4);i.uniform4fv(this.addr,t)}function E_(i,e){let t=Er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function w_(i,e){let t=Er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function T_(i,e){let t=Er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function A_(i,e){i.uniform1iv(this.addr,e)}function R_(i,e){i.uniform2iv(this.addr,e)}function C_(i,e){i.uniform3iv(this.addr,e)}function I_(i,e){i.uniform4iv(this.addr,e)}function P_(i,e){i.uniform1uiv(this.addr,e)}function L_(i,e){i.uniform2uiv(this.addr,e)}function D_(i,e){i.uniform3uiv(this.addr,e)}function U_(i,e){i.uniform4uiv(this.addr,e)}function N_(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||kd,r[o])}function F_(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gd,r[o])}function z_(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Wd,r[o])}function O_(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vd,r[o])}function B_(i){switch(i){case 5126:return y_;case 35664:return M_;case 35665:return b_;case 35666:return S_;case 35674:return E_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return I_;case 5125:return P_;case 36294:return L_;case 36295:return D_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return O_}}function jf(i,e){i.seq.push(e),i.map[e.id]=e}function H_(i,e,t){let n=i.name,s=n.length;for(wl.lastIndex=0;;){let r=wl.exec(n),o=wl.lastIndex,a=r[1],c=r[2]==="]",u=r[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===s){jf(t,u===void 0?new bu(a,i,e):new Su(a,i,e));break}else{let l=t.map[a];l===void 0&&(l=new Eu(a),jf(t,l)),t=l}}}function Qf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function G_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function W_(i){lt._getMatrix(ed,lt.workingColorSpace,i);let e=`mat3( ${ed.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case rc:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function td(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+G_(i.getShaderSource(e),o)}else return s}function X_(i,e){let t=W_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function q_(i,e){let t;switch(e){case g0:t="Linear";break;case x0:t="Reinhard";break;case v0:t="Cineon";break;case th:t="ACESFilmic";break;case y0:t="AgX";break;case M0:t="Neutral";break;case _0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Y_(){lt.getLuminanceCoefficients(ga);let i=ga.x.toFixed(4),e=ga.y.toFixed(4),t=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function Z_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function J_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Zr(i){return i!==""}function nd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function id(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function wu(i){return i.replace(K_,Q_)}function Q_(i,e){let t=it[e];if(t===void 0){let n=j_.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wu(t)}function sd(i){return i.replace(e1,t1)}function t1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function n1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===go?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function i1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ur:case hr:e="ENVMAP_TYPE_CUBE";break;case sc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function s1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===hr&&(e="ENVMAP_MODE_REFRACTION"),e}function r1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case eh:e="ENVMAP_BLENDING_MULTIPLY";break;case p0:e="ENVMAP_BLENDING_MIX";break;case m0:e="ENVMAP_BLENDING_ADD";break}return e}function o1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function a1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=n1(t),u=i1(t),h=s1(t),l=r1(t),f=o1(t),d=$_(t),m=Z_(r),x=s.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Zr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Zr).join(`
`),p.length>0&&(p+=`
`)):(g=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),p=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?it.tonemapping_pars_fragment:"",t.toneMapping!==ns?q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,X_("linearToOutputTexel",t.outputColorSpace),Y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),o=wu(o),o=nd(o,t),o=id(o,t),a=wu(a),a=nd(a,t),a=id(a,t),o=sd(o),a=sd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===_f?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_f?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+g+o,v=y+p+a,C=Qf(s,s.VERTEX_SHADER,_),w=Qf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,C),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(T){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(C).trim(),O=s.getShaderInfoLog(w).trim(),B=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,w);else{let q=td(s,C,"vertex"),k=td(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+q+`
`+k)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||O==="")&&(z=!1);z&&(T.diagnostics={runnable:B,programLog:L,vertexShader:{log:N,prefix:g},fragmentShader:{log:O,prefix:p}})}s.deleteShader(C),s.deleteShader(w),R=new cr(s,x),S=J_(s,x)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,k_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=w,this}function l1(i,e,t,n,s,r,o){let a=new Ua,c=new Tu,u=new Set,h=[],l=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return u.add(S),S===0?"uv":`uv${S}`}function g(S,M,T,L,N){let O=L.fog,B=N.geometry,z=S.isMeshStandardMaterial?L.environment:null,q=(S.isMeshStandardMaterial?t:e).get(S.envMap||z),k=q&&q.mapping===sc?q.image.height:null,re=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let pe=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,de=pe!==void 0?pe.length:0,be=0;B.morphAttributes.position!==void 0&&(be=1),B.morphAttributes.normal!==void 0&&(be=2),B.morphAttributes.color!==void 0&&(be=3);let Pe,X,oe,ce;if(re){let gt=di[re];Pe=gt.vertexShader,X=gt.fragmentShader}else Pe=S.vertexShader,X=S.fragmentShader,c.update(S),oe=c.getVertexShaderID(S),ce=c.getFragmentShaderID(S);let J=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),we=N.isInstancedMesh===!0,te=N.isBatchedMesh===!0,me=!!S.map,Y=!!S.matcap,K=!!q,I=!!S.aoMap,fe=!!S.lightMap,Z=!!S.bumpMap,Q=!!S.normalMap,le=!!S.displacementMap,Re=!!S.emissiveMap,Se=!!S.metalnessMap,P=!!S.roughnessMap,E=S.anisotropy>0,W=S.clearcoat>0,ne=S.dispersion>0,he=S.iridescence>0,H=S.sheen>0,ie=S.transmission>0,ue=E&&!!S.anisotropyMap,ye=W&&!!S.clearcoatMap,We=W&&!!S.clearcoatNormalMap,ve=W&&!!S.clearcoatRoughnessMap,Te=he&&!!S.iridescenceMap,Ue=he&&!!S.iridescenceThicknessMap,Fe=H&&!!S.sheenColorMap,Le=H&&!!S.sheenRoughnessMap,Qe=!!S.specularMap,$e=!!S.specularColorMap,yt=!!S.specularIntensityMap,U=ie&&!!S.transmissionMap,xe=ie&&!!S.thicknessMap,$=!!S.gradientMap,ge=!!S.alphaMap,Ee=S.alphaTest>0,Ce=!!S.alphaHash,et=!!S.extensions,Dt=ns;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let hn={shaderID:re,shaderType:S.type,shaderName:S.name,vertexShader:Pe,fragmentShader:X,defines:S.defines,customVertexShaderID:oe,customFragmentShaderID:ce,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:te,batchingColor:te&&N._colorsTexture!==null,instancing:we,instancingColor:we&&N.instanceColor!==null,instancingMorph:we&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:br,alphaToCoverage:!!S.alphaToCoverage,map:me,matcap:Y,envMap:K,envMapMode:K&&q.mapping,envMapCubeUVHeight:k,aoMap:I,lightMap:fe,bumpMap:Z,normalMap:Q,displacementMap:f&&le,emissiveMap:Re,normalMapObjectSpace:Q&&S.normalMapType===E0,normalMapTangentSpace:Q&&S.normalMapType===lh,metalnessMap:Se,roughnessMap:P,anisotropy:E,anisotropyMap:ue,clearcoat:W,clearcoatMap:ye,clearcoatNormalMap:We,clearcoatRoughnessMap:ve,dispersion:ne,iridescence:he,iridescenceMap:Te,iridescenceThicknessMap:Ue,sheen:H,sheenColorMap:Fe,sheenRoughnessMap:Le,specularMap:Qe,specularColorMap:$e,specularIntensityMap:yt,transmission:ie,transmissionMap:U,thicknessMap:xe,gradientMap:$,opaque:S.transparent===!1&&S.blending===rr&&S.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ee,alphaHash:Ce,combine:S.combine,mapUv:me&&x(S.map.channel),aoMapUv:I&&x(S.aoMap.channel),lightMapUv:fe&&x(S.lightMap.channel),bumpMapUv:Z&&x(S.bumpMap.channel),normalMapUv:Q&&x(S.normalMap.channel),displacementMapUv:le&&x(S.displacementMap.channel),emissiveMapUv:Re&&x(S.emissiveMap.channel),metalnessMapUv:Se&&x(S.metalnessMap.channel),roughnessMapUv:P&&x(S.roughnessMap.channel),anisotropyMapUv:ue&&x(S.anisotropyMap.channel),clearcoatMapUv:ye&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:We&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Le&&x(S.sheenRoughnessMap.channel),specularMapUv:Qe&&x(S.specularMap.channel),specularColorMapUv:$e&&x(S.specularColorMap.channel),specularIntensityMapUv:yt&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:xe&&x(S.thicknessMap.channel),alphaMapUv:ge&&x(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Q||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(me||ge),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:me&&S.map.isVideoTexture===!0&&lt.getTransfer(S.map.colorSpace)===Mt,decodeVideoTextureEmissive:Re&&S.emissiveMap.isVideoTexture===!0&&lt.getTransfer(S.emissiveMap.colorSpace)===Mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===nn,flipSided:S.side===pn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:et&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&S.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return hn.vertexUv1s=u.has(1),hn.vertexUv2s=u.has(2),hn.vertexUv3s=u.has(3),u.clear(),hn}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let T in S.defines)M.push(T),M.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(y(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let M=m[S.type],T;if(M){let L=di[M];T=Q0.clone(L.uniforms)}else T=S.uniforms;return T}function C(S,M){let T;for(let L=0,N=h.length;L<N;L++){let O=h[L];if(O.cacheKey===M){T=O,++T.usedTimes;break}}return T===void 0&&(T=new a1(i,M,S,r),h.push(T)),T}function w(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function b(S){c.remove(S)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:w,releaseShaderCache:b,programs:h,dispose:R}}function u1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function h1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function od(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ad(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(l,f,d,m,x,g){let p=i[e];return p===void 0?(p={id:l.id,object:l,geometry:f,material:d,groupOrder:m,renderOrder:l.renderOrder,z:x,group:g},i[e]=p):(p.id=l.id,p.object=l,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=l.renderOrder,p.z=x,p.group=g),e++,p}function a(l,f,d,m,x,g){let p=o(l,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(l,f,d,m,x,g){let p=o(l,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function u(l,f){t.length>1&&t.sort(l||h1),n.length>1&&n.sort(f||od),s.length>1&&s.sort(f||od)}function h(){for(let l=e,f=i.length;l<f;l++){let d=i[l];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:u}}function f1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ad,i.set(n,[o])):s>=r.length?(o=new ad,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function d1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new qe};break;case"SpotLight":t={position:new D,direction:new D,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function p1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function g1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function x1(i){let e=new d1,t=p1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new D);let s=new D,r=new Ye,o=new Ye;function a(u){let h=0,l=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,_=0,v=0,C=0,w=0,b=0;u.sort(g1);for(let S=0,M=u.length;S<M;S++){let T=u[S],L=T.color,N=T.intensity,O=T.distance,B=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=L.r*N,l+=L.g*N,f+=L.b*N;else if(T.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(T.sh.coefficients[z],N);b++}else if(T.isDirectionalLight){let z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let q=T.shadow,k=t.get(T);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=T.shadow.matrix,y++}n.directional[d]=z,d++}else if(T.isSpotLight){let z=e.get(T);z.position.setFromMatrixPosition(T.matrixWorld),z.color.copy(L).multiplyScalar(N),z.distance=O,z.coneCos=Math.cos(T.angle),z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),z.decay=T.decay,n.spot[x]=z;let q=T.shadow;if(T.map&&(n.spotLightMap[C]=T.map,C++,q.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[x]=q.matrix,T.castShadow){let k=t.get(T);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=B,v++}x++}else if(T.isRectAreaLight){let z=e.get(T);z.color.copy(L).multiplyScalar(N),z.halfWidth.set(T.width*.5,0,0),z.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=z,g++}else if(T.isPointLight){let z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),z.distance=T.distance,z.decay=T.decay,T.castShadow){let q=T.shadow,k=t.get(T);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=T.shadow.matrix,_++}n.point[m]=z,m++}else if(T.isHemisphereLight){let z=e.get(T);z.skyColor.copy(T.color).multiplyScalar(N),z.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[p]=z,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=l,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==_||R.numSpotShadows!==v||R.numSpotMaps!==C||R.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,R.directionalLength=d,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=_,R.numSpotShadows=v,R.numSpotMaps=C,R.numLightProbes=b,n.version=m1++)}function c(u,h){let l=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=u.length;p<y;p++){let _=u[p];if(_.isDirectionalLight){let v=n.directional[l];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),l++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function cd(i){let e=new x1(i),t=[],n=[];function s(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function v1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new cd(i),e.set(s,[a])):r>=o.length?(a=new cd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function M1(i,e,t){let n=new io,s=new Me,r=new Me,o=new ht,a=new so({depthPacking:ch}),c=new Ru,u={},h=t.maxTextureSize,l={[ss]:pn,[pn]:ss,[nn]:nn},f=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:_1,fragmentShader:y1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ct;m.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ot(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go;let p=this.type;this.render=function(w,b,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ts),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=p!==Ri&&this.type===Ri,O=p===Ri&&this.type!==Ri;for(let B=0,z=w.length;B<z;B++){let q=w[B],k=q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let re=k.getFrameExtents();if(s.multiply(re),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,k.mapSize.y=r.y)),k.map===null||N===!0||O===!0){let de=this.type!==Ri?{minFilter:Nn,magFilter:Nn}:{};k.map!==null&&k.map.dispose(),k.map=new vn(s.x,s.y,de),k.map.texture.name=q.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let pe=k.getViewportCount();for(let de=0;de<pe;de++){let be=k.getViewport(de);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),L.viewport(o),k.updateMatrices(q,de),n=k.getFrustum(),v(b,R,k.camera,q,this.type)}k.isPointLightShadow!==!0&&this.type===Ri&&y(k,R),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,T)};function y(w,b){let R=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,R,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,R,d,x,null)}function _(w,b,R,S){let M=null,T=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)M=T;else if(M=R.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let L=M.uuid,N=b.uuid,O=u[L];O===void 0&&(O={},u[L]=O);let B=O[N];B===void 0&&(B=M.clone(),O[N]=B,b.addEventListener("dispose",C)),M=B}if(M.visible=b.visible,M.wireframe=b.wireframe,S===Ri?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:l[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=i.properties.get(M);L.light=R}return M}function v(w,b,R,S,M){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Ri)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let N=e.update(w),O=w.material;if(Array.isArray(O)){let B=N.groups;for(let z=0,q=B.length;z<q;z++){let k=B[z],re=O[k.materialIndex];if(re&&re.visible){let pe=_(w,re,S,M);w.onBeforeShadow(i,w,b,R,N,pe,k),i.renderBufferDirect(R,null,N,pe,w,k),w.onAfterShadow(i,w,b,R,N,pe,k)}}}else if(O.visible){let B=_(w,O,S,M);w.onBeforeShadow(i,w,b,R,N,B,null),i.renderBufferDirect(R,null,N,B,w,null),w.onAfterShadow(i,w,b,R,N,B,null)}}let L=w.children;for(let N=0,O=L.length;N<O;N++)v(L[N],b,R,S,M)}function C(w){w.target.removeEventListener("dispose",C);for(let R in u){let S=u[R],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}function S1(i,e){function t(){let U=!1,xe=new ht,$=null,ge=new ht(0,0,0,0);return{setMask:function(Ee){$!==Ee&&!U&&(i.colorMask(Ee,Ee,Ee,Ee),$=Ee)},setLocked:function(Ee){U=Ee},setClear:function(Ee,Ce,et,Dt,hn){hn===!0&&(Ee*=Dt,Ce*=Dt,et*=Dt),xe.set(Ee,Ce,et,Dt),ge.equals(xe)===!1&&(i.clearColor(Ee,Ce,et,Dt),ge.copy(xe))},reset:function(){U=!1,$=null,ge.set(-1,0,0,0)}}}function n(){let U=!1,xe=!1,$=null,ge=null,Ee=null;return{setReversed:function(Ce){if(xe!==Ce){let et=e.get("EXT_clip_control");xe?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);let Dt=Ee;Ee=null,this.setClear(Dt)}xe=Ce},getReversed:function(){return xe},setTest:function(Ce){Ce?J(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(Ce){$!==Ce&&!U&&(i.depthMask(Ce),$=Ce)},setFunc:function(Ce){if(xe&&(Ce=b1[Ce]),ge!==Ce){switch(Ce){case Dl:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case Fl:i.depthFunc(i.EQUAL);break;case zl:i.depthFunc(i.GEQUAL);break;case Ol:i.depthFunc(i.GREATER);break;case Bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Ce}},setLocked:function(Ce){U=Ce},setClear:function(Ce){Ee!==Ce&&(xe&&(Ce=1-Ce),i.clearDepth(Ce),Ee=Ce)},reset:function(){U=!1,$=null,ge=null,Ee=null,xe=!1}}}function s(){let U=!1,xe=null,$=null,ge=null,Ee=null,Ce=null,et=null,Dt=null,hn=null;return{setTest:function(gt){U||(gt?J(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(gt){xe!==gt&&!U&&(i.stencilMask(gt),xe=gt)},setFunc:function(gt,Jn,Mi){($!==gt||ge!==Jn||Ee!==Mi)&&(i.stencilFunc(gt,Jn,Mi),$=gt,ge=Jn,Ee=Mi)},setOp:function(gt,Jn,Mi){(Ce!==gt||et!==Jn||Dt!==Mi)&&(i.stencilOp(gt,Jn,Mi),Ce=gt,et=Jn,Dt=Mi)},setLocked:function(gt){U=gt},setClear:function(gt){hn!==gt&&(i.clearStencil(gt),hn=gt)},reset:function(){U=!1,xe=null,$=null,ge=null,Ee=null,Ce=null,et=null,Dt=null,hn=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,u=new WeakMap,h={},l={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,C=null,w=null,b=new qe(0,0,0),R=0,S=!1,M=null,T=null,L=null,N=null,O=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,q=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=q>=2);let re=null,pe={},de=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),Pe=new ht().fromArray(de),X=new ht().fromArray(be);function oe(U,xe,$,ge){let Ee=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(U,Ce),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<$;et++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(xe+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Ce}let ce={};ce[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(lr),Z(!1),Q(hf),J(i.CULL_FACE),I(ts);function J(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function _e(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function we(U,xe){return l[U]!==xe?(i.bindFramebuffer(U,xe),l[U]=xe,U===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=xe),U===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function te(U,xe){let $=d,ge=!1;if(U){$=f.get(xe),$===void 0&&($=[],f.set(xe,$));let Ee=U.textures;if($.length!==Ee.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,et=Ee.length;Ce<et;Ce++)$[Ce]=i.COLOR_ATTACHMENT0+Ce;$.length=Ee.length,ge=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,ge=!0);ge&&i.drawBuffers($)}function me(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let Y={[Ss]:i.FUNC_ADD,[Km]:i.FUNC_SUBTRACT,[jm]:i.FUNC_REVERSE_SUBTRACT};Y[Qm]=i.MIN,Y[e0]=i.MAX;let K={[t0]:i.ZERO,[n0]:i.ONE,[i0]:i.SRC_COLOR,[Pl]:i.SRC_ALPHA,[l0]:i.SRC_ALPHA_SATURATE,[a0]:i.DST_COLOR,[r0]:i.DST_ALPHA,[s0]:i.ONE_MINUS_SRC_COLOR,[Ll]:i.ONE_MINUS_SRC_ALPHA,[c0]:i.ONE_MINUS_DST_COLOR,[o0]:i.ONE_MINUS_DST_ALPHA,[u0]:i.CONSTANT_COLOR,[h0]:i.ONE_MINUS_CONSTANT_COLOR,[f0]:i.CONSTANT_ALPHA,[d0]:i.ONE_MINUS_CONSTANT_ALPHA};function I(U,xe,$,ge,Ee,Ce,et,Dt,hn,gt){if(U===ts){x===!0&&(_e(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),U!==Jm){if(U!==g||gt!==S){if((p!==Ss||v!==Ss)&&(i.blendEquation(i.FUNC_ADD),p=Ss,v=Ss),gt)switch(U){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qr:i.blendFunc(i.ONE,i.ONE);break;case ff:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case df:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ff:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case df:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,_=null,C=null,w=null,b.set(0,0,0),R=0,g=U,S=gt}return}Ee=Ee||xe,Ce=Ce||$,et=et||ge,(xe!==p||Ee!==v)&&(i.blendEquationSeparate(Y[xe],Y[Ee]),p=xe,v=Ee),($!==y||ge!==_||Ce!==C||et!==w)&&(i.blendFuncSeparate(K[$],K[ge],K[Ce],K[et]),y=$,_=ge,C=Ce,w=et),(Dt.equals(b)===!1||hn!==R)&&(i.blendColor(Dt.r,Dt.g,Dt.b,hn),b.copy(Dt),R=hn),g=U,S=!1}function fe(U,xe){U.side===nn?_e(i.CULL_FACE):J(i.CULL_FACE);let $=U.side===pn;xe&&($=!$),Z($),U.blending===rr&&U.transparent===!1?I(ts):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ge=U.stencilWrite;a.setTest(ge),ge&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Re(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function Q(U){U!==$m?(J(i.CULL_FACE),U!==T&&(U===hf?i.cullFace(i.BACK):U===Zm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),T=U}function le(U){U!==L&&(z&&i.lineWidth(U),L=U)}function Re(U,xe,$){U?(J(i.POLYGON_OFFSET_FILL),(N!==xe||O!==$)&&(i.polygonOffset(xe,$),N=xe,O=$)):_e(i.POLYGON_OFFSET_FILL)}function Se(U){U?J(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function P(U){U===void 0&&(U=i.TEXTURE0+B-1),re!==U&&(i.activeTexture(U),re=U)}function E(U,xe,$){$===void 0&&(re===null?$=i.TEXTURE0+B-1:$=re);let ge=pe[$];ge===void 0&&(ge={type:void 0,texture:void 0},pe[$]=ge),(ge.type!==U||ge.texture!==xe)&&(re!==$&&(i.activeTexture($),re=$),i.bindTexture(U,xe||ce[U]),ge.type=U,ge.texture=xe)}function W(){let U=pe[re];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ne(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function We(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Fe(U){Pe.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Pe.copy(U))}function Le(U){X.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),X.copy(U))}function Qe(U,xe){let $=u.get(xe);$===void 0&&($=new WeakMap,u.set(xe,$));let ge=$.get(U);ge===void 0&&(ge=i.getUniformBlockIndex(xe,U.name),$.set(U,ge))}function $e(U,xe){let ge=u.get(xe).get(U);c.get(xe)!==ge&&(i.uniformBlockBinding(xe,ge,U.__bindingPointIndex),c.set(xe,ge))}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,pe={},l={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,C=null,w=null,b=new qe(0,0,0),R=0,S=!1,M=null,T=null,L=null,N=null,O=null,Pe.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:_e,bindFramebuffer:we,drawBuffers:te,useProgram:me,setBlending:I,setMaterial:fe,setFlipSided:Z,setCullFace:Q,setLineWidth:le,setPolygonOffset:Re,setScissorTest:Se,activeTexture:P,bindTexture:E,unbindTexture:W,compressedTexImage2D:ne,compressedTexImage3D:he,texImage2D:Te,texImage3D:Ue,updateUBOMapping:Qe,uniformBlockBinding:$e,texStorage2D:We,texStorage3D:ve,texSubImage2D:H,texSubImage3D:ie,compressedTexSubImage2D:ue,compressedTexSubImage3D:ye,scissor:Fe,viewport:Le,reset:yt}}function ld(i,e,t,n){let s=E1(n);switch(t){case Cd:return i*e;case Pd:return i*e;case Ld:return i*e*2;case Ls:return i*e/s.components*s.byteLength;case rh:return i*e/s.components*s.byteLength;case Dd:return i*e*2/s.components*s.byteLength;case oh:return i*e*2/s.components*s.byteLength;case Id:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case ah:return i*e*4/s.components*s.byteLength;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:case ql:return Math.max(i,16)*Math.max(e,8)/4;case Gl:case Xl:return Math.max(i,8)*Math.max(e,8)/2;case Yl:case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case eu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case iu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case su:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ru:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ou:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case au:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case cu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case lu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ia:case uu:case hu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ud:case fu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case du:case pu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function E1(i){switch(i){case ni:case Td:return{byteLength:1,components:1};case eo:case Ad:case On:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case Di:case nh:case pi:return{byteLength:4,components:1};case Rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function w1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Me,h=new WeakMap,l,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return d?new OffscreenCanvas(P,E):to("canvas")}function x(P,E,W){let ne=1,he=Se(P);if((he.width>W||he.height>W)&&(ne=W/Math.max(he.width,he.height)),ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let H=Math.floor(ne*he.width),ie=Math.floor(ne*he.height);l===void 0&&(l=m(H,ie));let ue=E?m(H,ie):l;return ue.width=H,ue.height=ie,ue.getContext("2d").drawImage(P,0,0,H,ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+H+"x"+ie+")."),ue}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,E,W,ne,he=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let H=E;if(E===i.RED&&(W===i.FLOAT&&(H=i.R32F),W===i.HALF_FLOAT&&(H=i.R16F),W===i.UNSIGNED_BYTE&&(H=i.R8)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(H=i.R8UI),W===i.UNSIGNED_SHORT&&(H=i.R16UI),W===i.UNSIGNED_INT&&(H=i.R32UI),W===i.BYTE&&(H=i.R8I),W===i.SHORT&&(H=i.R16I),W===i.INT&&(H=i.R32I)),E===i.RG&&(W===i.FLOAT&&(H=i.RG32F),W===i.HALF_FLOAT&&(H=i.RG16F),W===i.UNSIGNED_BYTE&&(H=i.RG8)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(H=i.RG8UI),W===i.UNSIGNED_SHORT&&(H=i.RG16UI),W===i.UNSIGNED_INT&&(H=i.RG32UI),W===i.BYTE&&(H=i.RG8I),W===i.SHORT&&(H=i.RG16I),W===i.INT&&(H=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(H=i.RGB8UI),W===i.UNSIGNED_SHORT&&(H=i.RGB16UI),W===i.UNSIGNED_INT&&(H=i.RGB32UI),W===i.BYTE&&(H=i.RGB8I),W===i.SHORT&&(H=i.RGB16I),W===i.INT&&(H=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),W===i.UNSIGNED_INT&&(H=i.RGBA32UI),W===i.BYTE&&(H=i.RGBA8I),W===i.SHORT&&(H=i.RGBA16I),W===i.INT&&(H=i.RGBA32I)),E===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),E===i.RGBA){let ie=he?rc:lt.getTransfer(ne);W===i.FLOAT&&(H=i.RGBA32F),W===i.HALF_FLOAT&&(H=i.RGBA16F),W===i.UNSIGNED_BYTE&&(H=ie===Mt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function v(P,E){let W;return P?E===null||E===Di||E===fr?W=i.DEPTH24_STENCIL8:E===pi?W=i.DEPTH32F_STENCIL8:E===eo&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Di||E===fr?W=i.DEPTH_COMPONENT24:E===pi?W=i.DEPTH_COMPONENT32F:E===eo&&(W=i.DEPTH_COMPONENT16),W}function C(P,E){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Nn&&P.minFilter!==Ut?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function w(P){let E=P.target;E.removeEventListener("dispose",w),R(E),E.isVideoTexture&&h.delete(E)}function b(P){let E=P.target;E.removeEventListener("dispose",b),M(E)}function R(P){let E=n.get(P);if(E.__webglInit===void 0)return;let W=P.source,ne=f.get(W);if(ne){let he=ne[E.__cacheKey];he.usedTimes--,he.usedTimes===0&&S(P),Object.keys(ne).length===0&&f.delete(W)}n.remove(P)}function S(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let W=P.source,ne=f.get(W);delete ne[E.__cacheKey],o.memory.textures--}function M(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(E.__webglFramebuffer[ne]))for(let he=0;he<E.__webglFramebuffer[ne].length;he++)i.deleteFramebuffer(E.__webglFramebuffer[ne][he]);else i.deleteFramebuffer(E.__webglFramebuffer[ne]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ne])}else{if(Array.isArray(E.__webglFramebuffer))for(let ne=0;ne<E.__webglFramebuffer.length;ne++)i.deleteFramebuffer(E.__webglFramebuffer[ne]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ne=0;ne<E.__webglColorRenderbuffer.length;ne++)E.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ne]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let W=P.textures;for(let ne=0,he=W.length;ne<he;ne++){let H=n.get(W[ne]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(W[ne])}n.remove(P)}let T=0;function L(){T=0}function N(){let P=T;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),T+=1,P}function O(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function B(P,E){let W=n.get(P);if(P.isVideoTexture&&le(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){let ne=P.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(W,P,E);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function z(P,E){let W=n.get(P);if(P.version>0&&W.__version!==P.version){X(W,P,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function q(P,E){let W=n.get(P);if(P.version>0&&W.__version!==P.version){X(W,P,E);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function k(P,E){let W=n.get(P);if(P.version>0&&W.__version!==P.version){oe(W,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let re={[rs]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Vl]:i.MIRRORED_REPEAT},pe={[Nn]:i.NEAREST,[b0]:i.NEAREST_MIPMAP_NEAREST,[Jo]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[Jc]:i.LINEAR_MIPMAP_NEAREST,[Rn]:i.LINEAR_MIPMAP_LINEAR},de={[w0]:i.NEVER,[P0]:i.ALWAYS,[T0]:i.LESS,[Nd]:i.LEQUAL,[A0]:i.EQUAL,[I0]:i.GEQUAL,[R0]:i.GREATER,[C0]:i.NOTEQUAL};function be(P,E){if(E.type===pi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ut||E.magFilter===Jc||E.magFilter===Jo||E.magFilter===Rn||E.minFilter===Ut||E.minFilter===Jc||E.minFilter===Jo||E.minFilter===Rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,re[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,re[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,re[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,pe[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,pe[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,de[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Nn||E.minFilter!==Jo&&E.minFilter!==Rn||E.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Pe(P,E){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",w));let ne=E.source,he=f.get(ne);he===void 0&&(he={},f.set(ne,he));let H=O(E);if(H!==P.__cacheKey){he[H]===void 0&&(he[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),he[H].usedTimes++;let ie=he[P.__cacheKey];ie!==void 0&&(he[P.__cacheKey].usedTimes--,ie.usedTimes===0&&S(E)),P.__cacheKey=H,P.__webglTexture=he[H].texture}return W}function X(P,E,W){let ne=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=i.TEXTURE_3D);let he=Pe(P,E),H=E.source;t.bindTexture(ne,P.__webglTexture,i.TEXTURE0+W);let ie=n.get(H);if(H.version!==ie.__version||he===!0){t.activeTexture(i.TEXTURE0+W);let ue=lt.getPrimaries(lt.workingColorSpace),ye=E.colorSpace===es?null:lt.getPrimaries(E.colorSpace),We=E.colorSpace===es||ue===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let ve=x(E.image,!1,s.maxTextureSize);ve=Re(E,ve);let Te=r.convert(E.format,E.colorSpace),Ue=r.convert(E.type),Fe=_(E.internalFormat,Te,Ue,E.colorSpace,E.isVideoTexture);be(ne,E);let Le,Qe=E.mipmaps,$e=E.isVideoTexture!==!0,yt=ie.__version===void 0||he===!0,U=H.dataReady,xe=C(E,ve);if(E.isDepthTexture)Fe=v(E.format===dr,E.type),yt&&($e?t.texStorage2D(i.TEXTURE_2D,1,Fe,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,Fe,ve.width,ve.height,0,Te,Ue,null));else if(E.isDataTexture)if(Qe.length>0){$e&&yt&&t.texStorage2D(i.TEXTURE_2D,xe,Fe,Qe[0].width,Qe[0].height);for(let $=0,ge=Qe.length;$<ge;$++)Le=Qe[$],$e?U&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Le.width,Le.height,Te,Ue,Le.data):t.texImage2D(i.TEXTURE_2D,$,Fe,Le.width,Le.height,0,Te,Ue,Le.data);E.generateMipmaps=!1}else $e?(yt&&t.texStorage2D(i.TEXTURE_2D,xe,Fe,ve.width,ve.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve.width,ve.height,Te,Ue,ve.data)):t.texImage2D(i.TEXTURE_2D,0,Fe,ve.width,ve.height,0,Te,Ue,ve.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){$e&&yt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Fe,Qe[0].width,Qe[0].height,ve.depth);for(let $=0,ge=Qe.length;$<ge;$++)if(Le=Qe[$],E.format!==Un)if(Te!==null)if($e){if(U)if(E.layerUpdates.size>0){let Ee=ld(Le.width,Le.height,E.format,E.type);for(let Ce of E.layerUpdates){let et=Le.data.subarray(Ce*Ee/Le.data.BYTES_PER_ELEMENT,(Ce+1)*Ee/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Ce,Le.width,Le.height,1,Te,et)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Le.width,Le.height,ve.depth,Te,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Fe,Le.width,Le.height,ve.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Le.width,Le.height,ve.depth,Te,Ue,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,Fe,Le.width,Le.height,ve.depth,0,Te,Ue,Le.data)}else{$e&&yt&&t.texStorage2D(i.TEXTURE_2D,xe,Fe,Qe[0].width,Qe[0].height);for(let $=0,ge=Qe.length;$<ge;$++)Le=Qe[$],E.format!==Un?Te!==null?$e?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Le.width,Le.height,Te,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,$,Fe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?U&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Le.width,Le.height,Te,Ue,Le.data):t.texImage2D(i.TEXTURE_2D,$,Fe,Le.width,Le.height,0,Te,Ue,Le.data)}else if(E.isDataArrayTexture)if($e){if(yt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Fe,ve.width,ve.height,ve.depth),U)if(E.layerUpdates.size>0){let $=ld(ve.width,ve.height,E.format,E.type);for(let ge of E.layerUpdates){let Ee=ve.data.subarray(ge*$/ve.data.BYTES_PER_ELEMENT,(ge+1)*$/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,ve.width,ve.height,1,Te,Ue,Ee)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Te,Ue,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,ve.width,ve.height,ve.depth,0,Te,Ue,ve.data);else if(E.isData3DTexture)$e?(yt&&t.texStorage3D(i.TEXTURE_3D,xe,Fe,ve.width,ve.height,ve.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Te,Ue,ve.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,ve.width,ve.height,ve.depth,0,Te,Ue,ve.data);else if(E.isFramebufferTexture){if(yt)if($e)t.texStorage2D(i.TEXTURE_2D,xe,Fe,ve.width,ve.height);else{let $=ve.width,ge=ve.height;for(let Ee=0;Ee<xe;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Fe,$,ge,0,Te,Ue,null),$>>=1,ge>>=1}}else if(Qe.length>0){if($e&&yt){let $=Se(Qe[0]);t.texStorage2D(i.TEXTURE_2D,xe,Fe,$.width,$.height)}for(let $=0,ge=Qe.length;$<ge;$++)Le=Qe[$],$e?U&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Te,Ue,Le):t.texImage2D(i.TEXTURE_2D,$,Fe,Te,Ue,Le);E.generateMipmaps=!1}else if($e){if(yt){let $=Se(ve);t.texStorage2D(i.TEXTURE_2D,xe,Fe,$.width,$.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Ue,ve)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Te,Ue,ve);g(E)&&p(ne),ie.__version=H.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function oe(P,E,W){if(E.image.length!==6)return;let ne=Pe(P,E),he=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let H=n.get(he);if(he.version!==H.__version||ne===!0){t.activeTexture(i.TEXTURE0+W);let ie=lt.getPrimaries(lt.workingColorSpace),ue=E.colorSpace===es?null:lt.getPrimaries(E.colorSpace),ye=E.colorSpace===es||ie===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let We=E.isCompressedTexture||E.image[0].isCompressedTexture,ve=E.image[0]&&E.image[0].isDataTexture,Te=[];for(let ge=0;ge<6;ge++)!We&&!ve?Te[ge]=x(E.image[ge],!0,s.maxCubemapSize):Te[ge]=ve?E.image[ge].image:E.image[ge],Te[ge]=Re(E,Te[ge]);let Ue=Te[0],Fe=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),Qe=_(E.internalFormat,Fe,Le,E.colorSpace),$e=E.isVideoTexture!==!0,yt=H.__version===void 0||ne===!0,U=he.dataReady,xe=C(E,Ue);be(i.TEXTURE_CUBE_MAP,E);let $;if(We){$e&&yt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Qe,Ue.width,Ue.height);for(let ge=0;ge<6;ge++){$=Te[ge].mipmaps;for(let Ee=0;Ee<$.length;Ee++){let Ce=$[Ee];E.format!==Un?Fe!==null?$e?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,0,0,Ce.width,Ce.height,Fe,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,Qe,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,0,0,Ce.width,Ce.height,Fe,Le,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,Qe,Ce.width,Ce.height,0,Fe,Le,Ce.data)}}}else{if($=E.mipmaps,$e&&yt){$.length>0&&xe++;let ge=Se(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Qe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(ve){$e?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Te[ge].width,Te[ge].height,Fe,Le,Te[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Qe,Te[ge].width,Te[ge].height,0,Fe,Le,Te[ge].data);for(let Ee=0;Ee<$.length;Ee++){let et=$[Ee].image[ge].image;$e?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,0,0,et.width,et.height,Fe,Le,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,Qe,et.width,et.height,0,Fe,Le,et.data)}}else{$e?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Fe,Le,Te[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Qe,Fe,Le,Te[ge]);for(let Ee=0;Ee<$.length;Ee++){let Ce=$[Ee];$e?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,0,0,Fe,Le,Ce.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,Qe,Fe,Le,Ce.image[ge])}}}g(E)&&p(i.TEXTURE_CUBE_MAP),H.__version=he.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ce(P,E,W,ne,he,H){let ie=r.convert(W.format,W.colorSpace),ue=r.convert(W.type),ye=_(W.internalFormat,ie,ue,W.colorSpace),We=n.get(E),ve=n.get(W);if(ve.__renderTarget=E,!We.__hasExternalTextures){let Te=Math.max(1,E.width>>H),Ue=Math.max(1,E.height>>H);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,H,ye,Te,Ue,E.depth,0,ie,ue,null):t.texImage2D(he,H,ye,Te,Ue,0,ie,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Q(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,he,ve.__webglTexture,0,Z(E)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,he,ve.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(P,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let ne=E.depthTexture,he=ne&&ne.isDepthTexture?ne.type:null,H=v(E.stencilBuffer,he),ie=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=Z(E);Q(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,H,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,H,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,H,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,P)}else{let ne=E.textures;for(let he=0;he<ne.length;he++){let H=ne[he],ie=r.convert(H.format,H.colorSpace),ue=r.convert(H.type),ye=_(H.internalFormat,ie,ue,H.colorSpace),We=Z(E);W&&Q(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,ye,E.width,E.height):Q(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,ye,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ye,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(E.depthTexture);ne.__renderTarget=E,(!ne.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);let he=ne.__webglTexture,H=Z(E);if(E.depthTexture.format===or)Q(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(E.depthTexture.format===dr)Q(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function we(P){let E=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ne=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ne){let he=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ne.removeEventListener("dispose",he)};ne.addEventListener("dispose",he),E.__depthDisposeCallback=he}E.__boundDepthTexture=ne}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");_e(E.__webglFramebuffer,P)}else if(W){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]===void 0)E.__webglDepthbuffer[ne]=i.createRenderbuffer(),J(E.__webglDepthbuffer[ne],P,!1);else{let he=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=E.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,H)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),J(E.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(P,E,W){let ne=n.get(P);E!==void 0&&ce(ne.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&we(P)}function me(P){let E=P.texture,W=n.get(P),ne=n.get(E);P.addEventListener("dispose",b);let he=P.textures,H=P.isWebGLCubeRenderTarget===!0,ie=he.length>1;if(ie||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=E.version,o.memory.textures++),H){W.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[ue]=[];for(let ye=0;ye<E.mipmaps.length;ye++)W.__webglFramebuffer[ue][ye]=i.createFramebuffer()}else W.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let ue=0;ue<E.mipmaps.length;ue++)W.__webglFramebuffer[ue]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ie)for(let ue=0,ye=he.length;ue<ye;ue++){let We=n.get(he[ue]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Q(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ue=0;ue<he.length;ue++){let ye=he[ue];W.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ue]);let We=r.convert(ye.format,ye.colorSpace),ve=r.convert(ye.type),Te=_(ye.internalFormat,We,ve,ye.colorSpace,P.isXRRenderTarget===!0),Ue=Z(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,Te,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,W.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),J(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),be(i.TEXTURE_CUBE_MAP,E);for(let ue=0;ue<6;ue++)if(E.mipmaps&&E.mipmaps.length>0)for(let ye=0;ye<E.mipmaps.length;ye++)ce(W.__webglFramebuffer[ue][ye],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye);else ce(W.__webglFramebuffer[ue],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){for(let ue=0,ye=he.length;ue<ye;ue++){let We=he[ue],ve=n.get(We);t.bindTexture(i.TEXTURE_2D,ve.__webglTexture),be(i.TEXTURE_2D,We),ce(W.__webglFramebuffer,P,We,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),g(We)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ne.__webglTexture),be(ue,E),E.mipmaps&&E.mipmaps.length>0)for(let ye=0;ye<E.mipmaps.length;ye++)ce(W.__webglFramebuffer[ye],P,E,i.COLOR_ATTACHMENT0,ue,ye);else ce(W.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,ue,0);g(E)&&p(ue),t.unbindTexture()}P.depthBuffer&&we(P)}function Y(P){let E=P.textures;for(let W=0,ne=E.length;W<ne;W++){let he=E[W];if(g(he)){let H=y(P),ie=n.get(he).__webglTexture;t.bindTexture(H,ie),p(H),t.unbindTexture()}}}let K=[],I=[];function fe(P){if(P.samples>0){if(Q(P)===!1){let E=P.textures,W=P.width,ne=P.height,he=i.COLOR_BUFFER_BIT,H=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(P),ue=E.length>1;if(ue)for(let ye=0;ye<E.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let ye=0;ye<E.length;ye++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ye]);let We=n.get(E[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,W,ne,0,0,W,ne,he,i.NEAREST),c===!0&&(K.length=0,I.length=0,K.push(i.COLOR_ATTACHMENT0+ye),P.depthBuffer&&P.resolveDepthBuffer===!1&&(K.push(H),I.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let ye=0;ye<E.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ye]);let We=n.get(E[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Z(P){return Math.min(s.maxSamples,P.samples)}function Q(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function le(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Re(P,E){let W=P.colorSpace,ne=P.format,he=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==br&&W!==es&&(lt.getTransfer(W)===Mt?(ne!==Un||he!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function Se(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=k,this.rebindTextures=te,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Q}function T1(i,e){function t(n,s=es){let r,o=lt.getTransfer(s);if(n===ni)return i.UNSIGNED_BYTE;if(n===ih)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Td)return i.BYTE;if(n===Ad)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===nh)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Cd)return i.ALPHA;if(n===Id)return i.RGB;if(n===Un)return i.RGBA;if(n===Pd)return i.LUMINANCE;if(n===Ld)return i.LUMINANCE_ALPHA;if(n===or)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===Ls)return i.RED;if(n===rh)return i.RED_INTEGER;if(n===Dd)return i.RG;if(n===oh)return i.RG_INTEGER;if(n===ah)return i.RGBA_INTEGER;if(n===Ta||n===Aa||n===Ra||n===Ca)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Wl||n===Xl||n===ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===$l||n===Zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===$l)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jl||n===Kl||n===jl||n===Ql||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===ou||n===au||n===cu||n===lu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===iu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===su)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ru)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ou)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===au)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ia||n===uu||n===hu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ia)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ud||n===fu||n===du||n===pu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===du)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function P1(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Bd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),l(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,_):p.isSpriteMaterial?u(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,Ms.copy(v),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),g.envMapRotation.value.setFromMatrix4(I1.makeRotationFromEuler(Ms)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function l(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function u(y,_){let v=s[y.id];v===void 0&&(m(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",g));let C=_.program;n.updateUBOMapping(y,C);let w=e.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function h(y){let _=l();y.__bindingPointIndex=_;let v=i.createBuffer(),C=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function l(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],v=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,b=v.length;w<b;w++){let R=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,M=R.length;S<M;S++){let T=R[S];if(d(T,w,S,C)===!0){let L=T.__offset,N=Array.isArray(T.value)?T.value:[T.value],O=0;for(let B=0;B<N.length;B++){let z=N[B],q=x(z);typeof z=="number"||typeof z=="boolean"?(T.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,L+O,T.__data)):z.isMatrix3?(T.__data[0]=z.elements[0],T.__data[1]=z.elements[1],T.__data[2]=z.elements[2],T.__data[3]=0,T.__data[4]=z.elements[3],T.__data[5]=z.elements[4],T.__data[6]=z.elements[5],T.__data[7]=0,T.__data[8]=z.elements[6],T.__data[9]=z.elements[7],T.__data[10]=z.elements[8],T.__data[11]=0):(z.toArray(T.__data,O),O+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,C){let w=y.value,b=_+"_"+v;if(C[b]===void 0)return typeof w=="number"||typeof w=="boolean"?C[b]=w:C[b]=w.clone(),!0;{let R=C[b];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return C[b]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(y){let _=y.uniforms,v=0,C=16;for(let b=0,R=_.length;b<R;b++){let S=Array.isArray(_[b])?_[b]:[_[b]];for(let M=0,T=S.length;M<T;M++){let L=S[M],N=Array.isArray(L.value)?L.value:[L.value];for(let O=0,B=N.length;O<B;O++){let z=N[O],q=x(z),k=v%C,re=k%q.boundary,pe=k+re;v+=re,pe!==0&&C-pe<q.storage&&(v+=C-pe),L.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=q.storage}}}let w=v%C;return w>0&&(v+=C-w),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:u,dispose:p}}function _a(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(ka.fromBufferAttribute(o,s),Va.fromBufferAttribute(o,r),t.distanceSqToSegment(ka,Va,Tl,dd)>n)return;Tl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Tl);if(!(c<e.near||c>e.far))return{distance:c,point:dd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function xd(i,e,t,n,s,r,o){let a=Uu.distanceSqToPoint(i);if(a<t){let c=new D;Uu.closestPointToPoint(i,c),c.applyMatrix4(n);let u=s.ray.origin.distanceTo(c);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function hh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,u){s(o,a,u*(a-r),u*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,u,h,l){let f=(o-r)/u-(a-r)/(u+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+l)+(c-a)/l;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function vd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function U1(i,e){let t=1-i;return t*t*e}function N1(i,e){return 2*(1-i)*i*e}function F1(i,e){return i*i*e}function Kr(i,e,t,n){return U1(i,e)+N1(i,t)+F1(i,n)}function z1(i,e){let t=1-i;return t*t*t*e}function O1(i,e){let t=1-i;return 3*t*t*i*e}function B1(i,e){return 3*(1-i)*i*i*e}function H1(i,e){return i*i*i*e}function jr(i,e,t,n,s){return z1(i,e)+O1(i,t)+B1(i,n)+H1(i,s)}function Xd(i,e,t,n,s){let r,o;if(s===iy(i,e,t,n)>0)for(r=e;r<t;r+=n)o=_d(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=_d(r,i[r],i[r+1],o);return o&&ac(o,o.next)&&(fo(o),o=o.next),o}function Rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ac(t,t.next)||It(t.prev,t,t.next)===0)){if(fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function uo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&K1(i,n,s,r);let a=i,c,u;for(;i.prev!==i.next;){if(c=i.prev,u=i.next,r?G1(i,n,s,r):V1(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),fo(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=W1(Rs(i),e,t),uo(i,e,t,n,s,r,2)):o===2&&X1(i,e,t,n,s,r):uo(Rs(i),e,t,n,s,r,1);break}}}function V1(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,u=n.y,h=s<r?s<o?s:o:r<o?r:o,l=a<c?a<u?a:u:c<u?c:u,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>u?a:u:c>u?c:u,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=l&&m.y<=d&&sr(s,a,r,c,o,u,m.x,m.y)&&It(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function G1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(It(s,r,o)>=0)return!1;let a=s.x,c=r.x,u=o.x,h=s.y,l=r.y,f=o.y,d=a<c?a<u?a:u:c<u?c:u,m=h<l?h<f?h:f:l<f?l:f,x=a>c?a>u?a:u:c>u?c:u,g=h>l?h>f?h:f:l>f?l:f,p=Bu(d,m,e,t,n),y=Bu(x,g,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&sr(a,h,c,l,u,f,_.x,_.y)&&It(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&sr(a,h,c,l,u,f,v.x,v.y)&&It(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&sr(a,h,c,l,u,f,_.x,_.y)&&It(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&sr(a,h,c,l,u,f,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function W1(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ac(s,r)&&qd(s,n,n.next,r)&&ho(s,r)&&ho(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),fo(n),fo(n.next),n=i=r),n=n.next}while(n!==i);return Rs(n)}function X1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ey(o,a)){let c=Yd(o,a);o=Rs(o,o.next),c=Rs(c,c.next),uo(o,e,t,n,s,r,0),uo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function q1(i,e,t,n){let s=[],r,o,a,c,u;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,u=Xd(i,a,c,n,!1),u===u.next&&(u.steiner=!0),s.push(Q1(u));for(s.sort(Y1),r=0;r<s.length;r++)t=$1(s[r],t);return t}function Y1(i,e){return i.x-e.x}function $1(i,e){let t=Z1(i,e);if(!t)return e;let n=Yd(t,i);return Rs(n,n.next),Rs(t,t.next)}function Z1(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,u=s.y,h=1/0,l;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&sr(o<u?r:n,o,c,u,o<u?n:r,o,t.x,t.y)&&(l=Math.abs(o-t.y)/(r-t.x),ho(t,i)&&(l<h||l===h&&(t.x>s.x||t.x===s.x&&J1(s,t)))&&(s=t,h=l)),t=t.next;while(t!==a);return s}function J1(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function K1(i,e,t,n){let s=i;do s.z===0&&(s.z=Bu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,j1(s)}function j1(i){let e,t,n,s,r,o,a,c,u=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<u&&(a++,n=n.nextZ,!!n);e++);for(c=u;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(o>1);return i}function Bu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Q1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function sr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ey(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ty(i,e)&&(ho(i,e)&&ho(e,i)&&ny(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||ac(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ac(i,e){return i.x===e.x&&i.y===e.y}function qd(i,e,t,n){let s=Ea(It(i,e,t)),r=Ea(It(i,e,n)),o=Ea(It(t,n,i)),a=Ea(It(t,n,e));return!!(s!==r&&o!==a||s===0&&Sa(i,t,e)||r===0&&Sa(i,n,e)||o===0&&Sa(t,i,n)||a===0&&Sa(t,e,n))}function Sa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ea(i){return i>0?1:i<0?-1:0}function ty(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&qd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ho(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function ny(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Yd(i,e){let t=new Hu(i.i,i.x,i.y),n=new Hu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _d(i,e,t,n){let s=new Hu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function iy(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function yd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Md(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function ry(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function wa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $m,hf,Zm,go,Qu,Ri,ss,pn,nn,ts,rr,Qr,ff,df,Jm,Ss,Km,jm,Qm,e0,t0,n0,i0,s0,Pl,Ll,r0,o0,a0,c0,l0,u0,h0,f0,d0,Dl,Ul,Nl,lr,Fl,zl,Ol,Bl,eh,p0,m0,ns,g0,x0,v0,th,_0,y0,M0,wd,ur,hr,Hl,kl,sc,rs,Ii,Vl,Nn,b0,Jo,Ut,Jc,Rn,ni,Td,Ad,eo,nh,Di,pi,On,ih,sh,fr,Rd,Cd,Id,Un,Pd,Ld,or,dr,Ls,rh,Dd,oh,ah,Ta,Aa,Ra,Ca,Gl,Wl,Xl,ql,Yl,$l,Zl,Jl,Kl,jl,Ql,eu,tu,nu,iu,su,ru,ou,au,cu,lu,Ia,uu,hu,Ud,fu,du,pu,Pa,mu,Kc,pf,mf,gf,S0,ch,lh,E0,es,bt,br,rc,Mt,Vs,xf,w0,T0,A0,Nd,R0,C0,I0,P0,vf,_f,Pi,La,os,fn,jc,gu,Me,nt,el,yf,lt,Mf,bf,Sf,Ef,wf,Gs,xu,z0,Da,O0,cn,ht,vu,vn,pr,_u,sn,D,nl,Tf,ii,Si,jn,Ko,Ws,Xs,qs,$i,Zi,gs,kr,jo,Qo,xs,B0,Vr,sl,si,Ei,rl,ea,Ji,ol,ta,al,no,Ye,Ys,Qn,H0,k0,Ki,na,Ln,Af,Rf,Xt,Ua,V0,Cf,$s,wi,ia,Gr,G0,W0,If,Pf,Lf,Df,X0,Zs,cl,ln,ei,Ti,ll,Ai,Js,Ks,Uf,ul,hl,fl,dl,pl,ml,Es,zd,ji,sa,qe,dn,q0,mi,ri,Ci,Od,Ht,ra,ft,Na,Fa,Ge,J0,Wn,xl,js,Dn,Wr,en,ct,Nf,vs,oa,Ff,aa,ca,la,vl,ua,zf,ha,ot,xt,Q0,eg,tg,qt,za,Qi,Of,Bf,an,Qs,er,yu,Oa,Mu,_l,ng,ig,ti,_s,da,io,_n,rg,og,ag,cg,lg,ug,hg,fg,dg,pg,mg,gg,xg,vg,_g,yg,Mg,bg,Sg,Eg,wg,Tg,Ag,Rg,Cg,Ig,Pg,Lg,Dg,Ug,Ng,Fg,zg,Og,Bg,Hg,kg,Vg,Gg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,jg,Qg,ex,tx,nx,ix,sx,rx,ox,ax,cx,lx,ux,hx,fx,dx,px,mx,gx,xx,vx,_x,yx,Mx,bx,Sx,Ex,wx,Tx,Ax,Rx,Cx,Ix,Px,Lx,Dx,Ux,Nx,Fx,zx,Ox,Bx,Hx,kx,Vx,Gx,Wx,Xx,qx,Yx,$x,Zx,Jx,Kx,jx,Qx,ev,tv,nv,iv,sv,rv,ov,av,cv,lv,uv,hv,fv,dv,pv,mv,gv,xv,vv,_v,yv,Mv,bv,Sv,Ev,wv,Tv,Av,Rv,Cv,Iv,Pv,Lv,Dv,Uv,Nv,Fv,zv,it,Ie,di,pa,ys,Ov,as,ir,Hf,ws,yl,kf,Ml,bl,Sl,El,bs,tr,Vf,gr,xr,kd,qf,Vd,Gd,Wd,Yf,$f,Zf,Jf,Kf,bu,Su,Eu,wl,cr,k_,V_,ed,ga,K_,j_,e1,c1,Tu,Au,m1,so,Ru,_1,y1,b1,Cu,Xn,A1,Jr,R1,C1,Iu,Pu,Ms,I1,Ba,Ha,cs,Fn,oi,nr,ud,xa,hd,D1,Xr,qr,ai,ro,ka,Va,fd,Yr,va,Tl,dd,Lu,pd,md,vr,Du,gd,Uu,ya,Ma,oo,Ui,qn,ao,Nu,ba,Al,Rl,Cl,co,Ga,Fu,Wa,zu,Xa,qa,Ya,$a,Ou,Ts,lo,Yn,kt,Za,Ja,As,k1,is,_r,sy,yn,Ka,zn,Cs,ja,po,Ni,yr,ku,Vu,Gu,ci,Is,Wu,Xu,qu,Qa,Ps,Yu,bd,$u,ay,mo,Zu,ec,tc,nc,Il,Sd,Ed,Ju,Ku,ic,Mr,fh,cy,dh,ly,uy,hy,fy,dy,py,my,ju,Rt,CM,gi=Pn(()=>{$m=0,hf=1,Zm=2,go=1,Qu=2,Ri=3,ss=0,pn=1,nn=2,ts=0,rr=1,Qr=2,ff=3,df=4,Jm=5,Ss=100,Km=101,jm=102,Qm=103,e0=104,t0=200,n0=201,i0=202,s0=203,Pl=204,Ll=205,r0=206,o0=207,a0=208,c0=209,l0=210,u0=211,h0=212,f0=213,d0=214,Dl=0,Ul=1,Nl=2,lr=3,Fl=4,zl=5,Ol=6,Bl=7,eh=0,p0=1,m0=2,ns=0,g0=1,x0=2,v0=3,th=4,_0=5,y0=6,M0=7,wd=300,ur=301,hr=302,Hl=303,kl=304,sc=306,rs=1e3,Ii=1001,Vl=1002,Nn=1003,b0=1004,Jo=1005,Ut=1006,Jc=1007,Rn=1008,ni=1009,Td=1010,Ad=1011,eo=1012,nh=1013,Di=1014,pi=1015,On=1016,ih=1017,sh=1018,fr=1020,Rd=35902,Cd=1021,Id=1022,Un=1023,Pd=1024,Ld=1025,or=1026,dr=1027,Ls=1028,rh=1029,Dd=1030,oh=1031,ah=1033,Ta=33776,Aa=33777,Ra=33778,Ca=33779,Gl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,$l=37492,Zl=37496,Jl=37808,Kl=37809,jl=37810,Ql=37811,eu=37812,tu=37813,nu=37814,iu=37815,su=37816,ru=37817,ou=37818,au=37819,cu=37820,lu=37821,Ia=36492,uu=36494,hu=36495,Ud=36283,fu=36284,du=36285,pu=36286,Pa=2300,mu=2301,Kc=2302,pf=2400,mf=2401,gf=2402,S0=3200,ch=3201,lh=0,E0=1,es="",bt="srgb",br="srgb-linear",rc="linear",Mt="srgb",Vs=7680,xf=519,w0=512,T0=513,A0=514,Nd=515,R0=516,C0=517,I0=518,P0=519,vf=35044,_f="300 es",Pi=2e3,La=2001,os=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jc=Math.PI/180,gu=180/Math.PI;Me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class i{constructor(e,t,n,s,r,o,a,c,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,u)}set(e,t,n,s,r,o,a,c,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],u=n[1],h=n[4],l=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],_=s[4],v=s[7],C=s[2],w=s[5],b=s[8];return r[0]=o*x+a*y+c*C,r[3]=o*g+a*_+c*w,r[6]=o*p+a*v+c*b,r[1]=u*x+h*y+l*C,r[4]=u*g+h*_+l*w,r[7]=u*p+h*v+l*b,r[2]=f*x+d*y+m*C,r[5]=f*g+d*_+m*w,r[8]=f*p+d*v+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],h=e[8];return t*o*h-t*a*u-n*r*h+n*a*c+s*r*u-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],h=e[8],l=h*o-a*u,f=a*c-h*r,d=u*r-o*c,m=t*l+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=l*x,e[1]=(s*u-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-u*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*o+u*a)+o+e,-s*u,s*c,-s*(-u*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(el.makeScale(e,t)),this}rotate(e){return this.premultiply(el.makeRotation(-e)),this}translate(e,t){return this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},el=new nt;yf={};lt={enabled:!0,workingColorSpace:br,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Mt&&(i.r=Li(i.r),i.g=Li(i.g),i.b=Li(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Mt&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===es?rc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};Mf=[.64,.33,.3,.6,.15,.06],bf=[.2126,.7152,.0722],Sf=[.3127,.329],Ef=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wf=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);lt.define({[br]:{primaries:Mf,whitePoint:Sf,transfer:rc,toXYZ:Ef,fromXYZ:wf,luminanceCoefficients:bf,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:Mf,whitePoint:Sf,transfer:Mt,toXYZ:Ef,fromXYZ:wf,luminanceCoefficients:bf,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}});xu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gs===void 0&&(Gs=to("canvas")),Gs.width=e.width,Gs.height=e.height;let n=Gs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=to("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},z0=0,Da=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(tl(s[o].image)):r.push(tl(s[o]))}else r=tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};O0=0,cn=class i extends os{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=Ut,o=Rn,a=Un,c=ni,u=i.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Sr(),this.name="",this.source=new Da(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rs:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rs:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=wd;cn.DEFAULT_ANISOTROPY=1;ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,u=c[0],h=c[4],l=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(l-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(l+x)<.1&&Math.abs(m+g)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(u+1)/2,v=(d+1)/2,C=(p+1)/2,w=(h+f)/4,b=(l+x)/4,R=(m+g)/4;return _>v&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=b/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=R/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=b/r,s=R/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(l-x)*(l-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(l-x)/y,this.z=(f-h)/y,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vu=class extends os{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Da(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends vu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_u=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],u=n[s+1],h=n[s+2],l=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=u,e[t+2]=h,e[t+3]=l;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(l!==x||c!==f||u!==d||h!==m){let g=1-a,p=c*f+u*d+h*m+l*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let C=Math.sqrt(_),w=Math.atan2(C,p*y);g=Math.sin(g*w)/C,a=Math.sin(a*w)/C}let v=a*y;if(c=c*g+f*v,u=u*g+d*v,h=h*g+m*v,l=l*g+x*v,g===1-a){let C=1/Math.sqrt(c*c+u*u+h*h+l*l);c*=C,u*=C,h*=C,l*=C}}e[t]=c,e[t+1]=u,e[t+2]=h,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],u=n[s+2],h=n[s+3],l=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*l+c*d-u*f,e[t+1]=c*m+h*f+u*l-a*d,e[t+2]=u*m+h*d+a*f-c*l,e[t+3]=h*m-a*l-c*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,u=a(n/2),h=a(s/2),l=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*l+u*d*m,this._y=u*d*l-f*h*m,this._z=u*h*m+f*d*l,this._w=u*h*l-f*d*m;break;case"YXZ":this._x=f*h*l+u*d*m,this._y=u*d*l-f*h*m,this._z=u*h*m-f*d*l,this._w=u*h*l+f*d*m;break;case"ZXY":this._x=f*h*l-u*d*m,this._y=u*d*l+f*h*m,this._z=u*h*m+f*d*l,this._w=u*h*l-f*d*m;break;case"ZYX":this._x=f*h*l-u*d*m,this._y=u*d*l+f*h*m,this._z=u*h*m-f*d*l,this._w=u*h*l+f*d*m;break;case"YZX":this._x=f*h*l+u*d*m,this._y=u*d*l+f*h*m,this._z=u*h*m-f*d*l,this._w=u*h*l-f*d*m;break;case"XZY":this._x=f*h*l-u*d*m,this._y=u*d*l-f*h*m,this._z=u*h*m+f*d*l,this._w=u*h*l+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],u=t[2],h=t[6],l=t[10],f=n+a+l;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(n>a&&n>l){let d=2*Math.sqrt(1+n-a-l);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>l){let d=2*Math.sqrt(1+a-n-l);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+l-n-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,u=t._z,h=t._w;return this._x=n*h+o*a+s*u-r*c,this._y=s*h+o*c+r*a-n*u,this._z=r*h+o*u+n*c-s*a,this._w=o*h-n*a-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let u=Math.sqrt(c),h=Math.atan2(u,a),l=Math.sin((1-t)*h)/u,f=Math.sin(t*h)/u;return this._w=o*l+this._w*f,this._x=n*l+this._x*f,this._y=s*l+this._y*f,this._z=r*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,u=2*(o*s-a*n),h=2*(a*t-r*s),l=2*(r*n-o*t);return this.x=t+c*u+o*l-a*h,this.y=n+c*h+a*u-r*l,this.z=s+c*l+r*h-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nl.copy(this).projectOnVector(e),this.sub(nl)}reflect(e){return this.sub(nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new D,Tf=new sn,ii=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ko.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(e.matrixWorld),this.union(Ko)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),jo.subVectors(this.max,kr),Ws.subVectors(e.a,kr),Xs.subVectors(e.b,kr),qs.subVectors(e.c,kr),$i.subVectors(Xs,Ws),Zi.subVectors(qs,Xs),gs.subVectors(Ws,qs);let t=[0,-$i.z,$i.y,0,-Zi.z,Zi.y,0,-gs.z,gs.y,$i.z,0,-$i.x,Zi.z,0,-Zi.x,gs.z,0,-gs.x,-$i.y,$i.x,0,-Zi.y,Zi.x,0,-gs.y,gs.x,0];return!il(t,Ws,Xs,qs,jo)||(t=[1,0,0,0,1,0,0,0,1],!il(t,Ws,Xs,qs,jo))?!1:(Qo.crossVectors($i,Zi),t=[Qo.x,Qo.y,Qo.z],il(t,Ws,Xs,qs,jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Si=[new D,new D,new D,new D,new D,new D,new D,new D],jn=new D,Ko=new ii,Ws=new D,Xs=new D,qs=new D,$i=new D,Zi=new D,gs=new D,kr=new D,jo=new D,Qo=new D,xs=new D;B0=new ii,Vr=new D,sl=new D,si=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):B0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(sl)),this.expandByPoint(Vr.copy(e.center).sub(sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ei=new D,rl=new D,ea=new D,Ji=new D,ol=new D,ta=new D,al=new D,no=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rl.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(rl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ea),a=Ji.dot(this.direction),c=-Ji.dot(ea),u=Ji.lengthSq(),h=Math.abs(1-o*o),l,f,d,m;if(h>0)if(l=o*c-a,f=o*a-c,m=r*h,l>=0)if(f>=-m)if(f<=m){let x=1/h;l*=x,f*=x,d=l*(l+o*f+2*a)+f*(o*l+f+2*c)+u}else f=r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*c)+u;else f=-r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*c)+u;else f<=-m?(l=Math.max(0,-(-o*r+a)),f=l>0?-r:Math.min(Math.max(-r,-c),r),d=-l*l+f*(f+2*c)+u):f<=m?(l=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+u):(l=Math.max(0,-(o*r+a)),f=l>0?r:Math.min(Math.max(-r,-c),r),d=-l*l+f*(f+2*c)+u);else f=o>0?-r:r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(rl).addScaledVector(ea,f),d}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,u=1/this.direction.x,h=1/this.direction.y,l=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),l>=0?(a=(e.min.z-f.z)*l,c=(e.max.z-f.z)*l):(a=(e.max.z-f.z)*l,c=(e.min.z-f.z)*l),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){ol.subVectors(t,e),ta.subVectors(n,e),al.crossVectors(ol,ta);let o=this.direction.dot(al),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);let c=a*this.direction.dot(ta.crossVectors(Ji,ta));if(c<0)return null;let u=a*this.direction.dot(ol.cross(Ji));if(u<0||c+u>o)return null;let h=-a*Ji.dot(al);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(e,t,n,s,r,o,a,c,u,h,l,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,u,h,l,f,d,m,x,g)}set(e,t,n,s,r,o,a,c,u,h,l,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=u,p[6]=h,p[10]=l,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),u=Math.sin(s),h=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*l,m=a*h,x=a*l;t[0]=c*h,t[4]=-c*l,t[8]=u,t[1]=d+m*u,t[5]=f-x*u,t[9]=-a*c,t[2]=x-f*u,t[6]=m+d*u,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*l,m=u*h,x=u*l;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*u,t[1]=o*l,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*l,m=u*h,x=u*l;t[0]=f-x*a,t[4]=-o*l,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*u,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*l,m=a*h,x=a*l;t[0]=c*h,t[4]=m*u-d,t[8]=f*u+x,t[1]=c*l,t[5]=x*u+f,t[9]=d*u-m,t[2]=-u,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*u,m=a*c,x=a*u;t[0]=c*h,t[4]=x-f*l,t[8]=m*l+d,t[1]=l,t[5]=o*h,t[9]=-a*h,t[2]=-u*h,t[6]=d*l+m,t[10]=f-x*l}else if(e.order==="XZY"){let f=o*c,d=o*u,m=a*c,x=a*u;t[0]=c*h,t[4]=-l,t[8]=u*h,t[1]=f*l+x,t[5]=o*h,t[9]=d*l-m,t[2]=m*l-d,t[6]=a*h,t[10]=x*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(H0,e,k0)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Ki.crossVectors(n,Ln),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Ki.crossVectors(n,Ln)),Ki.normalize(),na.crossVectors(Ln,Ki),s[0]=Ki.x,s[4]=na.x,s[8]=Ln.x,s[1]=Ki.y,s[5]=na.y,s[9]=Ln.y,s[2]=Ki.z,s[6]=na.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],u=n[12],h=n[1],l=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],_=n[7],v=n[11],C=n[15],w=s[0],b=s[4],R=s[8],S=s[12],M=s[1],T=s[5],L=s[9],N=s[13],O=s[2],B=s[6],z=s[10],q=s[14],k=s[3],re=s[7],pe=s[11],de=s[15];return r[0]=o*w+a*M+c*O+u*k,r[4]=o*b+a*T+c*B+u*re,r[8]=o*R+a*L+c*z+u*pe,r[12]=o*S+a*N+c*q+u*de,r[1]=h*w+l*M+f*O+d*k,r[5]=h*b+l*T+f*B+d*re,r[9]=h*R+l*L+f*z+d*pe,r[13]=h*S+l*N+f*q+d*de,r[2]=m*w+x*M+g*O+p*k,r[6]=m*b+x*T+g*B+p*re,r[10]=m*R+x*L+g*z+p*pe,r[14]=m*S+x*N+g*q+p*de,r[3]=y*w+_*M+v*O+C*k,r[7]=y*b+_*T+v*B+C*re,r[11]=y*R+_*L+v*z+C*pe,r[15]=y*S+_*N+v*q+C*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],u=e[13],h=e[2],l=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*l-s*u*l-r*a*f+n*u*f+s*a*d-n*c*d)+x*(+t*c*d-t*u*f+r*o*f-s*o*d+s*u*h-r*c*h)+g*(+t*u*l-t*a*d-r*o*l+n*o*d+r*a*h-n*u*h)+p*(-s*a*h-t*c*l+t*a*f+s*o*l-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],h=e[8],l=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=l*g*u-x*f*u+x*c*d-a*g*d-l*c*p+a*f*p,_=m*f*u-h*g*u-m*c*d+o*g*d+h*c*p-o*f*p,v=h*x*u-m*l*u+m*a*d-o*x*d-h*a*p+o*l*p,C=m*l*c-h*x*c-m*a*f+o*x*f+h*a*g-o*l*g,w=t*y+n*_+s*v+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/w;return e[0]=y*b,e[1]=(x*f*r-l*g*r-x*s*d+n*g*d+l*s*p-n*f*p)*b,e[2]=(a*g*r-x*c*r+x*s*u-n*g*u-a*s*p+n*c*p)*b,e[3]=(l*c*r-a*f*r-l*s*u+n*f*u+a*s*d-n*c*d)*b,e[4]=_*b,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*b,e[6]=(m*c*r-o*g*r-m*s*u+t*g*u+o*s*p-t*c*p)*b,e[7]=(o*f*r-h*c*r+h*s*u-t*f*u-o*s*d+t*c*d)*b,e[8]=v*b,e[9]=(m*l*r-h*x*r-m*n*d+t*x*d+h*n*p-t*l*p)*b,e[10]=(o*x*r-m*a*r+m*n*u-t*x*u-o*n*p+t*a*p)*b,e[11]=(h*a*r-o*l*r-h*n*u+t*l*u+o*n*d-t*a*d)*b,e[12]=C*b,e[13]=(h*x*s-m*l*s+m*n*f-t*x*f-h*n*g+t*l*g)*b,e[14]=(m*a*s-o*x*s-m*n*c+t*x*c+o*n*g-t*a*g)*b,e[15]=(o*l*s-h*a*s+h*n*c-t*l*c-o*n*f+t*a*f)*b,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,u=r*o,h=r*a;return this.set(u*o+n,u*a-s*c,u*c+s*a,0,u*a+s*c,h*a+n,h*c-s*o,0,u*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,u=r+r,h=o+o,l=a+a,f=r*u,d=r*h,m=r*l,x=o*h,g=o*l,p=a*l,y=c*u,_=c*h,v=c*l,C=n.x,w=n.y,b=n.z;return s[0]=(1-(x+p))*C,s[1]=(d+v)*C,s[2]=(m-_)*C,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+p))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(m+_)*b,s[9]=(g-y)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),a=Ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let u=1/r,h=1/o,l=1/a;return Qn.elements[0]*=u,Qn.elements[1]*=u,Qn.elements[2]*=u,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=l,Qn.elements[9]*=l,Qn.elements[10]*=l,t.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Pi){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),l=(t+e)/(t-e),f=(n+s)/(n-s),d,m;if(a===Pi)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===La)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=l,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Pi){let c=this.elements,u=1/(t-e),h=1/(n-s),l=1/(o-r),f=(t+e)*u,d=(n+s)*h,m,x;if(a===Pi)m=(o+r)*l,x=-2*l;else if(a===La)m=r*l,x=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ys=new D,Qn=new Ye,H0=new D(0,0,0),k0=new D(1,1,1),Ki=new D,na=new D,Ln=new D,Af=new Ye,Rf=new sn,Xt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],u=s[5],h=s[9],l=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(tn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Af,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xt.DEFAULT_ORDER="XYZ";Ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},V0=0,Cf=new D,$s=new sn,wi=new Ye,ia=new D,Gr=new D,G0=new D,W0=new sn,If=new D(1,0,0),Pf=new D(0,1,0),Lf=new D(0,0,1),Df={type:"added"},X0={type:"removed"},Zs={type:"childadded",child:null},cl={type:"childremoved",child:null},ln=class i extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Xt,n=new sn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new nt}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(If,e)}rotateY(e){return this.rotateOnAxis(Pf,e)}rotateZ(e){return this.rotateOnAxis(Lf,e)}translateOnAxis(e,t){return Cf.copy(e).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(If,e)}translateY(e){return this.translateOnAxis(Pf,e)}translateZ(e){return this.translateOnAxis(Lf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ia.copy(e):ia.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Gr,ia,this.up):wi.lookAt(ia,Gr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(wi),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Df),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(X0),cl.child=e,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Df),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,G0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,W0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){let l=c[u];r(e.shapes,l)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),u=o(e.textures),h=o(e.images),l=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),l.length>0&&(n.shapes=l),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let u in a){let h=a[u];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ln.DEFAULT_UP=new D(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ei=new D,Ti=new D,ll=new D,Ai=new D,Js=new D,Ks=new D,Uf=new D,ul=new D,hl=new D,fl=new D,dl=new ht,pl=new ht,ml=new ht,Es=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),Ti.subVectors(n,t),ll.subVectors(e,t);let o=ei.dot(ei),a=ei.dot(Ti),c=ei.dot(ll),u=Ti.dot(Ti),h=Ti.dot(ll),l=o*u-a*a;if(l===0)return r.set(0,0,0),null;let f=1/l,d=(u*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(o,Ai.y),c.addScaledVector(a,Ai.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return dl.setScalar(0),pl.setScalar(0),ml.setScalar(0),dl.fromBufferAttribute(e,t),pl.fromBufferAttribute(e,n),ml.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(dl,r.x),o.addScaledVector(pl,r.y),o.addScaledVector(ml,r.z),o}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),Ti.subVectors(e,t),ei.cross(Ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ei.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,n),Ks.subVectors(r,n),ul.subVectors(e,n);let c=Js.dot(ul),u=Ks.dot(ul);if(c<=0&&u<=0)return t.copy(n);hl.subVectors(e,s);let h=Js.dot(hl),l=Ks.dot(hl);if(h>=0&&l<=h)return t.copy(s);let f=c*l-h*u;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Js,o);fl.subVectors(e,r);let d=Js.dot(fl),m=Ks.dot(fl);if(m>=0&&d<=m)return t.copy(r);let x=d*u-c*m;if(x<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(n).addScaledVector(Ks,a);let g=h*m-d*l;if(g<=0&&l-h>=0&&d-m>=0)return Uf.subVectors(r,s),a=(l-h)/(l-h+(d-m)),t.copy(s).addScaledVector(Uf,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Js,o).addScaledVector(Ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},sa={h:0,s:0,l:0};qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=L0(e,1),t=tn(t,0,1),n=tn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=gl(o,r,e+1/3),this.g=gl(o,r,e),this.b=gl(o,r,e-1/3)}return lt.toWorkingColorSpace(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=zd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return lt.fromWorkingColorSpace(dn.copy(this),e),Math.round(tn(dn.r*255,0,255))*65536+Math.round(tn(dn.g*255,0,255))*256+Math.round(tn(dn.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,u,h=(a+o)/2;if(a===o)c=0,u=0;else{let l=o-a;switch(u=h<=.5?l/(o+a):l/(2-o-a),o){case n:c=(s-r)/l+(s<r?6:0);break;case s:c=(r-n)/l+2;break;case r:c=(n-s)/l+4;break}c/=6}return e.h=c,e.s=u,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=bt){lt.fromWorkingColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(sa);let n=Qc(ji.h,sa.h,t),s=Qc(ji.s,sa.s,t),r=Qc(ji.l,sa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new qe;qe.NAMES=zd;q0=0,mi=class extends os{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Sr(),this.name="",this.blending=rr,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Ll,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==ss&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ll&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ri=class extends mi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ci=Y0();Od={toHalfFloat:$0,fromHalfFloat:Z0},Ht=new D,ra=new Me,ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vf,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=An(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hr(t,this.array)),t}setX(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hr(t,this.array)),t}setY(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hr(t,this.array)),t}setW(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),n=An(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),n=An(n,this.array),s=An(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),n=An(n,this.array),s=An(s,this.array),r=An(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vf&&(e.usage=this.usage),e}},Na=class extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Fa=class extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ge=class extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},J0=0,Wn=new Ye,xl=new ln,js=new D,Dn=new ii,Wr=new ii,en=new D,ct=class i extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fd(e)?Fa:Na)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Dn.min,Wr.min),Dn.expandByPoint(en),en.addVectors(Dn.max,Wr.max),Dn.expandByPoint(en)):(Dn.expandByPoint(Wr.min),Dn.expandByPoint(Wr.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)en.fromBufferAttribute(a,u),c&&(js.fromBufferAttribute(e,u),en.add(js)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new D,c[R]=new D;let u=new D,h=new D,l=new D,f=new Me,d=new Me,m=new Me,x=new D,g=new D;function p(R,S,M){u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),l.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),h.sub(u),l.sub(u),d.sub(f),m.sub(f);let T=1/(d.x*m.y-m.x*d.y);isFinite(T)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(l,-d.y).multiplyScalar(T),g.copy(l).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(T),a[R].add(x),a[S].add(x),a[M].add(x),c[R].add(g),c[S].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,S=y.length;R<S;++R){let M=y[R],T=M.start,L=M.count;for(let N=T,O=T+L;N<O;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new D,v=new D,C=new D,w=new D;function b(R){C.fromBufferAttribute(s,R),w.copy(C);let S=a[R];_.copy(S),_.sub(C.multiplyScalar(C.dot(S))).normalize(),v.crossVectors(w,S);let T=v.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,T)}for(let R=0,S=y.length;R<S;++R){let M=y[R],T=M.start,L=M.count;for(let N=T,O=T+L;N<O;N+=3)b(e.getX(N+0)),b(e.getX(N+1)),b(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,u=new D,h=new D,l=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),l.subVectors(s,r),h.cross(l),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,g),a.add(h),c.add(h),u.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),l.subVectors(s,r),h.cross(l),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,c){let u=a.array,h=a.itemSize,l=a.normalized,f=new u.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=u[d++]}return new ft(f,h,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],u=e(c,n);t.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let c=[],u=r[a];for(let h=0,l=u.length;h<l;h++){let f=u[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let u=n[c];e.data.attributes[c]=u.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],h=[];for(let l=0,f=u.length;l<f;l++){let d=u[l];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],l=r[u];for(let f=0,d=l.length;f<d;f++)h.push(l[f].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,h=o.length;u<h;u++){let l=o[u];this.addGroup(l.start,l.count,l.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nf=new Ye,vs=new no,oa=new si,Ff=new D,aa=new D,ca=new D,la=new D,vl=new D,ua=new D,zf=new D,ha=new D,ot=class extends ln{constructor(e=new ct,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ua.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let h=a[c],l=r[c];h!==0&&(vl.fromBufferAttribute(l,e),o?ua.addScaledVector(vl,h):ua.addScaledVector(vl.sub(t),h))}t.add(ua)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(oa.containsPoint(vs.origin)===!1&&(vs.intersectSphere(oa,Ff)===null||vs.origin.distanceToSquared(Ff)>(e.far-e.near)**2))&&(Nf.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Nf),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,l=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,C=_;v<C;v+=3){let w=a.getX(v),b=a.getX(v+1),R=a.getX(v+2);s=fa(this,p,e,n,u,h,l,w,b,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=fa(this,o,e,n,u,h,l,y,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,C=_;v<C;v+=3){let w=v,b=v+1,R=v+2;s=fa(this,p,e,n,u,h,l,w,b,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,_=g+1,v=g+2;s=fa(this,o,e,n,u,h,l,y,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};xt=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],u=[],h=[],l=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(l,2));function m(x,g,p,y,_,v,C,w,b,R,S){let M=v/b,T=C/R,L=v/2,N=C/2,O=w/2,B=b+1,z=R+1,q=0,k=0,re=new D;for(let pe=0;pe<z;pe++){let de=pe*T-N;for(let be=0;be<B;be++){let Pe=be*M-L;re[x]=Pe*y,re[g]=de*_,re[p]=O,u.push(re.x,re.y,re.z),re[x]=0,re[g]=0,re[p]=w>0?1:-1,h.push(re.x,re.y,re.z),l.push(be/b),l.push(1-pe/R),q+=1}}for(let pe=0;pe<R;pe++)for(let de=0;de<b;de++){let be=f+de+B*pe,Pe=f+de+B*(pe+1),X=f+(de+1)+B*(pe+1),oe=f+(de+1)+B*pe;c.push(be,Pe,oe),c.push(Pe,X,oe),k+=6}a.addGroup(d,k,S),d+=k,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Q0={clone:mr,merge:xn},eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends mi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eg,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=j0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},za=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new D,Of=new Me,Bf=new Me,an=class extends za{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gu*2*Math.atan(Math.tan(jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Of,Bf),t.subVectors(Bf,Of)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/u,s*=o.width/c,n*=o.height/u}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qs=-90,er=1,yu=class extends ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Qs,er,e,t);s.layers=this.layers,this.add(s);let r=new an(Qs,er,e,t);r.layers=this.layers,this.add(r);let o=new an(Qs,er,e,t);o.layers=this.layers,this.add(o);let a=new an(Qs,er,e,t);a.layers=this.layers,this.add(a);let c=new an(Qs,er,e,t);c.layers=this.layers,this.add(c);let u=new an(Qs,er,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let u of t)this.remove(u);if(e===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,u,h]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(l,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Oa=class extends cn{constructor(e,t,n,s,r,o,a,c,u,h){e=e!==void 0?e:[],t=t!==void 0?t:ur,super(e,t,n,s,r,o,a,c,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mu=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ut}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new xt(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:ts});r.uniforms.tEquirect.value=t;let o=new ot(s,r),a=t.minFilter;return t.minFilter===Rn&&(t.minFilter=Ut),new yu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},_l=new D,ng=new D,ig=new nt,ti=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_l.subVectors(n,t).cross(ng.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ig.getNormalMatrix(e),s=this.coplanarPoint(_l).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new si,da=new D,io=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],u=s[4],h=s[5],l=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,f-u,g-d,v-p).normalize(),n[1].setComponents(c+r,f+u,g+d,v+p).normalize(),n[2].setComponents(c+o,f+h,g+m,v+y).normalize(),n[3].setComponents(c-o,f-h,g-m,v-y).normalize(),n[4].setComponents(c-a,f-l,g-x,v-_).normalize(),t===Pi)n[5].setComponents(c+a,f+l,g+x,v+_).normalize();else if(t===La)n[5].setComponents(a,l,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(da.x=s.normal.x>0?e.max.x:e.min.x,da.y=s.normal.y>0?e.max.y:e.min.y,da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};_n=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),u=a+1,h=c+1,l=e/a,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let _=0;_<u;_++){let v=_*l-r;m.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let _=y+u*p,v=y+u*(p+1),C=y+1+u*(p+1),w=y+1+u*p;d.push(_,v,w),d.push(v,C,w)}this.setIndex(d),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,og=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,vg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_g=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Rg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Cg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ig=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Kg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ix=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ax=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,px=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ax=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ix=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Gx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,jx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,iv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,hv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,dv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_v=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Sv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ev=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Tv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Av=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Cv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Dv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Uv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Fv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:rg,alphahash_pars_fragment:og,alphamap_fragment:ag,alphamap_pars_fragment:cg,alphatest_fragment:lg,alphatest_pars_fragment:ug,aomap_fragment:hg,aomap_pars_fragment:fg,batching_pars_vertex:dg,batching_vertex:pg,begin_vertex:mg,beginnormal_vertex:gg,bsdfs:xg,iridescence_fragment:vg,bumpmap_pars_fragment:_g,clipping_planes_fragment:yg,clipping_planes_pars_fragment:Mg,clipping_planes_pars_vertex:bg,clipping_planes_vertex:Sg,color_fragment:Eg,color_pars_fragment:wg,color_pars_vertex:Tg,color_vertex:Ag,common:Rg,cube_uv_reflection_fragment:Cg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Pg,displacementmap_vertex:Lg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ug,colorspace_fragment:Ng,colorspace_pars_fragment:Fg,envmap_fragment:zg,envmap_common_pars_fragment:Og,envmap_pars_fragment:Bg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:Kg,envmap_vertex:kg,fog_vertex:Vg,fog_pars_vertex:Gg,fog_fragment:Wg,fog_pars_fragment:Xg,gradientmap_pars_fragment:qg,lightmap_pars_fragment:Yg,lights_lambert_fragment:$g,lights_lambert_pars_fragment:Zg,lights_pars_begin:Jg,lights_toon_fragment:jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:ex,lights_phong_pars_fragment:tx,lights_physical_fragment:nx,lights_physical_pars_fragment:ix,lights_fragment_begin:sx,lights_fragment_maps:rx,lights_fragment_end:ox,logdepthbuf_fragment:ax,logdepthbuf_pars_fragment:cx,logdepthbuf_pars_vertex:lx,logdepthbuf_vertex:ux,map_fragment:hx,map_pars_fragment:fx,map_particle_fragment:dx,map_particle_pars_fragment:px,metalnessmap_fragment:mx,metalnessmap_pars_fragment:gx,morphinstance_vertex:xx,morphcolor_vertex:vx,morphnormal_vertex:_x,morphtarget_pars_vertex:yx,morphtarget_vertex:Mx,normal_fragment_begin:bx,normal_fragment_maps:Sx,normal_pars_fragment:Ex,normal_pars_vertex:wx,normal_vertex:Tx,normalmap_pars_fragment:Ax,clearcoat_normal_fragment_begin:Rx,clearcoat_normal_fragment_maps:Cx,clearcoat_pars_fragment:Ix,iridescence_pars_fragment:Px,opaque_fragment:Lx,packing:Dx,premultiplied_alpha_fragment:Ux,project_vertex:Nx,dithering_fragment:Fx,dithering_pars_fragment:zx,roughnessmap_fragment:Ox,roughnessmap_pars_fragment:Bx,shadowmap_pars_fragment:Hx,shadowmap_pars_vertex:kx,shadowmap_vertex:Vx,shadowmask_pars_fragment:Gx,skinbase_vertex:Wx,skinning_pars_vertex:Xx,skinning_vertex:qx,skinnormal_vertex:Yx,specularmap_fragment:$x,specularmap_pars_fragment:Zx,tonemapping_fragment:Jx,tonemapping_pars_fragment:Kx,transmission_fragment:jx,transmission_pars_fragment:Qx,uv_pars_fragment:ev,uv_pars_vertex:tv,uv_vertex:nv,worldpos_vertex:iv,background_vert:sv,background_frag:rv,backgroundCube_vert:ov,backgroundCube_frag:av,cube_vert:cv,cube_frag:lv,depth_vert:uv,depth_frag:hv,distanceRGBA_vert:fv,distanceRGBA_frag:dv,equirect_vert:pv,equirect_frag:mv,linedashed_vert:gv,linedashed_frag:xv,meshbasic_vert:vv,meshbasic_frag:_v,meshlambert_vert:yv,meshlambert_frag:Mv,meshmatcap_vert:bv,meshmatcap_frag:Sv,meshnormal_vert:Ev,meshnormal_frag:wv,meshphong_vert:Tv,meshphong_frag:Av,meshphysical_vert:Rv,meshphysical_frag:Cv,meshtoon_vert:Iv,meshtoon_frag:Pv,points_vert:Lv,points_frag:Dv,shadow_vert:Uv,shadow_frag:Nv,sprite_vert:Fv,sprite_frag:zv},Ie={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},di={basic:{uniforms:xn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:xn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:xn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:xn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:xn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:xn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:xn([Ie.points,Ie.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:xn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:xn([Ie.common,Ie.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:xn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:xn([Ie.sprite,Ie.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:xn([Ie.common,Ie.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:xn([Ie.lights,Ie.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};di.physical={uniforms:xn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};pa={r:0,b:0,g:0},ys=new Xt,Ov=new Ye;as=class extends za{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ir=4,Hf=[.125,.215,.35,.446,.526,.582],ws=20,yl=new as,kf=new qe,Ml=null,bl=0,Sl=0,El=!1,bs=(1+Math.sqrt(5))/2,tr=1/bs,Vf=[new D(-bs,tr,0),new D(bs,tr,0),new D(-tr,0,bs),new D(tr,0,bs),new D(0,bs,-tr),new D(0,bs,tr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ml,bl,Sl),this._renderer.xr.enabled=El,e.scissorTest=!1,ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ur||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:On,format:Un,colorSpace:br,depthBuffer:!1},s=Gf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xv(r)),this._blurMaterial=qv(r,e,t)}return s}_compileMaterial(e){let t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,yl)}_sceneToCubeUV(e,t,n,s){let a=new an(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,l=h.autoClear,f=h.toneMapping;h.getClearColor(kf),h.toneMapping=ns,h.autoClear=!1;let d=new ri({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),m=new ot(new xt,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(kf),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(u[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,u[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,u[p]));let _=this._cubeSize;ma(s,y*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=l,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ur||e.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ma(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,yl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vf[(s-r-1)%Vf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,l=new ot(this._lodPlanes[s],u),f=u.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ws-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ws;g>ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ws}`);let p=[],y=0;for(let b=0;b<ws;++b){let R=b/x,S=Math.exp(-R*R/2);p.push(S),b===0?y+=S:b<g&&(y+=2*S)}for(let b=0;b<p.length;b++)p[b]=p[b]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let v=this._sizeLods[s],C=3*v*(s>_-ir?s-_+ir:0),w=4*(this._cubeSize-v);ma(t,C,w,3*v,2*v),c.setRenderTarget(t),c.render(l,yl)}};xr=class extends cn{constructor(e,t,n,s,r,o,a,c,u,h=or){if(h!==or&&h!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===or&&(n=Di),n===void 0&&h===dr&&(n=fr),super(null,s,r,o,a,c,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Nn,this.minFilter=c!==void 0?c:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kd=new cn,qf=new xr(1,1),Vd=new pr,Gd=new _u,Wd=new Oa,Yf=[],$f=[],Zf=new Float32Array(16),Jf=new Float32Array(9),Kf=new Float32Array(4);bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=__(t.type)}},Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B_(t.type)}},Eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},wl=/(\w+)(\])?(\[|\.)?/g;cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);H_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};k_=37297,V_=0;ed=new nt;ga=new D;K_=/^[ \t]*#include +<([\w\d./]+)>/gm;j_=new Map;e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;c1=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Au(e),t.set(e,n)),n}},Au=class{constructor(e){this.id=c1++,this.code=e,this.usedTimes=0}};m1=0;so=class extends mi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=S0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ru=class extends mi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},_1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;b1={[Dl]:Ul,[Nl]:Ol,[Fl]:Bl,[lr]:zl,[Ul]:Dl,[Ol]:Nl,[Bl]:Fl,[zl]:lr};Cu=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Xn=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},A1={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(u,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=u.joints["index-finger-tip"],l=u.joints["thumb-tip"],f=h.position.distanceTo(l.position),d=.02,m=.005;u.inputState.pinching&&f>d+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=d-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(A1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},R1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new cn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qt({vertexShader:R1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends os{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,u=null,h=null,l=null,f=null,d=null,m=null,x=new Iu,g=t.getContextAttributes(),p=null,y=null,_=[],v=[],C=new Me,w=null,b=new an;b.viewport=new ht;let R=new an;R.viewport=new ht;let S=[b,R],M=new Cu,T=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let oe=_[X];return oe===void 0&&(oe=new Jr,_[X]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(X){let oe=_[X];return oe===void 0&&(oe=new Jr,_[X]=oe),oe.getGripSpace()},this.getHand=function(X){let oe=_[X];return oe===void 0&&(oe=new Jr,_[X]=oe),oe.getHandSpace()};function N(X){let oe=v.indexOf(X.inputSource);if(oe===-1)return;let ce=_[oe];ce!==void 0&&(ce.update(X.inputSource,X.frame,u||o),ce.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",B);for(let X=0;X<_.length;X++){let oe=v[X];oe!==null&&(v[X]=null,_[X].disconnect(oe))}T=null,L=null,x.reset(),e.setRenderTarget(p),d=null,f=null,l=null,s=null,y=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return l},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new vn(d.framebufferWidth,d.framebufferHeight,{format:Un,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let oe=null,ce=null,J=null;g.depth&&(J=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?dr:or,ce=g.stencil?fr:Di);let _e={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};l=new XRWebGLBinding(s,t),f=l.createProjectionLayer(_e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new vn(f.textureWidth,f.textureHeight,{format:Un,type:ni,depthTexture:new xr(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(X){for(let oe=0;oe<X.removed.length;oe++){let ce=X.removed[oe],J=v.indexOf(ce);J>=0&&(v[J]=null,_[J].disconnect(ce))}for(let oe=0;oe<X.added.length;oe++){let ce=X.added[oe],J=v.indexOf(ce);if(J===-1){for(let we=0;we<_.length;we++)if(we>=v.length){v.push(ce),J=we;break}else if(v[we]===null){v[we]=ce,J=we;break}if(J===-1)break}let _e=_[J];_e&&_e.connect(ce)}}let z=new D,q=new D;function k(X,oe,ce){z.setFromMatrixPosition(oe.matrixWorld),q.setFromMatrixPosition(ce.matrixWorld);let J=z.distanceTo(q),_e=oe.projectionMatrix.elements,we=ce.projectionMatrix.elements,te=_e[14]/(_e[10]-1),me=_e[14]/(_e[10]+1),Y=(_e[9]+1)/_e[5],K=(_e[9]-1)/_e[5],I=(_e[8]-1)/_e[0],fe=(we[8]+1)/we[0],Z=te*I,Q=te*fe,le=J/(-I+fe),Re=le*-I;if(oe.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Re),X.translateZ(le),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),_e[10]===-1)X.projectionMatrix.copy(oe.projectionMatrix),X.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Se=te+le,P=me+le,E=Z-Re,W=Q+(J-Re),ne=Y*me/P*Se,he=K*me/P*Se;X.projectionMatrix.makePerspective(E,W,ne,he,Se,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function re(X,oe){oe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(oe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let oe=X.near,ce=X.far;x.texture!==null&&(x.depthNear>0&&(oe=x.depthNear),x.depthFar>0&&(ce=x.depthFar)),M.near=R.near=b.near=oe,M.far=R.far=b.far=ce,(T!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,L=M.far),b.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,M.layers.mask=b.layers.mask|R.layers.mask;let J=X.parent,_e=M.cameras;re(M,J);for(let we=0;we<_e.length;we++)re(_e[we],J);_e.length===2?k(M,b,R):M.projectionMatrix.copy(b.projectionMatrix),pe(X,M,J)};function pe(X,oe,ce){ce===null?X.matrix.copy(oe.matrixWorld):(X.matrix.copy(ce.matrixWorld),X.matrix.invert(),X.matrix.multiply(oe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(oe.projectionMatrix),X.projectionMatrixInverse.copy(oe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=gu*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let de=null;function be(X,oe){if(h=oe.getViewerPose(u||o),m=oe,h!==null){let ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let J=!1;ce.length!==M.cameras.length&&(M.cameras.length=0,J=!0);for(let we=0;we<ce.length;we++){let te=ce[we],me=null;if(d!==null)me=d.getViewport(te);else{let K=l.getViewSubImage(f,te);me=K.viewport,we===0&&(e.setRenderTargetTextures(y,K.colorTexture,f.ignoreDepthValues?void 0:K.depthStencilTexture),e.setRenderTarget(y))}let Y=S[we];Y===void 0&&(Y=new an,Y.layers.enable(we),Y.viewport=new ht,S[we]=Y),Y.matrix.fromArray(te.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(te.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(me.x,me.y,me.width,me.height),we===0&&(M.matrix.copy(Y.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),J===!0&&M.cameras.push(Y)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let we=l.getDepthInformation(ce[0]);we&&we.isValid&&we.texture&&x.init(e,we,s.renderState)}}for(let ce=0;ce<_.length;ce++){let J=v[ce],_e=_[ce];J!==null&&_e!==void 0&&_e.update(J,oe,u||o)}de&&de(X,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}let Pe=new Hd;Pe.setAnimationLoop(be),this.setAnimationLoop=function(X){de=X},this.dispose=function(){}}},Ms=new Xt,I1=new Ye;Ba=class{constructor(e={}){let{canvas:t=D0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this.toneMapping=ns,this.toneMappingExposure=1;let v=this,C=!1,w=0,b=0,R=null,S=-1,M=null,T=new ht,L=new ht,N=null,O=new qe(0),B=0,z=t.width,q=t.height,k=1,re=null,pe=null,de=new ht(0,0,z,q),be=new ht(0,0,z,q),Pe=!1,X=new io,oe=!1,ce=!1,J=new Ye,_e=new Ye,we=new D,te=new ht,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y=!1;function K(){return R===null?k:1}let I=n;function fe(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),I===null){let V="webgl2";if(I=fe(V,A),I===null)throw fe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Z,Q,le,Re,Se,P,E,W,ne,he,H,ie,ue,ye,We,ve,Te,Ue,Fe,Le,Qe,$e,yt,U;function xe(){Z=new $v(I),Z.init(),$e=new T1(I,Z),Q=new Vv(I,Z,e,$e),le=new S1(I,Z),Q.reverseDepthBuffer&&f&&le.buffers.depth.setReversed(!0),Re=new Kv(I),Se=new u1,P=new w1(I,Z,le,Se,Q,$e,Re),E=new Wv(v),W=new Yv(v),ne=new sg(I),yt=new Hv(I,ne),he=new Zv(I,ne,Re,yt),H=new Qv(I,he,ne,Re),Fe=new jv(I,Q,P),ve=new Gv(Se),ie=new l1(v,E,W,Z,Q,yt,ve),ue=new P1(v,Se),ye=new f1,We=new v1(Z),Ue=new Bv(v,E,W,le,H,d,c),Te=new M1(v,H,Q),U=new L1(I,Re,Q,le),Le=new kv(I,Z,Re),Qe=new Jv(I,Z,Re),Re.programs=ie.programs,v.capabilities=Q,v.extensions=Z,v.properties=Se,v.renderLists=ye,v.shadowMap=Te,v.state=le,v.info=Re}xe();let $=new Pu(v,I);this.xr=$,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=Z.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Z.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(A){A!==void 0&&(k=A,this.setSize(z,q,!1))},this.getSize=function(A){return A.set(z,q)},this.setSize=function(A,V,j=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,q=V,t.width=Math.floor(A*k),t.height=Math.floor(V*k),j===!0&&(t.style.width=A+"px",t.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(z*k,q*k).floor()},this.setDrawingBufferSize=function(A,V,j){z=A,q=V,k=j,t.width=Math.floor(A*j),t.height=Math.floor(V*j),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(T)},this.getViewport=function(A){return A.copy(de)},this.setViewport=function(A,V,j,ee){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,V,j,ee),le.viewport(T.copy(de).multiplyScalar(k).round())},this.getScissor=function(A){return A.copy(be)},this.setScissor=function(A,V,j,ee){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,V,j,ee),le.scissor(L.copy(be).multiplyScalar(k).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(A){le.setScissorTest(Pe=A)},this.setOpaqueSort=function(A){re=A},this.setTransparentSort=function(A){pe=A},this.getClearColor=function(A){return A.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(A=!0,V=!0,j=!0){let ee=0;if(A){let G=!1;if(R!==null){let Ae=R.texture.format;G=Ae===ah||Ae===oh||Ae===rh}if(G){let Ae=R.texture.type,De=Ae===ni||Ae===Di||Ae===eo||Ae===fr||Ae===ih||Ae===sh,Oe=Ue.getClearColor(),Be=Ue.getClearAlpha(),Ke=Oe.r,tt=Oe.g,He=Oe.b;De?(m[0]=Ke,m[1]=tt,m[2]=He,m[3]=Be,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=Ke,x[1]=tt,x[2]=He,x[3]=Be,I.clearBufferiv(I.COLOR,0,x))}else ee|=I.COLOR_BUFFER_BIT}V&&(ee|=I.DEPTH_BUFFER_BIT),j&&(ee|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),ye.dispose(),We.dispose(),Se.dispose(),E.dispose(),W.dispose(),H.dispose(),yt.dispose(),U.dispose(),ie.dispose(),$.dispose(),$.removeEventListener("sessionstart",nf),$.removeEventListener("sessionend",sf),ms.stop()};function ge(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let A=Re.autoReset,V=Te.enabled,j=Te.autoUpdate,ee=Te.needsUpdate,G=Te.type;xe(),Re.autoReset=A,Te.enabled=V,Te.autoUpdate=j,Te.needsUpdate=ee,Te.type=G}function Ce(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function et(A){let V=A.target;V.removeEventListener("dispose",et),Dt(V)}function Dt(A){hn(A),Se.remove(A)}function hn(A){let V=Se.get(A).programs;V!==void 0&&(V.forEach(function(j){ie.releaseProgram(j)}),A.isShaderMaterial&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,j,ee,G,Ae){V===null&&(V=me);let De=G.isMesh&&G.matrixWorld.determinant()<0,Oe=Wm(A,V,j,ee,G);le.setMaterial(ee,De);let Be=j.index,Ke=1;if(ee.wireframe===!0){if(Be=he.getWireframeAttribute(j),Be===void 0)return;Ke=2}let tt=j.drawRange,He=j.attributes.position,ut=tt.start*Ke,St=(tt.start+tt.count)*Ke;Ae!==null&&(ut=Math.max(ut,Ae.start*Ke),St=Math.min(St,(Ae.start+Ae.count)*Ke)),Be!==null?(ut=Math.max(ut,0),St=Math.min(St,Be.count)):He!=null&&(ut=Math.max(ut,0),St=Math.min(St,He.count));let Et=St-ut;if(Et<0||Et===1/0)return;yt.setup(G,ee,Oe,j,Be);let Tn,pt=Le;if(Be!==null&&(Tn=ne.get(Be),pt=Qe,pt.setIndex(Tn)),G.isMesh)ee.wireframe===!0?(le.setLineWidth(ee.wireframeLinewidth*K()),pt.setMode(I.LINES)):pt.setMode(I.TRIANGLES);else if(G.isLine){let ke=ee.linewidth;ke===void 0&&(ke=1),le.setLineWidth(ke*K()),G.isLineSegments?pt.setMode(I.LINES):G.isLineLoop?pt.setMode(I.LINE_LOOP):pt.setMode(I.LINE_STRIP)}else G.isPoints?pt.setMode(I.POINTS):G.isSprite&&pt.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)pt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))pt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ke=G._multiDrawStarts,bi=G._multiDrawCounts,mt=G._multiDrawCount,Kn=Be?ne.get(Be).bytesPerElement:1,ks=Se.get(ee).currentProgram.getUniforms();for(let In=0;In<mt;In++)ks.setValue(I,"_gl_DrawID",In),pt.render(ke[In]/Kn,bi[In])}else if(G.isInstancedMesh)pt.renderInstances(ut,Et,G.count);else if(j.isInstancedBufferGeometry){let ke=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,bi=Math.min(j.instanceCount,ke);pt.renderInstances(ut,Et,bi)}else pt.render(ut,Et)};function gt(A,V,j){A.transparent===!0&&A.side===nn&&A.forceSinglePass===!1?(A.side=pn,A.needsUpdate=!0,Zo(A,V,j),A.side=ss,A.needsUpdate=!0,Zo(A,V,j),A.side=nn):Zo(A,V,j)}this.compile=function(A,V,j=null){j===null&&(j=A),p=We.get(j),p.init(V),_.push(p),j.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),A!==j&&A.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let ee=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Ae=G.material;if(Ae)if(Array.isArray(Ae))for(let De=0;De<Ae.length;De++){let Oe=Ae[De];gt(Oe,j,G),ee.add(Oe)}else gt(Ae,j,G),ee.add(Ae)}),_.pop(),p=null,ee},this.compileAsync=function(A,V,j=null){let ee=this.compile(A,V,j);return new Promise(G=>{function Ae(){if(ee.forEach(function(De){Se.get(De).currentProgram.isReady()&&ee.delete(De)}),ee.size===0){G(A);return}setTimeout(Ae,10)}Z.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Jn=null;function Mi(A){Jn&&Jn(A)}function nf(){ms.stop()}function sf(){ms.start()}let ms=new Hd;ms.setAnimationLoop(Mi),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(A){Jn=A,$.setAnimationLoop(A),A===null?ms.stop():ms.start()},$.addEventListener("sessionstart",nf),$.addEventListener("sessionend",sf),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(V),V=$.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,V,R),p=We.get(A,_.length),p.init(V),_.push(p),_e.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),X.setFromProjectionMatrix(_e),ce=this.localClippingEnabled,oe=ve.init(this.clippingPlanes,ce),g=ye.get(A,y.length),g.init(),y.push(g),$.enabled===!0&&$.isPresenting===!0){let Ae=v.xr.getDepthSensingMesh();Ae!==null&&Zc(Ae,V,-1/0,v.sortObjects)}Zc(A,V,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(re,pe),Y=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Y&&Ue.addToRenderList(g,A),this.info.render.frame++,oe===!0&&ve.beginShadows();let j=p.state.shadowsArray;Te.render(j,A,V),oe===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=g.opaque,G=g.transmissive;if(p.setupLights(),V.isArrayCamera){let Ae=V.cameras;if(G.length>0)for(let De=0,Oe=Ae.length;De<Oe;De++){let Be=Ae[De];of(ee,G,A,Be)}Y&&Ue.render(A);for(let De=0,Oe=Ae.length;De<Oe;De++){let Be=Ae[De];rf(g,A,Be,Be.viewport)}}else G.length>0&&of(ee,G,A,V),Y&&Ue.render(A),rf(g,A,V);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,V),yt.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],oe===!0&&ve.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Zc(A,V,j,ee){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||X.intersectsSprite(A)){ee&&te.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_e);let De=H.update(A),Oe=A.material;Oe.visible&&g.push(A,De,Oe,j,te.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||X.intersectsObject(A))){let De=H.update(A),Oe=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),te.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),te.copy(De.boundingSphere.center)),te.applyMatrix4(A.matrixWorld).applyMatrix4(_e)),Array.isArray(Oe)){let Be=De.groups;for(let Ke=0,tt=Be.length;Ke<tt;Ke++){let He=Be[Ke],ut=Oe[He.materialIndex];ut&&ut.visible&&g.push(A,De,ut,j,te.z,He)}}else Oe.visible&&g.push(A,De,Oe,j,te.z,null)}}let Ae=A.children;for(let De=0,Oe=Ae.length;De<Oe;De++)Zc(Ae[De],V,j,ee)}function rf(A,V,j,ee){let G=A.opaque,Ae=A.transmissive,De=A.transparent;p.setupLightsView(j),oe===!0&&ve.setGlobalState(v.clippingPlanes,j),ee&&le.viewport(T.copy(ee)),G.length>0&&$o(G,V,j),Ae.length>0&&$o(Ae,V,j),De.length>0&&$o(De,V,j),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function of(A,V,j,ee){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new vn(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?On:ni,minFilter:Rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let Ae=p.state.transmissionRenderTarget[ee.id],De=ee.viewport||T;Ae.setSize(De.z,De.w);let Oe=v.getRenderTarget();v.setRenderTarget(Ae),v.getClearColor(O),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Y&&Ue.render(j);let Be=v.toneMapping;v.toneMapping=ns;let Ke=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),oe===!0&&ve.setGlobalState(v.clippingPlanes,ee),$o(A,j,ee),P.updateMultisampleRenderTarget(Ae),P.updateRenderTargetMipmap(Ae),Z.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let He=0,ut=V.length;He<ut;He++){let St=V[He],Et=St.object,Tn=St.geometry,pt=St.material,ke=St.group;if(pt.side===nn&&Et.layers.test(ee.layers)){let bi=pt.side;pt.side=pn,pt.needsUpdate=!0,af(Et,j,ee,Tn,pt,ke),pt.side=bi,pt.needsUpdate=!0,tt=!0}}tt===!0&&(P.updateMultisampleRenderTarget(Ae),P.updateRenderTargetMipmap(Ae))}v.setRenderTarget(Oe),v.setClearColor(O,B),Ke!==void 0&&(ee.viewport=Ke),v.toneMapping=Be}function $o(A,V,j){let ee=V.isScene===!0?V.overrideMaterial:null;for(let G=0,Ae=A.length;G<Ae;G++){let De=A[G],Oe=De.object,Be=De.geometry,Ke=ee===null?De.material:ee,tt=De.group;Oe.layers.test(j.layers)&&af(Oe,V,j,Be,Ke,tt)}}function af(A,V,j,ee,G,Ae){A.onBeforeRender(v,V,j,ee,G,Ae),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(v,V,j,ee,A,Ae),G.transparent===!0&&G.side===nn&&G.forceSinglePass===!1?(G.side=pn,G.needsUpdate=!0,v.renderBufferDirect(j,V,ee,G,A,Ae),G.side=ss,G.needsUpdate=!0,v.renderBufferDirect(j,V,ee,G,A,Ae),G.side=nn):v.renderBufferDirect(j,V,ee,G,A,Ae),A.onAfterRender(v,V,j,ee,G,Ae)}function Zo(A,V,j){V.isScene!==!0&&(V=me);let ee=Se.get(A),G=p.state.lights,Ae=p.state.shadowsArray,De=G.state.version,Oe=ie.getParameters(A,G.state,Ae,V,j),Be=ie.getProgramCacheKey(Oe),Ke=ee.programs;ee.environment=A.isMeshStandardMaterial?V.environment:null,ee.fog=V.fog,ee.envMap=(A.isMeshStandardMaterial?W:E).get(A.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ke===void 0&&(A.addEventListener("dispose",et),Ke=new Map,ee.programs=Ke);let tt=Ke.get(Be);if(tt!==void 0){if(ee.currentProgram===tt&&ee.lightsStateVersion===De)return lf(A,Oe),tt}else Oe.uniforms=ie.getUniforms(A),A.onBeforeCompile(Oe,v),tt=ie.acquireProgram(Oe,Be),Ke.set(Be,tt),ee.uniforms=Oe.uniforms;let He=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=ve.uniform),lf(A,Oe),ee.needsLights=qm(A),ee.lightsStateVersion=De,ee.needsLights&&(He.ambientLightColor.value=G.state.ambient,He.lightProbe.value=G.state.probe,He.directionalLights.value=G.state.directional,He.directionalLightShadows.value=G.state.directionalShadow,He.spotLights.value=G.state.spot,He.spotLightShadows.value=G.state.spotShadow,He.rectAreaLights.value=G.state.rectArea,He.ltc_1.value=G.state.rectAreaLTC1,He.ltc_2.value=G.state.rectAreaLTC2,He.pointLights.value=G.state.point,He.pointLightShadows.value=G.state.pointShadow,He.hemisphereLights.value=G.state.hemi,He.directionalShadowMap.value=G.state.directionalShadowMap,He.directionalShadowMatrix.value=G.state.directionalShadowMatrix,He.spotShadowMap.value=G.state.spotShadowMap,He.spotLightMatrix.value=G.state.spotLightMatrix,He.spotLightMap.value=G.state.spotLightMap,He.pointShadowMap.value=G.state.pointShadowMap,He.pointShadowMatrix.value=G.state.pointShadowMatrix),ee.currentProgram=tt,ee.uniformsList=null,tt}function cf(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=cr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function lf(A,V){let j=Se.get(A);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function Wm(A,V,j,ee,G){V.isScene!==!0&&(V=me),P.resetTextureUnits();let Ae=V.fog,De=ee.isMeshStandardMaterial?V.environment:null,Oe=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:br,Be=(ee.isMeshStandardMaterial?W:E).get(ee.envMap||De),Ke=ee.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,tt=!!j.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),He=!!j.morphAttributes.position,ut=!!j.morphAttributes.normal,St=!!j.morphAttributes.color,Et=ns;ee.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Et=v.toneMapping);let Tn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,pt=Tn!==void 0?Tn.length:0,ke=Se.get(ee),bi=p.state.lights;if(oe===!0&&(ce===!0||A!==M)){let Gn=A===M&&ee.id===S;ve.setState(ee,A,Gn)}let mt=!1;ee.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==bi.state.version||ke.outputColorSpace!==Oe||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==Be||ee.fog===!0&&ke.fog!==Ae||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ve.numPlanes||ke.numIntersection!==ve.numIntersection)||ke.vertexAlphas!==Ke||ke.vertexTangents!==tt||ke.morphTargets!==He||ke.morphNormals!==ut||ke.morphColors!==St||ke.toneMapping!==Et||ke.morphTargetsCount!==pt)&&(mt=!0):(mt=!0,ke.__version=ee.version);let Kn=ke.currentProgram;mt===!0&&(Kn=Zo(ee,V,G));let ks=!1,In=!1,Or=!1,wt=Kn.getUniforms(),fi=ke.uniforms;if(le.useProgram(Kn.program)&&(ks=!0,In=!0,Or=!0),ee.id!==S&&(S=ee.id,In=!0),ks||M!==A){le.buffers.depth.getReversed()?(J.copy(A.projectionMatrix),N0(J),F0(J),wt.setValue(I,"projectionMatrix",J)):wt.setValue(I,"projectionMatrix",A.projectionMatrix),wt.setValue(I,"viewMatrix",A.matrixWorldInverse);let qi=wt.map.cameraPosition;qi!==void 0&&qi.setValue(I,we.setFromMatrixPosition(A.matrixWorld)),Q.logarithmicDepthBuffer&&wt.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&wt.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,In=!0,Or=!0)}if(G.isSkinnedMesh){wt.setOptional(I,G,"bindMatrix"),wt.setOptional(I,G,"bindMatrixInverse");let Gn=G.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),wt.setValue(I,"boneTexture",Gn.boneTexture,P))}G.isBatchedMesh&&(wt.setOptional(I,G,"batchingTexture"),wt.setValue(I,"batchingTexture",G._matricesTexture,P),wt.setOptional(I,G,"batchingIdTexture"),wt.setValue(I,"batchingIdTexture",G._indirectTexture,P),wt.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&wt.setValue(I,"batchingColorTexture",G._colorsTexture,P));let Br=j.morphAttributes;if((Br.position!==void 0||Br.normal!==void 0||Br.color!==void 0)&&Fe.update(G,j,Kn),(In||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,wt.setValue(I,"receiveShadow",G.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(fi.envMap.value=Be,fi.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&V.environment!==null&&(fi.envMapIntensity.value=V.environmentIntensity),In&&(wt.setValue(I,"toneMappingExposure",v.toneMappingExposure),ke.needsLights&&Xm(fi,Or),Ae&&ee.fog===!0&&ue.refreshFogUniforms(fi,Ae),ue.refreshMaterialUniforms(fi,ee,k,q,p.state.transmissionRenderTarget[A.id]),cr.upload(I,cf(ke),fi,P)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(cr.upload(I,cf(ke),fi,P),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&wt.setValue(I,"center",G.center),wt.setValue(I,"modelViewMatrix",G.modelViewMatrix),wt.setValue(I,"normalMatrix",G.normalMatrix),wt.setValue(I,"modelMatrix",G.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let Gn=ee.uniformsGroups;for(let qi=0,Yi=Gn.length;qi<Yi;qi++){let uf=Gn[qi];U.update(uf,Kn),U.bind(uf,Kn)}}return Kn}function Xm(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function qm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,V,j){Se.get(A.texture).__webglTexture=V,Se.get(A.depthTexture).__webglTexture=j;let ee=Se.get(A);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=j===void 0,ee.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,V){let j=Se.get(A);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,j=0){R=A,w=V,b=j;let ee=!0,G=null,Ae=!1,De=!1;if(A){let Be=Se.get(A);if(Be.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(I.FRAMEBUFFER,null),ee=!1;else if(Be.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Be.__hasExternalTextures)P.rebindTextures(A,Se.get(A.texture).__webglTexture,Se.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(Be.__boundDepthTexture!==He){if(He!==null&&Se.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}let Ke=A.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(De=!0);let tt=Se.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(tt[V])?G=tt[V][j]:G=tt[V],Ae=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?G=Se.get(A).__webglMultisampledFramebuffer:Array.isArray(tt)?G=tt[j]:G=tt,T.copy(A.viewport),L.copy(A.scissor),N=A.scissorTest}else T.copy(de).multiplyScalar(k).floor(),L.copy(be).multiplyScalar(k).floor(),N=Pe;if(le.bindFramebuffer(I.FRAMEBUFFER,G)&&ee&&le.drawBuffers(A,G),le.viewport(T),le.scissor(L),le.setScissorTest(N),Ae){let Be=Se.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,Be.__webglTexture,j)}else if(De){let Be=Se.get(A.texture),Ke=V||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Be.__webglTexture,j||0,Ke)}S=-1},this.readRenderTargetPixels=function(A,V,j,ee,G,Ae,De){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe){le.bindFramebuffer(I.FRAMEBUFFER,Oe);try{let Be=A.texture,Ke=Be.format,tt=Be.type;if(!Q.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-ee&&j>=0&&j<=A.height-G&&I.readPixels(V,j,ee,G,$e.convert(Ke),$e.convert(tt),Ae)}finally{let Be=R!==null?Se.get(R).__webglFramebuffer:null;le.bindFramebuffer(I.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,V,j,ee,G,Ae,De){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe){let Be=A.texture,Ke=Be.format,tt=Be.type;if(!Q.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=A.width-ee&&j>=0&&j<=A.height-G){le.bindFramebuffer(I.FRAMEBUFFER,Oe);let He=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,He),I.bufferData(I.PIXEL_PACK_BUFFER,Ae.byteLength,I.STREAM_READ),I.readPixels(V,j,ee,G,$e.convert(Ke),$e.convert(tt),0);let ut=R!==null?Se.get(R).__webglFramebuffer:null;le.bindFramebuffer(I.FRAMEBUFFER,ut);let St=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await U0(I,St,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,He),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ae),I.deleteBuffer(He),I.deleteSync(St),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,V=null,j=0){A.isTexture!==!0&&($r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,A=arguments[1]);let ee=Math.pow(2,-j),G=Math.floor(A.image.width*ee),Ae=Math.floor(A.image.height*ee),De=V!==null?V.x:0,Oe=V!==null?V.y:0;P.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,j,0,0,De,Oe,G,Ae),le.unbindTexture()},this.copyTextureToTexture=function(A,V,j=null,ee=null,G=0){A.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,A=arguments[1],V=arguments[2],G=arguments[3]||0,j=null);let Ae,De,Oe,Be,Ke,tt,He,ut,St,Et=A.isCompressedTexture?A.mipmaps[G]:A.image;j!==null?(Ae=j.max.x-j.min.x,De=j.max.y-j.min.y,Oe=j.isBox3?j.max.z-j.min.z:1,Be=j.min.x,Ke=j.min.y,tt=j.isBox3?j.min.z:0):(Ae=Et.width,De=Et.height,Oe=Et.depth||1,Be=0,Ke=0,tt=0),ee!==null?(He=ee.x,ut=ee.y,St=ee.z):(He=0,ut=0,St=0);let Tn=$e.convert(V.format),pt=$e.convert(V.type),ke;V.isData3DTexture?(P.setTexture3D(V,0),ke=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(P.setTexture2DArray(V,0),ke=I.TEXTURE_2D_ARRAY):(P.setTexture2D(V,0),ke=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);let bi=I.getParameter(I.UNPACK_ROW_LENGTH),mt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Kn=I.getParameter(I.UNPACK_SKIP_PIXELS),ks=I.getParameter(I.UNPACK_SKIP_ROWS),In=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Et.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Et.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Be),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,tt);let Or=A.isDataArrayTexture||A.isData3DTexture,wt=V.isDataArrayTexture||V.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let fi=Se.get(A),Br=Se.get(V),Gn=Se.get(fi.__renderTarget),qi=Se.get(Br.__renderTarget);le.bindFramebuffer(I.READ_FRAMEBUFFER,Gn.__webglFramebuffer),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,qi.__webglFramebuffer);for(let Yi=0;Yi<Oe;Yi++)Or&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Se.get(A).__webglTexture,G,tt+Yi),A.isDepthTexture?(wt&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Se.get(V).__webglTexture,G,St+Yi),I.blitFramebuffer(Be,Ke,Ae,De,He,ut,Ae,De,I.DEPTH_BUFFER_BIT,I.NEAREST)):wt?I.copyTexSubImage3D(ke,G,He,ut,St+Yi,Be,Ke,Ae,De):I.copyTexSubImage2D(ke,G,He,ut,St+Yi,Be,Ke,Ae,De);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else wt?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(ke,G,He,ut,St,Ae,De,Oe,Tn,pt,Et.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(ke,G,He,ut,St,Ae,De,Oe,Tn,Et.data):I.texSubImage3D(ke,G,He,ut,St,Ae,De,Oe,Tn,pt,Et):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,G,He,ut,Ae,De,Tn,pt,Et.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,G,He,ut,Et.width,Et.height,Tn,Et.data):I.texSubImage2D(I.TEXTURE_2D,G,He,ut,Ae,De,Tn,pt,Et);I.pixelStorei(I.UNPACK_ROW_LENGTH,bi),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Kn),I.pixelStorei(I.UNPACK_SKIP_ROWS,ks),I.pixelStorei(I.UNPACK_SKIP_IMAGES,In),G===0&&V.generateMipmaps&&I.generateMipmap(ke),le.unbindTexture()},this.copyTextureToTexture3D=function(A,V,j=null,ee=null,G=0){return A.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,ee=arguments[1]||null,A=arguments[2],V=arguments[3],G=arguments[4]||0),$r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,V,j,ee,G)},this.initRenderTarget=function(A){Se.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),le.unbindTexture()},this.resetState=function(){w=0,b=0,R=null,le.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}},Ha=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},cs=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xt,this.environmentIntensity=1,this.environmentRotation=new Xt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=class extends cn{constructor(e=null,t=1,n=1,s,r,o,a,c,u=Nn,h=Nn,l,f){super(null,o,a,c,u,h,s,r,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},oi=class extends ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nr=new Ye,ud=new Ye,xa=[],hd=new ii,D1=new Ye,Xr=new ot,qr=new si,ai=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,D1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),hd.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),qr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),e.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),ud.multiplyMatrices(n,nr),Xr.matrixWorld=ud,Xr.raycast(e,xa);for(let o=0,a=xa.length;o<a;o++){let c=xa[o];c.instanceId=r,c.object=this,t.push(c)}xa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fn(new Float32Array(s*this.count),s,this.count,Ls,pi));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},ro=class extends mi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ka=new D,Va=new D,fd=new Ye,Yr=new no,va=new si,Tl=new D,dd=new D,Lu=class extends ln{constructor(e=new ct,t=new ro){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ka.fromBufferAttribute(t,s-1),Va.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ka.distanceTo(Va);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;fd.copy(s).invert(),Yr.copy(e.ray).applyMatrix4(fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=u){let p=h.getX(x),y=h.getX(x+1),_=_a(this,e,Yr,c,p,y);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=_a(this,e,Yr,c,x,g);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=u){let p=_a(this,e,Yr,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=_a(this,e,Yr,c,m-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};pd=new D,md=new D,vr=class extends Lu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)pd.fromBufferAttribute(t,s),md.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pd.distanceTo(md);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Du=class extends mi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gd=new Ye,Uu=new no,ya=new si,Ma=new D,oo=class extends ln{constructor(e=new ct,t=new Du){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;gd.copy(s).invert(),Uu.copy(e.ray).applyMatrix4(gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=n.index,l=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=u.getX(m);Ma.fromBufferAttribute(l,g),xd(Ma,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Ma.fromBufferAttribute(l,m),xd(Ma,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Ui=class extends cn{constructor(e,t,n,s,r,o,a,c,u){super(e,t,n,s,r,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,u;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Me:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,s=[],r=[],o=[],a=new D,c=new Ye;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),l=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),l<=u&&(u=l,n.set(0,1,0)),f<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(tn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(tn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ao=class extends qn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=c-this.aX,d=u-this.aY;c=f*h-d*l+this.aX,u=f*l+d*h+this.aY}return n.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Nu=class extends ao{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};ba=new D,Al=new hh,Rl=new hh,Cl=new hh,co=class extends qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let u,h;this.closed||a>0?u=s[(a-1)%r]:(ba.subVectors(s[0],s[1]).add(s[0]),u=ba);let l=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ba.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ba),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(u.distanceToSquared(l),d),x=Math.pow(l.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Al.initNonuniformCatmullRom(u.x,l.x,f.x,h.x,m,x,g),Rl.initNonuniformCatmullRom(u.y,l.y,f.y,h.y,m,x,g),Cl.initNonuniformCatmullRom(u.z,l.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(u.x,l.x,f.x,h.x,this.tension),Rl.initCatmullRom(u.y,l.y,f.y,h.y,this.tension),Cl.initCatmullRom(u.z,l.z,f.z,h.z,this.tension));return n.set(Al.calc(c),Rl.calc(c),Cl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ga=class extends qn{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,s.x,r.x,o.x,a.x),jr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fu=class extends qn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,s.x,r.x,o.x,a.x),jr(e,s.y,r.y,o.y,a.y),jr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends qn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zu=class extends qn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends qn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(e,s.x,r.x,o.x),Kr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends qn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(e,s.x,r.x,o.x),Kr(e,s.y,r.y,o.y),Kr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],u=s[o],h=s[o>s.length-2?s.length-1:o+1],l=s[o>s.length-3?s.length-1:o+2];return n.set(vd(a,c.x,u.x,h.x,l.x),vd(a,c.y,u.y,h.y,l.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},$a=Object.freeze({__proto__:null,ArcCurve:Nu,CatmullRomCurve3:co,CubicBezierCurve:Ga,CubicBezierCurve3:Fu,EllipseCurve:ao,LineCurve:Wa,LineCurve3:zu,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:qa,SplineCurve:Ya}),Ou=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $a[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),u=c===0?0:1-o/c;return a.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let u=0;u<c.length;u++){let h=c[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new $a[s.type]().fromJSON(s))}return this}},Ts=class extends Ou{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wa(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Xa(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ga(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ya(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let u=new ao(e,t,n,s,r,o,a,c);if(this.curves.length>0){let l=u.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},lo=class i extends ct{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=tn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],u=[],h=1/t,l=new D,f=new Me,d=new D,m=new D,x=new D,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=t;y++){let _=n+y*h*s,v=Math.sin(_),C=Math.cos(_);for(let w=0;w<=e.length-1;w++){l.x=e[w].x*v,l.y=e[w].y,l.z=e[w].x*C,o.push(l.x,l.y,l.z),f.x=y/t,f.y=w/(e.length-1),a.push(f.x,f.y);let b=c[3*w+0]*v,R=c[3*w+1],S=c[3*w+0]*C;u.push(b,R,S)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let v=_+y*e.length,C=v,w=v+e.length,b=v+e.length+1,R=v+1;r.push(C,w,R),r.push(b,R,w)}this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("uv",new Ge(a,2)),this.setAttribute("normal",new Ge(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Yn=class i extends lo{constructor(e=1,t=1,n=4,s=8){let r=new Ts;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},kt=class i extends ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],l=[],f=[],d=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(f,3)),this.setAttribute("uv",new Ge(d,2));function y(){let v=new D,C=new D,w=0,b=(t-e)/n;for(let R=0;R<=r;R++){let S=[],M=R/r,T=M*(t-e)+e;for(let L=0;L<=s;L++){let N=L/s,O=N*c+a,B=Math.sin(O),z=Math.cos(O);C.x=T*B,C.y=-M*n+g,C.z=T*z,l.push(C.x,C.y,C.z),v.set(B,b,z).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-M),S.push(m++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let M=x[S][R],T=x[S+1][R],L=x[S+1][R+1],N=x[S][R+1];(e>0||S!==0)&&(h.push(M,T,N),w+=3),(t>0||S!==r-1)&&(h.push(T,L,N),w+=3)}u.addGroup(p,w,0),p+=w}function _(v){let C=m,w=new Me,b=new D,R=0,S=v===!0?e:t,M=v===!0?1:-1;for(let L=1;L<=s;L++)l.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let T=m;for(let L=0;L<=s;L++){let O=L/s*c+a,B=Math.cos(O),z=Math.sin(O);b.x=S*z,b.y=g*M,b.z=S*B,l.push(b.x,b.y,b.z),f.push(0,M,0),w.x=B*.5+.5,w.y=z*.5*M+.5,d.push(w.x,w.y),m++}for(let L=0;L<s;L++){let N=C+L,O=T+L;v===!0?h.push(O,O+1,N):h.push(O+1,O,N),R+=3}u.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Za=class i extends kt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ja=class i extends ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),u(n),h(),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(r.slice(),3)),this.setAttribute("uv",new Ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new D,v=new D,C=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],v),d(t[w+2],C),c(_,v,C,y)}function c(y,_,v,C){let w=C+1,b=[];for(let R=0;R<=w;R++){b[R]=[];let S=y.clone().lerp(v,R/w),M=_.clone().lerp(v,R/w),T=w-R;for(let L=0;L<=T;L++)L===0&&R===w?b[R][L]=S:b[R][L]=S.clone().lerp(M,L/T)}for(let R=0;R<w;R++)for(let S=0;S<2*(w-R)-1;S++){let M=Math.floor(S/2);S%2===0?(f(b[R][M+1]),f(b[R+1][M]),f(b[R][M])):(f(b[R][M+1]),f(b[R+1][M+1]),f(b[R+1][M]))}}function u(y){let _=new D;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new D;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,C=p(y)/Math.PI+.5;o.push(v,1-C)}m(),l()}function l(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],C=o[y+4],w=Math.max(_,v,C),b=Math.min(_,v,C);w>.9&&b<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function m(){let y=new D,_=new D,v=new D,C=new D,w=new Me,b=new Me,R=new Me;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),w.set(o[M+0],o[M+1]),b.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),C.copy(y).add(_).add(v).divideScalar(3);let T=g(C);x(w,M+0,y,T),x(b,M+2,_,T),x(R,M+4,v,T)}}function x(y,_,v,C){C<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=C/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},As=class extends Ts{constructor(e){super(e),this.uuid=Sr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ts().fromJSON(s))}return this}},k1={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Xd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,u,h,l,f,d;if(n&&(r=q1(i,e,r,t)),i.length>80*t){a=u=i[0],c=h=i[1];for(let m=t;m<s;m+=t)l=i[m],f=i[m+1],l<a&&(a=l),f<c&&(c=f),l>u&&(u=l),f>h&&(h=f);d=Math.max(u-a,h-c),d=d!==0?32767/d:0}return uo(r,o,t,a,c,d,0),o}};is=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];yd(e),Md(n,e);let o=e.length;t.forEach(yd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Md(n,t[c]);let a=k1.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};_r=class i extends ct{constructor(e=new As([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let u=e[a];o(u)}this.setAttribute("position",new Ge(s,3)),this.setAttribute("uv",new Ge(r,2)),this.computeVertexNormals();function o(a){let c=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,l=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:sy,_,v=!1,C,w,b,R;p&&(_=p.getSpacedPoints(h),v=!0,f=!1,C=p.computeFrenetFrames(h,!1),w=new D,b=new D,R=new D),f||(g=0,d=0,m=0,x=0);let S=a.extractPoints(u),M=S.shape,T=S.holes;if(!is.isClockWise(M)){M=M.reverse();for(let Y=0,K=T.length;Y<K;Y++){let I=T[Y];is.isClockWise(I)&&(T[Y]=I.reverse())}}let N=is.triangulateShape(M,T),O=M;for(let Y=0,K=T.length;Y<K;Y++){let I=T[Y];M=M.concat(I)}function B(Y,K,I){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(K,I)}let z=M.length,q=N.length;function k(Y,K,I){let fe,Z,Q,le=Y.x-K.x,Re=Y.y-K.y,Se=I.x-Y.x,P=I.y-Y.y,E=le*le+Re*Re,W=le*P-Re*Se;if(Math.abs(W)>Number.EPSILON){let ne=Math.sqrt(E),he=Math.sqrt(Se*Se+P*P),H=K.x-Re/ne,ie=K.y+le/ne,ue=I.x-P/he,ye=I.y+Se/he,We=((ue-H)*P-(ye-ie)*Se)/(le*P-Re*Se);fe=H+le*We-Y.x,Z=ie+Re*We-Y.y;let ve=fe*fe+Z*Z;if(ve<=2)return new Me(fe,Z);Q=Math.sqrt(ve/2)}else{let ne=!1;le>Number.EPSILON?Se>Number.EPSILON&&(ne=!0):le<-Number.EPSILON?Se<-Number.EPSILON&&(ne=!0):Math.sign(Re)===Math.sign(P)&&(ne=!0),ne?(fe=-Re,Z=le,Q=Math.sqrt(E)):(fe=le,Z=Re,Q=Math.sqrt(E/2))}return new Me(fe/Q,Z/Q)}let re=[];for(let Y=0,K=O.length,I=K-1,fe=Y+1;Y<K;Y++,I++,fe++)I===K&&(I=0),fe===K&&(fe=0),re[Y]=k(O[Y],O[I],O[fe]);let pe=[],de,be=re.concat();for(let Y=0,K=T.length;Y<K;Y++){let I=T[Y];de=[];for(let fe=0,Z=I.length,Q=Z-1,le=fe+1;fe<Z;fe++,Q++,le++)Q===Z&&(Q=0),le===Z&&(le=0),de[fe]=k(I[fe],I[Q],I[le]);pe.push(de),be=be.concat(de)}for(let Y=0;Y<g;Y++){let K=Y/g,I=d*Math.cos(K*Math.PI/2),fe=m*Math.sin(K*Math.PI/2)+x;for(let Z=0,Q=O.length;Z<Q;Z++){let le=B(O[Z],re[Z],fe);J(le.x,le.y,-I)}for(let Z=0,Q=T.length;Z<Q;Z++){let le=T[Z];de=pe[Z];for(let Re=0,Se=le.length;Re<Se;Re++){let P=B(le[Re],de[Re],fe);J(P.x,P.y,-I)}}}let Pe=m+x;for(let Y=0;Y<z;Y++){let K=f?B(M[Y],be[Y],Pe):M[Y];v?(b.copy(C.normals[0]).multiplyScalar(K.x),w.copy(C.binormals[0]).multiplyScalar(K.y),R.copy(_[0]).add(b).add(w),J(R.x,R.y,R.z)):J(K.x,K.y,0)}for(let Y=1;Y<=h;Y++)for(let K=0;K<z;K++){let I=f?B(M[K],be[K],Pe):M[K];v?(b.copy(C.normals[Y]).multiplyScalar(I.x),w.copy(C.binormals[Y]).multiplyScalar(I.y),R.copy(_[Y]).add(b).add(w),J(R.x,R.y,R.z)):J(I.x,I.y,l/h*Y)}for(let Y=g-1;Y>=0;Y--){let K=Y/g,I=d*Math.cos(K*Math.PI/2),fe=m*Math.sin(K*Math.PI/2)+x;for(let Z=0,Q=O.length;Z<Q;Z++){let le=B(O[Z],re[Z],fe);J(le.x,le.y,l+I)}for(let Z=0,Q=T.length;Z<Q;Z++){let le=T[Z];de=pe[Z];for(let Re=0,Se=le.length;Re<Se;Re++){let P=B(le[Re],de[Re],fe);v?J(P.x,P.y+_[h-1].y,_[h-1].x+I):J(P.x,P.y,l+I)}}}X(),oe();function X(){let Y=s.length/3;if(f){let K=0,I=z*K;for(let fe=0;fe<q;fe++){let Z=N[fe];_e(Z[2]+I,Z[1]+I,Z[0]+I)}K=h+g*2,I=z*K;for(let fe=0;fe<q;fe++){let Z=N[fe];_e(Z[0]+I,Z[1]+I,Z[2]+I)}}else{for(let K=0;K<q;K++){let I=N[K];_e(I[2],I[1],I[0])}for(let K=0;K<q;K++){let I=N[K];_e(I[0]+z*h,I[1]+z*h,I[2]+z*h)}}n.addGroup(Y,s.length/3-Y,0)}function oe(){let Y=s.length/3,K=0;ce(O,K),K+=O.length;for(let I=0,fe=T.length;I<fe;I++){let Z=T[I];ce(Z,K),K+=Z.length}n.addGroup(Y,s.length/3-Y,1)}function ce(Y,K){let I=Y.length;for(;--I>=0;){let fe=I,Z=I-1;Z<0&&(Z=Y.length-1);for(let Q=0,le=h+g*2;Q<le;Q++){let Re=z*Q,Se=z*(Q+1),P=K+fe+Re,E=K+Z+Re,W=K+Z+Se,ne=K+fe+Se;we(P,E,W,ne)}}}function J(Y,K,I){c.push(Y),c.push(K),c.push(I)}function _e(Y,K,I){te(Y),te(K),te(I);let fe=s.length/3,Z=y.generateTopUV(n,s,fe-3,fe-2,fe-1);me(Z[0]),me(Z[1]),me(Z[2])}function we(Y,K,I,fe){te(Y),te(K),te(fe),te(K),te(I),te(fe);let Z=s.length/3,Q=y.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);me(Q[0]),me(Q[1]),me(Q[3]),me(Q[1]),me(Q[2]),me(Q[3])}function te(Y){s.push(c[Y*3+0]),s.push(c[Y*3+1]),s.push(c[Y*3+2])}function me(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ry(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $a[s.type]().fromJSON(s)),new i(n,e.options)}},sy={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],u=e[s*3],h=e[s*3+1];return[new Me(r,o),new Me(a,c),new Me(u,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],u=e[n*3],h=e[n*3+1],l=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-u)?[new Me(o,1-c),new Me(u,1-l),new Me(f,1-m),new Me(x,1-p)]:[new Me(a,1-c),new Me(h,1-l),new Me(d,1-m),new Me(g,1-p)]}};yn=class i extends Ja{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ka=class i extends Ja{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},zn=class i extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),u=0,h=[],l=new D,f=new D,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){let w=C/t;l.x=-e*Math.cos(s+w*r)*Math.sin(o+_*a),l.y=e*Math.cos(o+_*a),l.z=e*Math.sin(s+w*r)*Math.sin(o+_*a),m.push(l.x,l.y,l.z),f.copy(l).normalize(),x.push(f.x,f.y,f.z),g.push(w+v,1-_),y.push(u++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let _=h[p][y+1],v=h[p][y],C=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&d.push(_,v,w),(p!==n-1||c<Math.PI)&&d.push(v,C,w)}this.setIndex(d),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Cs=class i extends ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],u=[],h=new D,l=new D,f=new D;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;l.x=(e+t*Math.cos(g))*Math.cos(x),l.y=(e+t*Math.cos(g))*Math.sin(x),l.z=t*Math.sin(g),a.push(l.x,l.y,l.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(l,h).normalize(),c.push(f.x,f.y,f.z),u.push(m/s),u.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,y=(s+1)*d+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ja=class i extends ct{constructor(e=new qa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,u=new Me,h=new D,l=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(f,3)),this.setAttribute("uv",new Ge(d,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),y(),p()}function g(_){h=e.getPointAt(_/t,h);let v=o.normals[_],C=o.binormals[_];for(let w=0;w<=s;w++){let b=w/s*Math.PI*2,R=Math.sin(b),S=-Math.cos(b);c.x=S*v.x+R*C.x,c.y=S*v.y+R*C.y,c.z=S*v.z+R*C.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,l.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let C=(s+1)*(_-1)+(v-1),w=(s+1)*_+(v-1),b=(s+1)*_+v,R=(s+1)*(_-1)+v;m.push(C,w,R),m.push(w,b,R)}}function y(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)u.x=_/t,u.y=v/s,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new $a[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},po=class extends mi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ni=class extends mi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};yr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ku=class extends yr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pf,endingEnd:pf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mf:r=e,a=2*t-n;break;case gf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mf:o=e,c=2*n-t;break;case gf:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-a),this._weightNext=u/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,h=this._offsetPrev,l=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+y*o[u+C]+_*o[c+C]+v*o[l+C];return r}},Vu=class extends yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,h=(n-t)/(s-t),l=1-h;for(let f=0;f!==a;++f)r[f]=o[u+f]*l+o[c+f]*h;return r}},Gu=class extends yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ci=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wa(t,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wa(e.times,Array),values:wa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ku(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case mu:t=this.InterpolantFactoryMethodLinear;break;case Kc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return mu;case this.InterpolantFactoryMethodSmooth:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&oy(s))for(let a=0,c=s.length;a!==c;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,u=e[a],h=e[a+1];if(u!==h&&(a!==1||u!==e[0]))if(s)c=!0;else{let l=a*n,f=l-n,d=l+n;for(let m=0;m!==n;++m){let x=t[l+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let l=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[l+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,u=0;u!==n;++u)t[c+u]=t[a+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=mu;Is=class extends ci{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Pa;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;Wu=class extends ci{};Wu.prototype.ValueTypeName="color";Xu=class extends ci{};Xu.prototype.ValueTypeName="number";qu=class extends yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),u=e*a;for(let h=u+a;u!==h;u+=4)sn.slerpFlat(r,0,o,u-a,o,u,c);return r}},Qa=class extends ci{InterpolantFactoryMethodLinear(e){return new qu(this.times,this.values,this.getValueSize(),e)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;Ps=class extends ci{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Pa;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;Yu=class extends ci{};Yu.prototype.ValueTypeName="vector";bd={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$u=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,l){return u.push(h,l),this},this.removeHandler=function(h){let l=u.indexOf(h);return l!==-1&&u.splice(l,2),this},this.getHandler=function(h){for(let l=0,f=u.length;l<f;l+=2){let d=u[l],m=u[l+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},ay=new $u,mo=class{constructor(e){this.manager=e!==void 0?e:ay,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};mo.DEFAULT_MATERIAL_NAME="__DEFAULT";Zu=class extends mo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bd.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=to("img");function c(){h(),bd.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(l){h(),s&&s(l),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},ec=class extends mo{constructor(e){super(e)}load(e,t,n,s){let r=new cn,o=new Zu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},tc=class extends ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},nc=class extends tc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Il=new Ye,Sd=new D,Ed=new D,Ju=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new io,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sd),Ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ed),t.updateMatrixWorld(),Il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Il),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ku=class extends Ju{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ic=class extends tc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Ku}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Mr=class extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},fh="\\[\\]\\.:\\/",cy=new RegExp("["+fh+"]","g"),dh="[^"+fh+"]",ly="[^"+fh.replace("\\.","")+"]",uy=/((?:WC+[\/:])*)/.source.replace("WC",dh),hy=/(WCOD+)?/.source.replace("WCOD",ly),fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),dy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),py=new RegExp("^"+uy+hy+fy+dy+"$"),my=["material","materials","bones","map"],ju=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cy,"")}static parseTrackName(e){let t=py.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);my.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=ju;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];CM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});async function $d(i){let e=async(l,f)=>{let d=await fetch(l);if(!d.ok)throw Error(l+" "+d.status);return f?d.json():d.arrayBuffer()},t=0,n=l=>l.then(f=>(i(++t/3),f)),[s,r,o]=await Promise.all([n(e("./moroni.json",1)),n(e("./relief.bin")),n(e("./ile.json",1))]);Object.assign(se,s),se.x1=se.x0+(se.nx-1)*se.cell,se.z1=se.z0+(se.nz-1)*se.cell;let a=se.nx*se.nz,c=new Uint16Array(r,0,a);se.H=new Float32Array(a);for(let l=0;l<a;l++)se.H[l]=c[l]/40-60;se.G=new Uint8Array(r,a*2,a);let u=a*2+a+(a&1),h=new Uint16Array(r,u,o.nx*o.nz);se.ile=o,o.H=Float32Array.from(h,l=>l/20-100)}function Ze(i,e){let t=(i-se.x0)/se.cell,n=(e-se.z0)/se.cell;t=Ve(t,0,se.nx-1.001),n=Ve(n,0,se.nz-1.001);let s=t|0,r=n|0;t-=s,n-=r;let o=r*se.nx+s,a=se.H,c=a[o],u=a[o+1],h=a[o+se.nx],l=a[o+se.nx+1];return t+n<1?c+t*(u-c)+n*(h-c):l+(1-t)*(h-l)+(1-n)*(u-l)}function Zd(){zi=Math.ceil((se.x1-se.x0)/Bn),wr=Math.ceil((se.z1-se.z0)/Bn),xo=new Uint8Array(zi*wr)}function zt(i,e){let t=(i-se.x0)/Bn|0,n=(e-se.z0)/Bn|0;return t<0||n<0||t>=zi||n>=wr?9:xo[n*zi+t]}function Kd(i,e,t,n){for(let s=(e-t-se.z0)/Bn|0;s<=(e+t-se.z0)/Bn;s++)for(let r=(i-t-se.x0)/Bn|0;r<=(i+t-se.x0)/Bn;r++)r>=0&&s>=0&&r<zi&&s<wr&&(xo[s*zi+r]|=n)}function jd(i){let e=1e9,t=-1e9,n=1e9,s=-1e9;for(let r=0;r<i.length;r+=2)e=Math.min(e,i[r]),t=Math.max(t,i[r]),n=Math.min(n,i[r+1]),s=Math.max(s,i[r+1]);for(let r=(n-se.z0)/Bn|0;r<=(s-se.z0)/Bn;r++)for(let o=(e-se.x0)/Bn|0;o<=(t-se.x0)/Bn;o++)o>=0&&r>=0&&o<zi&&r<wr&&(xo[r*zi+o]|=1)}function Qd(i,e,t){let n=!1;for(let s=0,r=i.length-2;s<i.length;r=s,s+=2)i[s+1]>t!=i[r+1]>t&&e<(i[r]-i[s])*(t-i[s+1])/(i[r+1]-i[s+1])+i[s]&&(n=!n);return n}var Zt,Ve,st,ls,Ct,se,ph,Bn,xo,zi,wr,Jd,xi,us=Pn(()=>{Zt=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Ve=(i,e,t)=>i<e?e:i>t?t:i,st=(i,e,t)=>i+(e-i)*t,ls=(i,e,t)=>(t=Ve((t-i)/(e-i),0,1),t*t*(3-2*t)),Ct=(i,e)=>e[i()*e.length|0],se={};ph=(i,e)=>se.G[Ve(Math.round((e-se.z0)/se.cell),0,se.nz-1)*se.nx+Ve(Math.round((i-se.x0)/se.cell),0,se.nx-1)],Bn=4;Jd=()=>({occ:xo,ow:zi,oh:wr,OC:Bn});xi=class{constructor(e){this.s=e,this.m=new Map}add(e,t,n,s,r){let o=this.s;for(let a=Math.floor(t/o);a<=Math.floor(s/o);a++)for(let c=Math.floor(n/o);c<=Math.floor(r/o);c++){let u=a*10007+c,h=this.m.get(u);h?h.push(e):this.m.set(u,[e])}}near(e,t,n,s=new Set){let r=this.s;for(let o=Math.floor((e-n)/r);o<=Math.floor((e+n)/r);o++)for(let a=Math.floor((t-n)/r);a<=Math.floor((t+n)/r);a++){let c=this.m.get(o*10007+a);if(c)for(let u of c)s.add(u)}return s}}});function pc(i){let e={};for(let[t]of yo)e[t]=!0;return i>=1&&(e.flou=!1),i>=3&&(e.rayons=!1,e.reflets=!1),i>=4&&(e.bloom=!1,e.etalonnage=!1,e.relief=!1),i>=5&&(e.matiere=!1,e.ombres=!1),e}function ap(i){let e=null;try{e=JSON.parse(localStorage.getItem(op))}catch{}let t=e&&e.v===2;return Object.assign(Je,pc(i),t&&e.fx?e.fx:{}),Je.perso=!!(t&&e.fx),t&&rp.some(n=>n[0]===e.moment)&&(Je.moment=e.moment),Je}function Ar(){for(let i of["bruit","relief","matiere","ao","sss"])Ne[i].value=+!!Je[i]}function gy(i){let e=i.uniforms;e.uFxBruit=Ne.bruit,e.uFxRelief=Ne.relief,e.uFxMat=Ne.matiere,e.uFxAO=Ne.ao,e.uFxSss=Ne.sss,e.uAOt=Ne.aoTex,e.uAOB=Ne.aoB,e.uMouille=Ne.mouille,e.uPluie=Ne.pluie,e.uNuit=Ne.nuit,e.uTps=Ne.temps,e.uSunV=Ne.sunV,e.uSunC=Ne.sunC,e.uAir=Ne.air,e.uLp=Ne.lampes,e.uHl=Ne.phare,e.uHd=Ne.phareD,e.uRef=Ne.ref,e.uRefM=Ne.refM,e.uRefY=Ne.refY,e.uRefOn=Ne.refOn}function Bi(i,e,t={}){gy(i);let n=i.fragmentShader;e||(e="vMonde",i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMonde;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 mP=vec4(transformed,1.);
#ifdef USE_INSTANCING
mP=instanceMatrix*mP;
#endif
vMonde=(modelMatrix*mP).xyz;`),n=n.replace("#include <common>",`#include <common>
varying vec3 vMonde;`+bo)),i.fragmentShader=n.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*nuitL(${e},inverseTransformDirection(normal,viewMatrix));${t.emis||""}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
#if defined(USE_ENVMAP)&&defined(STANDARD)
iblIrradiance=vec3(0.);
#endif`).replace("#include <opaque_fragment>",`${t.fin||""}{float fD=length(vViewPosition);float fS=max(dot(-vViewPosition/fD,uSunV),0.);outgoingLight=mix(outgoingLight,fogColor+uSunC*(pow(fS,5.)*.16+pow(fS,40.)*.2),1.-exp(-fD*uAir));}
#include <opaque_fragment>`).replace("#include <fog_fragment>","")}function cp(i,e,t){let{occ:n,ow:s,oh:r,OC:o}=i,a=new Float32Array(s*r),c=new Float32Array(s*r);for(let f=0;f<a.length;f++)a[f]=n[f]&1;let u=(f,d,m,x,g)=>{let p=1/(2*f+1);for(let _=0;_<m;_++){let v=0,C=_*g;for(let w=0;w<=f;w++)v+=a[C+w*x];for(let w=0;w<d;w++)c[C+w*x]=v*p,w+f+1<d&&(v+=a[C+(w+f+1)*x]),w-f>=0&&(v-=a[C+(w-f)*x])}let y=a;a=c,c=y};u(3,s,r,1,s),u(3,r,s,s,1),u(2,s,r,1,s),u(2,r,s,s,1);let h=new Uint8Array(s*r);for(let f=0;f<h.length;f++)h[f]=Math.min(255,a[f]*1.9*255);let l=new Fn(h,s,r,Ls,ni);l.unpackAlignment=1,l.minFilter=l.magFilter=Ut,l.flipY=!1,l.needsUpdate=!0,Ne.aoTex.value=l,Ne.aoB.value.set(e,t,s*o,r*o)}function lp(i,e,t,n,s,r=.4,o=420){i.getDrawingBufferSize(gh);let a=Math.max(64,gh.x*r|0),c=Math.max(64,gh.y*r|0);Ds||(Ds=new vn(a,c,{type:On})),(Ds.width!==a||Ds.height!==c)&&Ds.setSize(a,c),t.updateMatrixWorld(),rn.position.set(t.position.x,2*n-t.position.y,t.position.z),cc.set(0,0,-1).applyQuaternion(t.quaternion),cc.y*=-1,cc.add(rn.position),rn.up.set(0,1,0).applyQuaternion(t.quaternion),rn.up.y*=-1,rn.lookAt(cc),rn.near=t.near,rn.far=o,rn.fov=t.fov,rn.aspect=t.aspect,rn.updateProjectionMatrix(),rn.updateMatrixWorld(),rn.matrixWorldInverse.copy(rn.matrixWorld).invert(),Ne.refM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(rn.projectionMatrix).multiply(rn.matrixWorldInverse),vo.set(xy.set(0,1,0),-(n-.03)).applyMatrix4(rn.matrixWorldInverse),Oi.set(vo.normal.x,vo.normal.y,vo.normal.z,vo.constant);let u=rn.projectionMatrix.elements;ep.set((Math.sign(Oi.x)+u[8])/u[0],(Math.sign(Oi.y)+u[9])/u[5],-1,(1+u[10])/u[14]),Oi.multiplyScalar(2/Oi.dot(ep)),u[2]=Oi.x,u[6]=Oi.y,u[10]=Oi.z+1,u[14]=Oi.w;let h=s.map(f=>f.visible);for(let f of s)f.visible=!1;let l=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,Ne.refOn.value=0,Ne.ref.value=null,i.setRenderTarget(Ds),i.clear(),i.render(e,rn),i.setRenderTarget(null),i.shadowMap.autoUpdate=l,s.forEach((f,d)=>f.visible=h[d]),Ne.ref.value=Ds.texture,Ne.refY.value=n,Ne.refOn.value=1}function hc(i,e,t=!1){return new qt({vertexShader:vy,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:t})}function _y(i){if(Mn&&(Mn.depthTexture.dispose(),Mn.dispose()),hp=i,Mn=new vn(1,1,{type:On,samples:i}),Mn.depthTexture=new xr(1,1),Mn.depthTexture.type=Di,Mo)return;let e=()=>new vn(1,1,{type:On,depthBuffer:!1});dc=e(),Vt=[e(),e(),e(),e()],Mo=new ot(new _n(2,2)),Mo.frustumCulled=!1,up=new as(-1,1,1,-1,0,1),Hn.bright=hc("uniform sampler2D t;uniform vec2 d;varying vec2 vUv;vec3 g(vec2 o){return min(texture2D(t,vUv+o*d).rgb,vec3(12.));}void main(){vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.3,3.2,l),1.);}",{t:vt(null),d:{value:new Me}}),Hn.blur=hc("uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.38).rgb+texture2D(t,vUv-d*1.38).rgb)*.316;c+=(texture2D(t,vUv+d*3.23).rgb+texture2D(t,vUv-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}",{t:vt(null),d:{value:new Me}}),Hn.rays=hc(`uniform sampler2D dep;uniform vec3 sun,sc;uniform float ar;varying vec2 vUv;${np}
void main(){vec2 d=(sun.xy-vUv)/24.;vec2 p=vUv+d*h(vUv*999.);float a=0.,w=1.;for(int i=0;i<24;i++){float s=step(.99999,texture2D(dep,p).r);vec2 q=(p-sun.xy)*vec2(ar,1.);a+=s*w*exp(-dot(q,q)*11.);w*=.955;p+=d;}
gl_FragColor=vec4(sc*a/24.*sun.z,1.);}`,{dep:vt(null),sun:Tr(),sc:Ne.sunC,ar:vt(1)}),Hn.fin=hc(`uniform sampler2D col,dep,b1,b2,ray;uniform float uBloom,uRay,uFlou,uGrade,uT,uAA,uNt;uniform mat4 inv,prev;uniform vec2 px;uniform vec3 cp;varying vec2 vUv;${np}
float lm(vec3 c){float l=dot(c,vec3(.299,.587,.114));return l/(1.+l);}
void main(){vec3 c=min(texture2D(col,vUv).rgb,vec3(60.));
 if(uAA>0.){float a=lm(texture2D(col,vUv+px*vec2(-1.,-1.)).rgb),b=lm(texture2D(col,vUv+px*vec2(1.,-1.)).rgb),d=lm(texture2D(col,vUv+px*vec2(-1.,1.)).rgb),e=lm(texture2D(col,vUv+px).rgb),m=lm(c),mi=min(m,min(min(a,b),min(d,e))),ma=max(m,max(max(a,b),max(d,e)));
  if(ma-mi>max(.02,ma*.09)){vec2 v=vec2(-((a+b)-(d+e)),(a+d)-(b+e));float r=1./(min(abs(v.x),abs(v.y))+max((a+b+d+e)*.03,.002));v=clamp(v*r,-6.,6.)*px;vec3 A=.5*(texture2D(col,vUv-v/6.).rgb+texture2D(col,vUv+v/6.).rgb),B=A*.5+.25*(texture2D(col,vUv-v*.5).rgb+texture2D(col,vUv+v*.5).rgb);float q=lm(B);c=q<mi||q>ma?A:B;}}
 if(uFlou>0.){float z=texture2D(dep,vUv).r;vec4 w=inv*vec4(vUv*2.-1.,z*2.-1.,1.);w/=w.w;vec4 o=prev*w;vec2 v=(vUv-(o.xy/o.w*.5+.5))*uFlou;
   if(length(w.xyz-cp)<2.6||z>=.99999)v*=0.;v=clamp(v,-.04,.04);if(dot(v,v)>1e-7){vec3 a=c;for(int i=1;i<8;i++)a+=texture2D(col,vUv-v*(float(i)/8.-.5)).rgb;c=a/8.;}}
 if(uBloom>0.)c+=(texture2D(b1,vUv).rgb*.4+texture2D(b2,vUv).rgb*.6)*uBloom;
 if(uRay>0.)c+=texture2D(ray,vUv).rgb*uRay;
 if(uGrade>0.){float l=dot(c,vec3(.2126,.7152,.0722));c=max(vec3(0.),mix(vec3(l),c,mix(1.12,.9,uNt)));c*=mix(vec3(.93,1.,1.07),vec3(1.05,1.,.93),smoothstep(.03,.7,l));}
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 if(uGrade>0.){vec3 g=gl_FragColor.rgb;g=mix(g,g*g*(3.-2.*g),.3);vec2 q=vUv-.5;g*=1.-dot(q,q)*.5;gl_FragColor.rgb=g;}
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(h(vUv+uT)-.5)/200.;}`,{col:vt(null),dep:vt(null),b1:vt(null),b2:vt(null),ray:vt(null),uBloom:vt(0),uRay:vt(0),uFlou:vt(0),uGrade:vt(0),uT:vt(0),uAA:vt(0),uNt:Ne.nuit,inv:{value:new Ye},prev:{value:new Ye},cp:Tr(),px:{value:new Me}},!0)}function fc(i,e,t){Mo.material=e,i.setRenderTarget(t),i.render(Mo,up)}function fp(i,e,t,n,s,r,o,a){if(a||!(Je.bloom||Je.rayons||Je.flou||Je.etalonnage)){i.render(e,t),uc=!1;return}let c=o<=1?4:0;(!Mn||hp!==c)&&_y(c),i.getDrawingBufferSize(xh);let u=xh.x|0,h=xh.y|0;if(Mn.width!==u||Mn.height!==h){Mn.setSize(u,h);let d=(m,x)=>m.setSize(Math.max(2,u>>x),Math.max(2,h>>x));d(dc,2),d(Vt[0],2),d(Vt[1],2),d(Vt[2],4),d(Vt[3],4),uc=!1}i.setRenderTarget(Mn),i.render(e,t);let l=Hn.fin.uniforms;if(l.col.value=Mn.texture,l.dep.value=Mn.depthTexture,l.px.value.set(1/u,1/h),l.uAA.value=c?0:1,Je.bloom){Hn.bright.uniforms.t.value=Mn.texture,Hn.bright.uniforms.d.value.set(1/u,1/h),fc(i,Hn.bright,Vt[0]);let d=Hn.blur.uniforms,m=(x,g,p,y)=>{d.t.value=x.texture,d.d.value.set(p/x.width,y/x.height),fc(i,Hn.blur,g)};m(Vt[0],Vt[1],1,0),m(Vt[1],Vt[0],0,1),m(Vt[0],Vt[2],2,0),m(Vt[2],Vt[3],0,1),m(Vt[3],Vt[2],1.6,0),m(Vt[2],Vt[3],0,1.6),l.b1.value=Vt[0].texture,l.b2.value=Vt[3].texture}l.uBloom.value=Je.bloom?1:0,ip.set(0,0,-1).applyQuaternion(t.quaternion);let f=ip.dot(n);if(l.uRay.value=0,Je.rayons&&f>.15&&Ne.nuit.value<.6){_o.copy(n).multiplyScalar(5e3).add(t.position).project(t);let d=Hn.rays.uniforms;d.dep.value=Mn.depthTexture,d.sun.value.set(_o.x*.5+.5,_o.y*.5+.5,sp((f-.15)/.5)*sp((1.7-Math.max(Math.abs(_o.x),Math.abs(_o.y)))/.9)),d.ar.value=u/h,fc(i,Hn.rays,dc),l.ray.value=dc.texture,l.uRay.value=.42}lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),l.inv.value.copy(lc).invert(),l.cp.value.copy(t.position),l.prev.value.copy(uc?tp:lc),tp.copy(lc),uc=!0,l.uFlou.value=Je.flou?Math.min(1,Math.max(0,(s-5)/9))*.8:0,l.uGrade.value=Je.etalonnage?1:0,l.uT.value=r%1,fc(i,Hn.fin,null)}function dp(i,e,t){let n=document.querySelector("#fxp"),s=0,r=0,o=0,a=(l,f={},...d)=>{let m=Object.assign(document.createElement(l),f);return m.append(...d),m};function c(){n.innerHTML="";let l=a("div",{className:"fxp-in"});l.append(a("div",{className:"ecop-h"},a("h2",{textContent:"Effets visuels"}),Object.assign(a("button",{textContent:"Fermer",className:"ecop-x"}),{onclick:h}))),l.append(a("p",{className:"fxp-fps",textContent:"Fluidit\xE9 : \u2026"}));let f=a("div",{className:"fxp-row"});for(let[g,p]of rp){let y=a("button",{textContent:p,className:Je.moment===g?"on":""});y.onclick=()=>{Je.moment=g,mh(),i("moment"),c()},f.append(y)}l.append(a("h3",{textContent:"Moment de la journ\xE9e"}),f);let d=a("button",{textContent:"Faire pleuvoir maintenant"});d.onclick=()=>{t(),h()},l.append(d),l.append(a("h3",{textContent:"Techniques"}));let m=a("div",{className:"fxp-list"});for(let[g,p,y]of yo){let _=a("label",{className:"fxp-it"}),v=a("input",{type:"checkbox",checked:!!Je[g]});v.onchange=()=>{Je[g]=v.checked,Je.perso=!0,mh(),Ar(),i(g)},_.append(v,a("span",{},a("b",{textContent:p}),a("small",{textContent:y}))),m.append(_)}l.append(m);let x=a("div",{className:"fxp-row"});for(let[g,p]of[["Tout allumer",()=>{for(let[y]of yo)Je[y]=!0;Je.perso=!0}],["Tout couper",()=>{for(let[y]of yo)Je[y]=!1;Je.perso=!0}],["Conseill\xE9 pour cet appareil",()=>{Object.assign(Je,pc(e())),Je.perso=!1}]]){let y=a("button",{textContent:g});y.onclick=()=>{p(),mh(),Ar(),i("*"),c()},x.append(y)}l.append(x),n.append(l)}function u(){c(),n.hidden=!1}function h(){n.hidden=!0}return{ouvrir:u,fermer:h,ouvert:()=>!n.hidden,image(l){if(o+=l,r++,o>=.5){s=r/o,r=0,o=0;let f=n.querySelector(".fxp-fps");f&&(f.textContent=`Fluidit\xE9 : ${Math.round(s)} images par seconde ${s>=50?"(tr\xE8s fluide)":s>=30?"(fluide)":"(saccad\xE9 : coupe des effets)"}`)}}}}var yo,rp,op,Je,mh,Tr,vt,Ne,bo,rn,vo,Oi,ep,xy,cc,gh,Ds,Mn,dc,Vt,Mo,up,Hn,xh,tp,lc,uc,hp,vy,np,_o,ip,sp,So=Pn(()=>{gi();yo=[["bruit","Usure","Rouille sur les t\xF4les, traces de pluie et salet\xE9 au pied des murs."],["relief","Relief","Faux relief : pierre de lave, enduit, t\xF4le ondul\xE9e, sol."],["matiere","Mati\xE8res","Carrosserie et t\xF4le qui brillent, enduit mat, vitres qui refl\xE8tent le ciel."],["ao","Recoins sombres","Ombre douce dans les ruelles et au pied des maisons."],["ombres","Ombres douces","Ombres floues des cocotiers et des maisons."],["reflets","Reflets","La mer et les flaques refl\xE8tent vraiment la ville."],["sss","Feuilles en contre-jour","Le soleil traverse les palmes et les bananiers."],["particules","Vie dans l\u2019air","Poussi\xE8re des pistes, embruns, fum\xE9e des grillades, oiseaux."],["rayons","Rayons de soleil","Rayons \xE0 travers les palmiers et les ruelles."],["bloom","Halo des lumi\xE8res","Le soleil, les lampes et les fen\xEAtres \xE9clair\xE9es rayonnent."],["flou","Flou de vitesse","Effet de vitesse dans les descentes."],["etalonnage","Couleurs de film","Lumi\xE8res chaudes, ombres fra\xEEches, l\xE9ger contraste."],["pluie","Averses tropicales","De temps en temps : pluie, routes mouill\xE9es et flaques."]],rp=[["cycle","Le temps passe"],["matin","Matin"],["jour","Apr\xE8s-midi"],["coucher","Coucher de soleil"],["nuit","Nuit"]],op="mv_fx";Je={moment:"cycle",perso:!1};mh=()=>{try{let i={};for(let[e]of yo)i[e]=Je[e];localStorage.setItem(op,JSON.stringify({v:2,fx:Je.perso?i:null,moment:Je.moment}))}catch{}},Tr=(i=0,e=0,t=0)=>({value:new D(i,e,t)}),vt=i=>({value:i}),Ne={bruit:vt(1),relief:vt(1),matiere:vt(1),ao:vt(1),sss:vt(1),mouille:vt(0),pluie:vt(0),nuit:vt(0),temps:vt(0),aoTex:vt(null),aoB:{value:new ht(0,0,1,1)},sunV:Tr(0,1,0),sunC:Tr(1,1,1),air:vt(7e-5),lampes:{value:Array.from({length:6},()=>new ht(0,-999,0,0))},phare:Tr(0,-999,0),phareD:Tr(0,0,1),ref:vt(null),refM:{value:new Ye},refY:vt(0),refOn:vt(0)};bo=`
uniform float uFxBruit,uFxRelief,uFxMat,uFxAO,uFxSss,uMouille,uPluie,uNuit,uTps,uAir,uRefY,uRefOn;uniform sampler2D uAOt,uRef;uniform vec4 uAOB;uniform mat4 uRefM;
uniform vec3 uSunV,uSunC,uHl,uHd;uniform vec4 uLp[6];
float aoAt(vec2 xz){vec2 q=(xz-uAOB.xy)/uAOB.zw;return (q.x<0.||q.y<0.||q.x>1.||q.y>1.)?0.:texture2D(uAOt,q).r;}
vec3 bumpN(vec3 p,vec3 n,float h,float s){vec3 dpx=dFdx(p),dpy=dFdy(p);float dhx=dFdx(h)*s,dhy=dFdy(h)*s;vec3 r1=cross(dpy,n),r2=cross(n,dpx);float det=dot(dpx,r1);vec3 g=sign(det)*(dhx*r1+dhy*r2),r=abs(det)*n-g;float l=dot(r,r);return l>1e-16?r*inversesqrt(l):n;}
// lampadaires proches et phare du v\xE9lo : calcul\xE9s ici, sans vraies lampes three.js (bien plus l\xE9ger)
vec3 nuitL(vec3 P,vec3 N){vec3 s=vec3(0.);if(uNuit<.02)return s;
  for(int i=0;i<6;i++){vec3 d=uLp[i].xyz-P;float r2=dot(d,d);if(r2<1100.){float r=sqrt(r2);s+=vec3(1.,.66,.34)*uLp[i].w*(.25+.75*max(dot(N,d/r),0.))*smoothstep(33.,4.,r)/(1.+r2*.024);}}
  s/=1.+s.r*1.1;vec3 d=P-uHl;float l=length(d)+.01;d/=l;s+=vec3(1.,.9,.72)*smoothstep(.8,.985,dot(d,uHd))*(.3+.7*max(dot(N,-d),0.))*2.6*smoothstep(42.,6.,l)/(1.+l*l*.012);return s*uNuit;}
float hash2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// ronds des gouttes dans les flaques
vec2 rondsP(vec2 p){vec2 c=floor(p),q=fract(p)-.5;float h=hash2(c),t=fract(uTps*(.8+h*.5)+h*7.);q-=(vec2(h,fract(h*13.7))-.5)*.5;float r=length(q)+1e-4;return q/r*sin((r-t*.42)*40.)*smoothstep(.1,0.,abs(r-t*.42))*(1.-t);}`;rn=new an,vo=new ti,Oi=new ht,ep=new ht,xy=new D,cc=new D,gh=new Me,Ds=null;Mn=null,dc=null,Vt=[],Mo=null,up=null,Hn={},xh=new Me,tp=new Ye,lc=new Ye,uc=!1,hp=-1,vy="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",np="float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}";_o=new D,ip=new D,sp=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i))});function vh(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d",{willReadFrequently:!0})]}function pp(){let e=new Uint8Array(ze*ze*4*17),t=Zt(7),n=(l,f=1)=>{l.fillStyle="#f1eee6",l.fillRect(0,0,ze,ze);for(let m=0;m<150;m++){let x=20+t()*95,g=t()*ze,p=t()*ze,y=t()<.5?"90,80,62":"255,255,255",_=l.createRadialGradient(g,p,0,g,p,x);_.addColorStop(0,`rgba(${y},${.03+t()*.09})`),_.addColorStop(1,`rgba(${y},0)`),l.fillStyle=_,l.fillRect(g-x,p-x,x*2,x*2)}for(let m=0;m<26;m++){let x=t()*ze,g=40+t()*190,p=l.createLinearGradient(0,0,0,g);p.addColorStop(0,`rgba(70,62,50,${.05+t()*.12})`),p.addColorStop(1,"rgba(70,62,50,0)"),l.fillStyle=p,l.fillRect(x,0,3+t()*12,g)}let d=l.createLinearGradient(0,ze-90,0,ze);d.addColorStop(0,"rgba(110,78,50,0)"),d.addColorStop(1,"rgba(110,78,50,.28)"),l.fillStyle=d,l.fillRect(0,ze-90,ze,90)},s=[],r=(l,f,d,m,x,g)=>{l.fillStyle=g,l.fillRect(f,d,m,x),s.push([f,d,m,x])},o=(l,f,d,m,x)=>{l.fillStyle="rgba(0,0,0,.35)",l.fillRect(f-6,d-6,m+12,8),l.fillStyle="rgba(255,255,255,.55)",l.fillRect(f-12,d+x,m+24,9),l.fillStyle="rgba(0,0,0,.22)",l.fillRect(f-12,d+x+9,m+24,7)},a=(l,f,d,m,x)=>{let g=l.createLinearGradient(f,d,f+m,d+x);g.addColorStop(0,"#26333c"),g.addColorStop(.5,"#3d5160"),g.addColorStop(1,"#1b242b"),l.fillStyle=g,l.fillRect(f,d,m,x),s.push([f,d,m,x])},c=(l,f,d,m,x)=>{l.beginPath(),l.moveTo(f,d+x),l.lineTo(f,d+m*.62),l.quadraticCurveTo(f+m*.06,d+m*.18,f+m/2,d),l.quadraticCurveTo(f+m*.94,d+m*.18,f+m,d+m*.62),l.lineTo(f+m,d+x),l.closePath()};[l=>n(l),l=>{n(l),o(l,170,150,172,190),a(l,170,150,172,190);for(let f of[88,342]){r(l,f,146,82,198,"#4d7f86");for(let d=156;d<336;d+=13)l.fillStyle="rgba(0,0,0,.28)",l.fillRect(f+9,d,64,5)}l.fillStyle="#e9e4d8",l.fillRect(252,150,8,190)},l=>{n(l),o(l,146,150,220,180),a(l,146,150,220,180),l.strokeStyle="#e8e6df",l.lineWidth=6;for(let f=158;f<366;f+=24)l.beginPath(),l.moveTo(f,150),l.lineTo(f,330),l.stroke();for(let f of[180,240,300])l.beginPath(),l.moveTo(146,f),l.lineTo(366,f),l.stroke();l.lineWidth=10,l.strokeRect(146,150,220,180)},l=>{n(l),r(l,164,170,184,342,"#6b4326"),l.strokeStyle="#4a2c17",l.lineWidth=7,l.strokeRect(164,170,184,346),l.strokeRect(256,170,0,342);for(let f of[182,270])for(let d of[196,340])l.fillStyle="#7d5231",l.fillRect(f,d,62,118),l.strokeStyle="#4a2c17",l.lineWidth=4,l.strokeRect(f,d,62,118);l.fillStyle="rgba(255,255,255,.4)",l.fillRect(140,150,232,14),l.fillStyle="rgba(0,0,0,.3)",l.fillRect(140,164,232,8)},l=>{n(l);for(let f of[96,274]){o(l,f,160,142,170),a(l,f,160,142,170);for(let d=164;d<328;d+=20)l.fillStyle="rgba(205,222,225,.62)",l.fillRect(f+6,d,130,12),l.fillStyle="rgba(255,255,255,.5)",l.fillRect(f+6,d,130,2);l.strokeStyle="#8a8f90",l.lineWidth=6,l.strokeRect(f,160,142,170)}},l=>{n(l),r(l,60,70,392,442,"#2e2b28"),a(l,190,150,132,300),l.fillStyle="#5a5148",l.fillRect(60,70,392,26),s.pop(),s.pop(),s.push([60,70,392,300],[66,370,380,142]),l.fillStyle="#ece7db",l.fillRect(40,366,432,14);for(let f=48;f<470;f+=26)l.fillRect(f,380,12,112);l.fillRect(40,490,432,22),s.pop(),s.push([60,380,392,110])},l=>{n(l),r(l,48,118,416,394,"#2a211b");for(let f=232;f<440;f+=74){let d=58;for(;d<440;){let m=14+t()*34,x=18+t()*34,g=Ct(t,["#a8483a","#c9a24a","#5b8762","#4d7896","#d8d2c4","#a8683c","#e4dccb","#8a6f52"]);if(t()<.16){d+=m;continue}l.fillStyle=g,t()<.4?(l.beginPath(),l.ellipse(d+m/2,f-x/2,m/2,x/2,0,0,7),l.fill()):l.fillRect(d,f-x,m,x),l.fillStyle="rgba(255,255,255,.25)",l.fillRect(d+3,f-x*.7,m*.5,4),d+=m+3}l.fillStyle="#6a5138",l.fillRect(52,f,408,8)}for(let f=56;f<440;f+=80){l.fillStyle="#8c6a44",l.fillRect(f,452,72,58);for(let d=0;d<9;d++)l.fillStyle=Ct(t,["#c98a35","#8ba04a","#b5503a","#d8c25a"]),l.beginPath(),l.arc(f+10+d*7,450+d%2*5,9,0,7),l.fill()}l.fillStyle="rgba(20,14,10,.4)",l.fillRect(48,118,416,70),l.fillStyle="#7b8287",l.fillRect(40,96,432,34);for(let f=100;f<130;f+=8)l.fillStyle="rgba(0,0,0,.25)",l.fillRect(40,f,432,3);s.push([40,96,432,34])},l=>{n(l);let f="#3c7a63";for(let d of[52,262]){r(l,d,120,198,392,f);for(let m=0;m<4;m++)l.strokeStyle="rgba(0,0,0,.35)",l.lineWidth=5,l.strokeRect(d+12,132+m*94,174,82);l.fillStyle="rgba(120,60,25,.28)",l.fillRect(d,430,198,82)}l.fillStyle="#d9d2c2",l.fillRect(228,300,14,34)},l=>{n(l),l.fillStyle="#fff",c(l,96,70,320,442),l.fill(),l.fillStyle="#d6d2c4",c(l,122,104,268,408),l.fill();let f=l.createLinearGradient(0,140,0,512);f.addColorStop(0,"#253037"),f.addColorStop(1,"#46545a"),l.fillStyle=f,c(l,146,140,220,372),l.fill(),s.push([160,230,192,282]),l.strokeStyle="#e9e6da",l.lineWidth=7;for(let d of[290,390])l.beginPath(),l.moveTo(146,d),l.lineTo(366,d),l.stroke();l.beginPath(),l.moveTo(256,142),l.lineTo(256,512),l.stroke()},l=>{n(l);for(let f=110;f<330;f+=44)for(let d=40;d<470;d+=44)l.fillStyle="#38352f",l.fillRect(d+4,f+4,34,34),l.fillStyle="#c9c4b6",l.save(),l.translate(d+21,f+21),l.rotate(.785),l.fillRect(-9,-9,18,18),l.restore();s.push([40,110,436,220]),l.fillStyle="rgba(60,110,160,.55)",l.fillRect(0,372,ze,140)},l=>{l.fillStyle="#b9b4a9",l.fillRect(0,0,ze,ze);for(let f=0;f<900;f++){l.fillStyle=`rgba(${t()<.6?"60,55,48":"240,235,225"},${t()*.09})`;let d=6+t()*70;l.beginPath(),l.ellipse(t()*ze,t()*ze,d,d*.6,t()*3,0,7),l.fill()}},l=>{for(let f=0;f<ze;f++){let d=205+Math.sin(f/ze*Math.PI*2*26)*38;l.fillStyle=`rgb(${d},${d},${d})`,l.fillRect(f,0,1,ze)}for(let f=0;f<110;f++)l.fillStyle=`rgba(${t()<.6?"120,62,30":"40,36,32"},${.04+t()*.14})`,l.fillRect(t()*ze,t()*ze,10+t()*60,30+t()*220);for(let f of[0,256])l.fillStyle="rgba(0,0,0,.3)",l.fillRect(0,f,ze,5)},l=>{l.fillStyle="#3c3936",l.fillRect(0,0,ze,ze);for(let f=0;f<150;f++){let d=62+t()*46;l.fillStyle=`rgb(${d+5},${d+2},${d})`;let m=22+t()*40;l.beginPath(),l.ellipse(t()*ze,t()*ze,m,m*.7,t()*3,0,7),l.fill(),l.strokeStyle="#8d877c",l.lineWidth=3,l.stroke()}s.push([0,0,ze,ze])},l=>{for(let f=0;f<ze;f++){let d=190+Math.sin(f/ze*Math.PI*2*20)*42;l.fillStyle=`rgb(${d},${d*.99},${d*.97})`,l.fillRect(f,0,1,ze)}for(let f=0;f<70;f++)l.fillStyle=`rgba(130,64,28,${.05+t()*.2})`,l.fillRect(t()*ze,t()*ze,8+t()*50,40+t()*260);l.fillStyle="rgba(0,0,0,.35)",l.fillRect(170,0,5,ze),l.fillRect(400,0,5,ze)},l=>{l.fillStyle="#8f8b83",l.fillRect(0,0,ze,ze);let f=ze/13;for(let d=0;d<13;d++)for(let m=-1;m<6;m++){let x=146+t()*30;l.fillStyle=`rgb(${x},${x-3},${x-10})`,l.fillRect(m*96+d%2*48+3,d*f+3,90,f-6)}s.push([0,0,ze,ze])},l=>{n(l),r(l,140,130,232,382,"#4b2c18"),l.fillStyle="#6a4024",l.fillRect(140,130,232,58);for(let f=0;f<14;f++)l.fillStyle="#8a5a34",l.beginPath(),l.arc(156+f*16.5,160,6,0,7),l.fill();for(let f of[158,264]){l.fillStyle="#5d361d",l.fillRect(f,200,92,300);for(let d=216;d<490;d+=44)for(let m of[22,70])l.fillStyle="#c79a4b",l.beginPath(),l.arc(f+m,d,7,0,7),l.fill()}l.fillStyle="#3a2110",l.fillRect(250,196,14,316)},l=>{l.fillStyle="#fff",l.fillRect(0,0,ze,ze)}].forEach((l,f)=>{let[,d]=vh(ze);s.length=0,l(d);let m=d.getImageData(0,0,ze,ze).data,x=f*ze*ze*4;for(let g=0;g<ze;g++)e.set(m.subarray((ze-1-g)*ze*4,(ze-g)*ze*4),x+g*ze*4);for(let[g,p,y,_]of s)for(let v=Math.max(0,p);v<Math.min(ze,p+_);v++)for(let C=Math.max(0,g|0);C<Math.min(ze,g+y);C++)e[x+((ze-1-(v|0))*ze+C)*4+3]=0});let h=new pr(e,ze,ze,17);return h.format=Un,h.colorSpace=bt,h.minFilter=Rn,h.magFilter=Ut,h.wrapS=h.wrapT=rs,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,h}function mc(i,e,t){let n=new Float32Array(i*i),s=1,r=0;for(let o=0,a=4;o<e;o++,a*=2,s*=.55){r+=s;let c=Zt(t+o),u=Float32Array.from({length:a*a},c);for(let h=0;h<i;h++)for(let l=0;l<i;l++){let f=l/i*a,d=h/i*a,m=f|0,x=d|0;f-=m,d-=x,f=f*f*(3-2*f),d=d*d*(3-2*d);let g=u[x*a+m],p=u[x*a+(m+1)%a],y=u[(x+1)%a*a+m],_=u[(x+1)%a*a+(m+1)%a];n[h*i+l]+=s*(g+(p-g)*f+(y-g)*d+(g-p-y+_)*f*d)}}for(let o=0;o<n.length;o++)n[o]/=r;return n}function gp(){let e=mc(256,6,3),t=mc(256,4,40),n=mc(256,5,90),s=new Uint8Array(256*256*4),r=Zt(5);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let c=o*256+a;s[c*4]=Math.min(255,(e[c]*.75+r()*.25)*255),s[c*4+1]=t[c]*255,s[c*4+2]=128+(n[o*256+(a+1)%256]-n[c])*1500,s[c*4+3]=128+(n[(o+1)%256*256+a]-n[c])*1500}return mp(s,256,256)}function xp(){let e=mc(512,7,11),t=new Uint8Array(512*512*4);for(let n=0;n<512*512;n++)t[n*4]=t[n*4+1]=t[n*4+2]=255,t[n*4+3]=Math.max(0,Math.min(1,(e[n]-.5)*4.2))*255;return mp(t,512,512)}function vp(){let[i,e]=vh(1024,512),t=Zt(9);e.lineCap="round";for(let o=0;o<150;o++){let a=o/150,c=10+a*490,u=(1-a*a*.75)*125*Math.min(1,a*7+.25);for(let h of[-1,1]){let l=90+t()*70;e.strokeStyle=`rgb(${l*.78|0},${l|0},${l*.45|0})`,e.lineWidth=7-3*a,e.beginPath(),e.moveTo(c,256),e.quadraticCurveTo(c+34,256+h*u*.6,c+58+t()*10,256+h*u),e.stroke()}}e.strokeStyle="#b0a45c",e.lineWidth=9,e.beginPath(),e.moveTo(0,256),e.lineTo(505,256),e.stroke();for(let o=0;o<520;o++){let a=t()*7,c=Math.sqrt(t())*218,u=768+Math.cos(a)*c,h=256+Math.sin(a)*c,l=70+t()*95;e.fillStyle=`rgb(${l*.74|0},${l|0},${l*.44|0})`,e.beginPath(),e.ellipse(u,h,24+t()*12,9+t()*5,t()*7,0,7),e.fill()}let n=e.getImageData(0,0,1024,512),s=n.data;for(let o=0;o<s.length;o+=4)s[o+3]<8&&(s[o]=70,s[o+1]=110,s[o+2]=40);e.putImageData(n,0,0);let r=new Ui(i);return r.colorSpace=bt,r.anisotropy=4,r}function _p(i){let[e,t]=vh(2048,2048),n=42,s=Zt(21),r=0,o=0,a={p:["#1d7a45","#fff"],b:["#143f7a","#fff"],r:["#b23a22","#fff3d6"],f:["#e0b400","#1b1b1b"],h:["#134a50","#f3e6c0"],m:["#8a4b12","#fff"],e:["#e9e3d2","#1f3a5c"],s:0,o:0},c=[["#e8e2d2","#a3271c"],["#f2c230","#1d1d1d"],["#1f5fa0","#fff"],["#a3271c","#fff"],["#22604a","#fff"],["#f0ede4","#1d4f7a"],["#d86a1f","#fff"],["#35302b","#f0d9a0"]];for(let h of i){t.font='700 25px "Segoe UI",Arial,sans-serif';let l=Math.min(620,Math.ceil(t.measureText(h.t).width)+28);if(r+l>2048&&(r=0,o+=n),o+n>2048){h.uv=null;continue}let[f,d]=a[h.k]||Ct(s,c);t.fillStyle=f,t.fillRect(r,o,l,n),t.strokeStyle=d,t.globalAlpha=.5,t.lineWidth=2,t.strokeRect(r+3,o+3,l-6,n-6),t.globalAlpha=1,t.fillStyle=d,t.textAlign="center",t.textBaseline="middle",t.fillText(h.t,r+l/2,o+n/2+1,l-18),h.uv=[r/2048,1-(o+n)/2048,(r+l)/2048,1-o/2048],h.a=l/n,r+=l}let u=new Ui(e);return u.colorSpace=bt,u.anisotropy=8,u}var ze,mp,gc=Pn(()=>{gi();us();ze=512;mp=(i,e,t)=>{let n=new Fn(i,e,t);return n.wrapS=n.wrapT=rs,n.minFilter=Rn,n.magFilter=Ut,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}});function Mc(i){i.uniforms.uOv=Jt.ov,i.uniforms.uDt=Jt.dt,i.uniforms.uOvB=Jt.ovB,i.uniforms.uDtC=Jt.dtC,i.uniforms.uOrOn=Jt.on}async function Sp(i){let e=new Fn(new Uint8Array(4),1,1);e.needsUpdate=!0,Jt.ov.value=Jt.dt.value=e;try{kn=await(await fetch("./ortho/ortho.json")).json()}catch{return Jt.on.value=0,null}kn.have&&(Sh=new Set(kn.have));let t=await new ec().loadAsync("./ortho/vue.webp");t.colorSpace=bt,t.flipY=!1,t.needsUpdate=!0,t.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),t.wrapS=t.wrapT=Ii,Jt.ov.value=t,Jt.ovB.value.set(kn.x0,kn.z0,kn.size,0);let n=1024,s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(t.image,0,0,n,n);let o=r.getImageData(0,0,n,n).data;_c=new Float32Array(n*n);for(let a=0;a<n*n;a++){let c=o[a*4],u=o[a*4+1],h=o[a*4+2],l=o[a*4+3];_c[a]=l<128?-1:(2*u-c-h)/Math.max(30,c+u+h)}return Rr=n,mn=new Fn(new Uint8Array(Zn*$n*Zn*$n*4),Zn*$n,Zn*$n),mn.colorSpace=bt,mn.flipY=!1,mn.wrapS=mn.wrapT=rs,mn.anisotropy=Jt.ov.value.anisotropy,mn.minFilter=Rn,mn.magFilter=Ut,mn.generateMipmaps=!0,mn.needsUpdate=!0,i.initTexture(mn),mn.image.data=null,Jt.dt.value=mn,bp=i,vc=new Fn(new Uint8Array($n*$n*4),$n,$n),vc.colorSpace=bt,vc.needsUpdate=!0,kn}function Ep(i,e){if(!_c)return-1;let t=Math.floor((i-kn.x0)/kn.size*Rr),n=Math.floor((e-kn.z0)/kn.size*Rr);return t<0||n<0||t>=Rr||n>=Rr?-1:_c[n*Rr+t]}function Tp(i,e,t){if(!mn||(Jt.dtC.value.z=t?1:0,!t))return;for(;bh.length;){let{k:c,sk:u,bm:h}=bh.shift(),l=_h.get(u);if(!l||l.k!==c){h.close();continue}let f=new cn(h);f.colorSpace=bt,f.flipY=!1,f.generateMipmaps=!1,f.minFilter=Ut,Mp(f,u),f.dispose(),h.close(),l.ok=!0;break}let n=Math.floor(i/xc),s=Math.floor(e/xc),r=i/xc-n<.5?-2:-1,o=e/xc-s<.5?-2:-1;yh.clear();for(let c=0;c<Zn;c++)for(let u=0;u<Zn;u++)yh.add(n+r+u+","+(s+o+c));Jt.dtC.value.x=i,Jt.dtC.value.y=e,Jt.dtC.value.w=370;let a=0;for(let c of yh){let u=My(c),h=_h.get(u);if(h&&h.k===c)continue;if(Mh>3||a>1)break;h&&h.ok&&!h.v&&(Mp(vc,u),a++);let l={k:c,ok:!1,v:!1};if(_h.set(u,l),yp.has(c)||Sh&&!Sh.has(c)){l.ok=l.v=!0;continue}let[f,d]=c.split(",");Mh++,fetch(`./ortho/d/${f}_${d}.webp`).then(m=>{if(!m.ok)throw 0;return m.blob()}).then(m=>createImageBitmap(m,{premultiplyAlpha:"none",colorSpaceConversion:"none",resizeWidth:$n,resizeHeight:$n})).then(m=>bh.push({k:c,sk:u,bm:m})).catch(()=>{yp.add(c),l.ok=l.v=!0}).finally(()=>Mh--)}}var Jt,kn,mn,vc,bp,Sh,_h,yh,Mh,xc,Zn,$n,yc,yp,_c,Rr,wp,yy,bh,Mp,My,bc=Pn(()=>{gi();Jt={ov:{value:null},dt:{value:null},ovB:{value:new ht(0,0,1,0)},dtC:{value:new ht(0,0,0,0)},on:{value:1}},kn=null,mn=null,vc=null,bp=null,Sh=null,_h=new Map,yh=new Set,Mh=0,xc=256,Zn=4,$n=512,yc=`
uniform sampler2D uOv,uDt;uniform vec4 uOvB,uDtC;uniform float uOrOn;
vec4 orthoAt(vec2 xz){vec4 o=texture2D(uOv,(xz-uOvB.xy)/uOvB.z);
  float wd=uDtC.z*(1.-smoothstep(uDtC.w*.55,uDtC.w,length(xz-uDtC.xy)));
  if(wd>0.){vec4 d=texture2D(uDt,xz/1024.);wd*=d.a;o.rgb=mix(o.rgb,d.rgb,wd);o.a=max(o.a,wd);}
  o.a*=uOrOn;return o;}`;yp=new Set,_c=null,Rr=0;wp=()=>Jt.ov.value&&Jt.ov.value.image&&kn?{img:Jt.ov.value.image,...kn}:null,yy=new Me,bh=[],Mp=(i,e)=>{let[t,n]=e.split(",").map(Number);mn.generateMipmaps=!0,bp.copyTextureToTexture(i,mn,null,yy.set(t*$n,n*$n))};My=i=>{let[e,t]=i.split(",").map(Number);return(e%Zn+Zn)%Zn+","+(t%Zn+Zn)%Zn}});function Th(i=!0){Ot.noise.value=Ot.noise.value||gp();let e=i?po:Ni,t=c=>i?{...c,roughness:1,metalness:0,envMapIntensity:.85}:c,n=(c,u,h)=>{c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+u).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(1.,fR,uFxMat);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=fM*uFxMat;`)},s=_t.wall=new e(t({vertexColors:!0})),r=Ap||(Ap={value:pp()});s.onBeforeCompile=c=>{c.uniforms.uWave=Ot.wave,c.uniforms.uArr=r,c.uniforms.uN=Ot.noise,Mc(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aU;attribute vec4 aS;varying vec3 vU;varying vec3 vS;varying vec3 vWP;uniform float uWave;`).replace("#include <begin_vertex>","vec3 transformed=position;vWP=position;float gr=clamp((uWave-length(position.xz))/260.,0.,1.);gr=1.-(1.-gr)*(1.-gr);transformed.y=mix(aU.w,position.y,gr);vU=aU.xyz;vS=aS.xyz;"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler2DArray uArr;uniform sampler2D uN;varying vec3 vU;varying vec3 vS;varying vec3 vWP;${yc}${bo}
float h1(vec3 p){p=fract(p*vec3(.1031,.1137,.0973));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}`).replace("#include <map_fragment>",`
float st=floor(vS.x+.5),sd=floor(vS.y+.5),lv=floor(vS.z+.5);float L=0.;vec2 q;float fR=.92,fM=0.,bh=0.,bs=0.;
if(st>9.5){L=st;q=vU.xy/4.;}
else{
  float bays=max(1.,floor(vU.z/3.5+.5));float bx=vU.x/vU.z*bays,fy=vU.y/3.;q=vec2(bx,fy);
  float b=floor(bx),f=floor(fy),h=h1(vec3(b+1.,f+3.,sd+5.));
  if(st>6.5&&st<7.5){L=16.;}
  else if(vU.y<0.){L=12.;q=vU.xy/2.2;}
  else if(f>=lv||vU.z<1.7){L=(mod(sd,5.)<1.&&f>=lv)?14.:0.;}
  else if(st<.5){ if(f<.5)L=h<.24?3.:h<.42?0.:h<.66?1.:h<.84?2.:4.; else L=h<.16?5.:h<.3?0.:h<.56?1.:h<.76?2.:4.; }
  else if(st<1.5){ if(f<.5)L=h<.42?6.:h<.8?7.:3.; else L=h<.3?5.:h<.62?4.:h<.8?2.:1.; }
  else if(st<2.5)L=8.;
  else if(st<3.5)L=h<.6?9.:(f<.5&&h<.75)?3.:4.;
  else if(st<4.5)L=(f<.5&&h<.3)?7.:13.;
  else if(st<5.5){ L=f<.5?(h<.3?15.:h<.5?0.:h<.8?1.:2.):(h<.5?1.:h<.7?5.:0.); }
  else L=(f<.5&&h<.22)?3.:h<.55?14.:(h<.8?2.:1.);
  if(L==14.)q=vU.xy/3.;
}
vec4 tx=textureGrad(uArr,vec3(q,L),dFdx(vU.xy)/3.2,dFdy(vU.xy)/3.2);
diffuseColor.rgb=mix(tx.rgb,tx.rgb*vColor,tx.a);
float wn=texture2D(uN,vec2((vWP.x+vWP.z)*.35,vWP.y*.045)).r,big=texture2D(uN,(vWP.xz+vWP.y)*.011).g,rn=texture2D(uN,vWP.xz*.23).g;
if(st<9.5){
  if(vU.y>=0.)diffuseColor.rgb*=.72+.28*smoothstep(0.,1.6,vU.y);
  // usure : coulures sous le toit, taches d'humidite, salissures en bas
  float coul=smoothstep(.58,.9,wn)*.3+(1.-smoothstep(0.,1.2,vU.y))*.16*step(0.,vU.y);
  diffuseColor.rgb*=mix(1.,(1.-coul)*(.86+.28*big),uFxBruit);
  if(L==12.){bh=texture2D(uN,vU.xy*.9).r*.035;bs=1.;fR=.9;}                 // pierre de lave
  else if(tx.a>.5){bh=texture2D(uN,vec2((vWP.x+vWP.z)*1.7,vWP.y*1.7)).r*.004;bs=1.;fR=.93;}  // enduit
  else{float gl=dot(tx.rgb,vec3(.33));fR=gl<.28?.1:.55;}                     // vitres sombres, portes, volets
  // AO : pied des murs et ruelles serrees plus sombres
  float ao=aoAt(vWP.xz);diffuseColor.rgb*=mix(1.,1.-.42*ao*(1.-smoothstep(0.,7.,vU.y)),uFxAO);
}else if(st>11.5){fR=.9;}else{
  vec4 o=orthoAt(vWP.xz);float lu=dot(tx.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,o.rgb*(.62+.75*lu),o.a*.9);
  if(st>10.5){float ru=smoothstep(.5,.78,rn+big*.3);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.85,.55,.38),ru*.55*uFxBruit);fR=mix(.38,.88,ru);fM=mix(.55,.1,ru);bh=sin(vU.x*41.)*.006;bs=1.;}
  else{fR=.95;bh=texture2D(uN,vWP.xz*.7).r*.01;bs=1.;}
}
fR=mix(fR,.18,uMouille*step(9.5,st));`).replace("#include <color_fragment>",""),n(c,"float dist0=length(vViewPosition);if(uFxRelief>0.&&bs>0.)normal=bumpN(-vViewPosition,normal,bh*(1.-smoothstep(25.,90.,dist0)),uFxRelief);"),Bi(c,"vWP",{emis:by})};let o=_t.ground=new e(t({vertexColors:!0}));o.onBeforeCompile=c=>{c.uniforms.uN=Ot.noise,Mc(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;uniform sampler2D uN;`+yc+bo).replace("#include <color_fragment>",`float n1=texture2D(uN,vP.xz*.21).r,n2=texture2D(uN,vP.zx*.013).g,n3=texture2D(uN,vP.xz*.0021).g,n4=texture2D(uN,vP.xz*.045).r;float fR=.97,fM=0.;
vec3 c=vColor*(.52+.5*n1+.34*n4+.3*(n2-.5));float green=smoothstep(.0,.07,vColor.g-vColor.r);
c=mix(c,c*vec3(1.22,1.04,.86),(1.-green)*smoothstep(.45,.75,n2)*.6);
c=mix(c,vColor.g*vec3(.62,.78,.34)*(.4+n1*.8),(1.-green)*smoothstep(.47,.62,n2*.6+n4*.5)*.85);
c=mix(c,c*vec3(1.4,1.2,.8),green*smoothstep(.4,.7,n3)*.5);
vec4 o=orthoAt(vP.xz);float near=smoothstep(18.,120.,length(vP.xz-cameraPosition.xz));
float dl=dot(c,vec3(.33))/max(dot(vColor,vec3(.33)),.03);vec3 oc=o.rgb*1.08*mix(clamp(dl,.55,1.45),.8+.3*n1+.16*n4,near);
oc=mix(mix(oc,c,.3),oc,near);c=mix(c,oc,o.a*smoothstep(-.5,.8,vP.y));float fin=texture2D(uN,mat2(.8,.6,-.6,.8)*vP.xz*.49).r,gpr=1.-smoothstep(8.,50.,length(vViewPosition));c*=1.+(fin-.5)*.8*gpr;c=mix(c,c*1.35+.012,1.-near);{float te=smoothstep(.36,.6,n4*.55+n2*.45);c=mix(c,vec3(.33,.235,.145)*(.55+.75*n1)*(1.+(fin-.5)*.7*gpr),te*.62*(1.-near)*smoothstep(1.,3.,vP.y));}
{float vt=smoothstep(.0,.05,c.g-max(c.r,c.b));c=mix(c,c*vec3(.75,1.05,.55),vt*(1.-near)*.6);}
c*=mix(1.,1.-.5*aoAt(vP.xz),uFxAO);
float wet=uMouille*smoothstep(.6,.68,n4*.55+n2*.45);vec2 rv=vec2(0.);c*=1.-uMouille*.22-wet*.25;fR=mix(mix(fR,.72,uMouille),.1,wet);diffuseColor.rgb=c;`),n(c,"float dg=length(vViewPosition);if(uFxRelief>0.)normal=bumpN(-vViewPosition,normal,(n1*.05+n4*.09)*(1.-smoothstep(15.,70.,dg)),uFxRelief);"),Bi(c,"vP",{fin:Rp("wet*.9")})};let a=_t.road=new e(t({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}));a.onBeforeCompile=c=>{c.uniforms.uN=Ot.noise,Mc(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;uniform sampler2D uN;`+yc+bo).replace("#include <color_fragment>",`float n1=texture2D(uN,vP.xz*.35).r,n2=texture2D(uN,vP.zx*.03).g,n5=texture2D(uN,vP.xz*.08).g;float fR=.84,fM=0.;
float bit=smoothstep(.035,.0,abs(vColor.r-vColor.b)),fin=texture2D(uN,mat2(.8,.6,-.6,.8)*vP.xz*.57).r,dv=length(vViewPosition);float pres=1.-smoothstep(10.,60.,dv);
vec3 bc=vColor*(.66+.5*n1+.55*(n2-.3));vec4 o=orthoAt(vP.xz);bc=mix(bc,o.rgb*(.8+.4*n1),o.a*.45);
vec3 as=vec3(.092,.09,.088)*(.7+.35*n1+.5*n2)*(1.+(fin-.5)*.9*pres);as*=1.-.35*smoothstep(.6,.63,texture2D(uN,vP.zx*.021+.3).g);
float fi=smoothstep(.02,.0,abs(texture2D(uN,vP.xz*.075).g-.5))*smoothstep(.42,.6,n2);as*=1.-.55*fi*pres;
as=mix(as,vec3(.30,.235,.16)*(.7+.5*n1),smoothstep(.56,.78,n5)*.5);as=mix(as,o.rgb*.8,o.a*.22);
float mq=smoothstep(.55,.65,vColor.r);bc=mix(bc,mix(as,vColor*(.55+.5*fin),clamp(.1/max(length(fwidth(vP.xz)),1e-4),0.,1.)*.85),mq); // peinture au sol, usee, sans scintiller de loin
diffuseColor.rgb*=mix(bc*(1.+(fin-.5)*.5*pres*(1.-mq)),as,bit);
diffuseColor.rgb*=mix(1.,1.-.3*aoAt(vP.xz),uFxAO);
float pud=uMouille*smoothstep(.5,.62,n5+n2*.2);vec2 rv=vec2(0.);if(uPluie>.02&&dv<26.)rv=(rondsP(vP.xz*2.3)+rondsP(vP.zx*3.1+4.).yx)*uPluie*smoothstep(26.,9.,dv);diffuseColor.rgb*=1.-uMouille*.3-pud*.25;fR=mix(mix(fR,.35,uMouille),.03,pud);`),n(c,"float dr=length(vViewPosition);if(uFxRelief>0.)normal=bumpN(-vViewPosition,normal,(n1*.012+fin*.006+smoothstep(.62,.7,n5)*.02)*(1.-uMouille*.8)*(1.-smoothstep(12.,60.,dr)),uFxRelief);normal=normalize(normal+(viewMatrix*vec4(rv.x,0.,rv.y,0.)).xyz*.16*(.25+pud));"),Bi(c,"vP",{fin:Rp("pud+uMouille*.16")})},_t.solid=Cp(i,!1),_t.gens=Cp(i,!0),_t.gensOmbre=new so({depthPacking:ch}),_t.gensOmbre.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+Pp).replace("#include <begin_vertex>","vec3 transformed=position;vec3 nul=vec3(0.,1.,0.);marcher(transformed,nul);")}}function Cp(i,e){let t=i?new po({vertexColors:!0,roughness:1,metalness:0,envMapIntensity:1}):new Ni({vertexColors:!0});return t.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vL0;`+(e?Pp:"")).replace("#include <beginnormal_vertex>","vec3 objectNormal=normal;vK=uv;vL0=position;vec3 pM=position;"+(e?"marcher(pM,objectNormal);":"")).replace("#include <begin_vertex>","vec3 transformed=pM;"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vL0;`).replace("#include <color_fragment>",`float k=floor(vK.x+.5);float fR=.88,fM=0.;
if(k>-6.5&&k<-5.5){ // tissu a motifs : bandes, rosaces, points, dans la couleur du vetement
  vec2 q=vec2(atan(vL0.x,vL0.z)*1.59,vL0.y*5.5);vec2 g=fract(q)-.5;float r=length(g),a=atan(g.y,g.x);float mo=smoothstep(.05,.0,abs(r-.27-.07*cos(a*6.)))+smoothstep(.11,.07,r);float bd=smoothstep(.42,.46,abs(fract(vL0.y*1.4)-.5));
  vec3 cl=vColor;float lu=dot(cl,vec3(.33));vec3 op=mix(vec3(.93,.88,.74),cl.gbr*.5,step(.45,lu));diffuseColor.rgb*=mix(cl,op,clamp(mo*.8+bd,0.,1.));}
else{diffuseColor.rgb*=vColor;if(k<-3.5&&k>-4.5){fR=.28;fM=.12;diffuseColor.rgb*=mix(vec3(.72,.66,.58),vec3(1.),smoothstep(.25,.75,vL0.y+hash2(floor(vL0.zy*9.))*.12));}else if(k<-4.5&&k>-5.5){fR=.06;fM=.2;}else if(k<-2.5&&k>-3.5){fR=.3;fM=.85;}}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(1.,mix(fR,fR*.45,uMouille),uFxMat);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=fM*uFxMat;`),Bi(n,null,{emis:"if(k<-6.5)totalEmissiveRadiance+=(k<-8.5?vec3(7.,6.,4.4):k<-7.5?vec3(3.2,.16,.08):vec3(8.,5.2,2.6))*uNuit;"})},t}function bn(i,e,t=40,n=2){let s=null,r=t;for(let o of Ac.near(i,e,t)){if(o.c>n)continue;let a=Ve(((i-o.ax)*o.dx+(e-o.az)*o.dz)/o.l2,0,1),c=o.ax+o.dx*a,u=o.az+o.dz*a,h=Math.hypot(c-i,u-e);h<r&&(r=h,s={x:c,z:u,d:h,s:o})}return s}function wy(i,e,t,n,s,r){let o=n.length/2,a=1e9,c=-1e9,u=0,h=0,l=0;for(let T=0;T<o;T++){let L=(T+1)%o,N=Ze(n[T*2],n[T*2+1]);a=Math.min(a,N),c=Math.max(c,N),u+=n[T*2]*n[L*2+1]-n[L*2]*n[T*2+1],h+=n[T*2]/o,l+=n[T*2+1]/o}if(u=Math.abs(u)/2,Tc.add(n,Math.min(...n.filter((T,L)=>!(L&1))),Math.min(...n.filter((T,L)=>L&1)),Math.max(...n.filter((T,L)=>!(L&1))),Math.max(...n.filter((T,L)=>L&1))),jd(n),e<20&&c-a>1.4&&(c=a+1.4+(c-a-1.4)*.35),e>=20){Cr.push({k:e,p:n,g:c,cx:h,cz:l});return}let f=Math.hypot(h,l),d=f<330&&h<230,m=f<1500;t||(t=e===3?1+(u>140):e===7||e===5?1:e===6||e===4?2:e===2?1+(s()<.55)+(s()<.2):u<45||s()<(d?.3:m?.52:.72)?1:s()<.82?2:3);let x=e===2?1:e===3?2:e===4||e===6?3:e===5||e===7?4:d?5:s()<.09?6:0,g=[...Sy.near(h,l,2)];x===0&&m&&s()<.13&&(x=1);let p=s()*250|0,y=x===2?[255,255,250]:d?Ct(s,[Us[0],Us[3],Us[9],Us[13],Us[15],Us[1]]):x===4?Ct(s,Sc):x===6?Eh[1]:Ct(s,Us),_=.9+s()*.13;y=y.map(T=>Math.min(255,T*_));let v=a-1.2,C=t*3,w=c+C,b=o===4&&e!==3&&e!==4&&u<330&&t<=2&&!d&&s()<(m?.56:.74),R=!b,S=R&&e!==7?x===6?0:.55:0,M=0;for(let T=0;T<o;T++){let L=(T+1)%o,N=n[T*2],O=n[T*2+1],B=n[L*2],z=n[L*2+1],q=B-N,k=z-O,re=Math.hypot(q,k);if(re<.05)continue;M+=re;let pe=[k/re,0,-q/re],de=v-c,be=C+S,Pe=i.v(N,v,O,pe,y,re,de,re,v,x,p,t),X=i.v(B,v,z,pe,y,0,de,re,v,x,p,t),oe=i.v(B,w+S,z,pe,y,0,be,re,v,x,p,t),ce=i.v(N,w+S,O,pe,y,re,be,re,v,x,p,t);i.i.push(Pe,oe,X,Pe,ce,oe)}if(b){let T=Z=>[n[Z%4*2],n[Z%4*2+1]],L=Math.hypot(T(1)[0]-T(0)[0],T(1)[1]-T(0)[1]),N=Math.hypot(T(2)[0]-T(1)[0],T(2)[1]-T(1)[1]),O=L>=N?0:1,B=T(O),z=T(O+1),q=T(O+2),k=T(O+3),re=Math.min(L,N),pe=re*(.17+s()*.1),de=Ct(s,Sc).map(Z=>Z*(.85+s()*.2)),be=.35,Pe=(Z,Q,le)=>{let Re=Math.hypot(Z[0]-Q[0],Z[1]-Q[1])||1;return[Z[0]+(Z[0]-Q[0])/Re*le,Z[1]+(Z[1]-Q[1])/Re*le]},X=Pe(B,z,be),oe=Pe(z,B,be),ce=Pe(q,k,be),J=Pe(k,q,be),_e=[(X[0]+J[0])/2,(X[1]+J[1])/2],we=[(oe[0]+ce[0])/2,(oe[1]+ce[1])/2],te=be*pe/(re/2),me=Pe(X,J,be),Y=Pe(oe,ce,be),K=Pe(ce,oe,be),I=Pe(J,X,be),fe=Math.max(L,N);for(let[Z,Q,le,Re]of[[me,Y,we,_e],[K,I,_e,we]]){let Se=Z[0]+Q[0]-le[0]-Re[0],P=Z[1]+Q[1]-le[1]-Re[1],E=Math.hypot(Se,P)||1,W=2*pe/re,ne=1/Math.hypot(1,W),he=[Se/E*W*ne,ne,P/E*W*ne],H=i.v(Z[0],w-te,Z[1],he,de,0,0,1,v,11,0,0),ie=i.v(Q[0],w-te,Q[1],he,de,fe,0,1,v,11,0,0),ue=i.v(le[0],w+pe,le[1],he,de,fe,re/2,1,v,11,0,0),ye=i.v(Re[0],w+pe,Re[1],he,de,0,re/2,1,v,11,0,0);i.i.push(H,ue,ie,H,ye,ue,H,ie,ue,H,ue,ye)}for(let[Z,Q,le]of[[z,q,we],[k,B,_e]]){let Re=Math.hypot(Q[0]-Z[0],Q[1]-Z[1])||1,Se=[(Q[1]-Z[1])/Re,0,-(Q[0]-Z[0])/Re],P=(Z[0]+Q[0])/2,E=(Z[1]+Q[1])/2,W=i.v(Z[0],w,Z[1],Se,y,Re,C,Re,v,0,1,0),ne=i.v(Q[0],w,Q[1],Se,y,0,C,Re,v,0,1,0),he=i.v(P,w+pe,E,Se,y,Re/2,C+pe,Re,v,0,1,0);i.i.push(W,he,ne)}}else{let T=[];for(let z=0;z<o;z++)T.push(new Me(n[z*2],n[z*2+1]));let L=x===2?[245,245,238]:Ct(s,Eh),N=i.p.length/3,O=[0,1,0],B=x===4||s()<.22&&x!==2?11:10;for(let z of T)i.v(z.x,w,z.y,O,B===11?Ct(s,Sc):L,z.x,z.y,1,v,B,0,0);for(let z of is.triangulateShape(T,[]))i.i.push(N+z[0],N+z[2],N+z[1]);if(e!==3&&e!==5&&e!==7&&u>60){let z=Math.atan2(n[3]-n[1],n[2]-n[0]),q=s()*o|0,k=st(n[q*2],h,.35),re=st(n[q*2+1],l,.35);if(s()<.24&&i.box(k,w+1,re,.7,1,.7,s()<.7?[34,34,36]:[70,120,170],v,z),s()<.3)for(let pe=0;pe<o&&pe<8;pe++)i.box(st(n[pe*2],h,.03),w+S+.5,st(n[pe*2+1],l,.03),.13,.6,.13,[150,145,136],v,z);u>90&&t<4&&s()<.3&&i.box(st(n[0],h,.5),w+1.25,st(n[1],l,.5),1.6,1.25,1.5,y,v,z)}}if(e!==3&&e!==5&&e!==7&&u>38&&f<4200){let T=bn(h,l,34,3);if(T&&T.d<T.s.w/2+Math.sqrt(u)+7){let L=-1,N=.35,O=0;for(let B=0;B<o;B++){let z=(B+1)%o,q=n[z*2]-n[B*2],k=n[z*2+1]-n[B*2+1],re=Math.hypot(q,k);if(re<3.2)continue;let pe=(n[B*2]+n[z*2])/2,de=(n[B*2+1]+n[z*2+1])/2,be=T.x-pe,Pe=T.z-de,X=(be*k-Pe*q)/re/(Math.hypot(be,Pe)||1);X>N&&(N=X,L=B,O=re)}if(L>=0){let B=(L+1)%o,z=(n[B*2]-n[L*2])/O,q=(n[B*2+1]-n[L*2+1])/O,k=q,re=-z,pe=(n[L*2]+n[B*2])/2,de=(n[L*2+1]+n[B*2+1])/2,be=Math.atan2(q,z),Pe=(oe,ce,J,_e,we,te,me)=>r.box(pe+z*oe+k*J,ce,de+q*oe+re*J,_e,we,te,me,v,be),X=s()<.5?y:Ct(s,[[70,72,74],[235,232,222],[120,84,54]]);if(t>=2&&s()<.62)for(let oe=1;oe<t;oe++){let ce=c+oe*3,J=O*(.3+s()*.18),_e=.5+s()*.18;Pe(0,ce-.07,_e,J,.09,_e,Eh[oe%4]),Pe(0,ce+.92,_e*2-.04,J,.035,.035,X);for(let we of[-1,1])Pe(we*(J-.03),ce+.48,_e,.03,.46,_e,X);if(X===y)Pe(0,ce+.45,_e*2-.04,J,.45,.04,X);else for(let we=-J+.25;we<J;we+=.42)Pe(we,ce+.45,_e*2-.04,.014,.45,.014,X)}else if((x===1||s()<.2)&&t<3){let oe=O*(.36+s()*.12),ce=Ct(s,Sc);Pe(0,c+2.72,.72,oe,.035,.74,ce);for(let J of[-1,1])Pe(J*(oe-.08),c+1.3,1.38,.035,1.42,.035,[120,112,100])}t>1&&s()<.3&&Pe((s()-.5)*O*.6,c+3*(t-1)+2.35,.2,.42,.27,.18,[232,232,226])}}}if(e===3){let T=0,L=1e9,N=bn(h,l,60);for(let de=0;de<o;de++){let be=N?Math.hypot(n[de*2]-N.x,n[de*2+1]-N.z):de;be<L&&(L=be,T=de)}let O=Ve(Math.sqrt(u)*.07,.75,1.5),B=st(n[T*2],h,.1),z=st(n[T*2+1],l,.1),q=Math.atan2(n[3]-n[1],n[2]-n[0]),k=C+Ve(Math.sqrt(u)*.5,5,12),re=[250,250,244],pe=Ct(s,[[60,130,90],[230,225,205],[90,150,160]]);i.box(B,c+k/2,z,O,k/2,O,re,v,q),i.box(B,c+k+.12,z,O*1.35,.14,O*1.35,pe,v,q),i.box(B,c+k+1.1,z,O*.66,1.05,O*.66,re,v,q);for(let de=0;de<5;de++){let be=de/5*Math.PI/2;i.box(B,c+k+2.15+Math.sin(be)*O*1.1,z,O*.82*Math.cos(be)+.03,.13*O+.06,O*.82*Math.cos(be)+.03,pe,v,q+de*.5)}i.box(B,c+k+2.6+O*1.1,z,.05,.5,.05,[200,170,70],v)}}function Ty(){let i=[];for(let[u,h,l,f]of se.pois){if(u==="q"||u==="w")continue;let d=null,m=26,x=bn(l,f,45);for(let g of Tc.near(l,f,22)){let p=g.length/2;for(let y=0;y<p;y++){let _=(y+1)%p,v=g[y*2],C=g[y*2+1],w=g[_*2],b=g[_*2+1],R=Math.hypot(w-v,b-C);if(R<2.4)continue;let S=(v+w)/2,M=(C+b)/2,T=(b-C)/R,L=-(w-v)/R;if(x&&(x.x-S)*T+(x.z-M)*L<.5)continue;let N=Math.hypot(S-l,M-f)+(x?Math.hypot(x.x-S,x.z-M)*.6:0);N<m&&(m=N,d={ax:v,az:C,bx:w,bz:b,l:R,mx:S,mz:M,nx:T,nz:L})}}d&&i.push({k:u,t:h.length>26?h.slice(0,25)+"\u2026":h,...d,pr:Math.hypot(l,f)})}i.sort((u,h)=>u.pr-h.pr);let e=_p(i),t=[],n=[],s=[],r=[],o={};for(let u of i){if(!u.uv)continue;let h=(u.mx|0)+","+(u.mz|0),l=o[h]=(o[h]||0)+1,f=Math.min(u.l*.94,u.a*.78),d=f/u.a,m=Math.max(Ze(u.ax,u.az),Ze(u.bx,u.bz))+2.72+(l-1)*.85,x=(u.bx-u.ax)/u.l,g=(u.bz-u.az)/u.l,p=.12,y=t.length/3;for(let[_,v,C,w]of[[1,-1,0,1],[-1,-1,2,1],[-1,1,2,3],[1,1,0,3]])t.push(u.mx+x*_*f/2+u.nx*p,m+v*d/2,u.mz+g*_*f/2+u.nz*p),n.push(u.uv[C],u.uv[w]),s.push(u.nx,.15,u.nz);r.push(y,y+1,y+2,y,y+2,y+3)}let a=new ct;a.setAttribute("position",new Ge(t,3)),a.setAttribute("uv",new Ge(n,2)),a.setAttribute("normal",new Ge(s,3)),a.setIndex(r),Ey.push(i.length);let c=new Ni({map:e,side:nn,polygonOffset:!0,polygonOffsetFactor:-1});return c.onBeforeCompile=u=>Bi(u,null,{emis:"totalEmissiveRadiance+=diffuseColor.rgb*uNuit*.35;"}),new ot(a,c)}function*Lp(i){let e=new Map,t=se.b,n=[],s=0;for(;s<t.length;){let a=s,c=t[s+2],u=t[s+3]/10,h=t[s+4]/10;s+=3+c*2;let l=Math.floor(u/Eo),f=Math.floor(h/Eo),d=l+","+f,m=e.get(d);m||e.set(d,m={d:Math.hypot((l+.5)*Eo,(f+.5)*Eo),l:[]}),m.l.push(a)}let r=[...e.values()].sort((a,c)=>a.d-c.d),o=0;for(let a=0;a<r.length;a++){let c=r[a],u=new Ec,h=new Ec,l=Zt(a*77+5);for(let f of c.l){let d=t[f+2],m=[],x=0,g=0;for(let p=0;p<d;p++)x+=t[f+3+p*2],g+=t[f+4+p*2],m.push(x/10,g/10);wy(u,t[f],t[f+1],m,l,h),++o%60===0&&(yield{p:o/se.nb,d:Math.max(0,c.d-Eo)})}for(let[f,d]of[[u,0],[h,1]])if(f.i.length){let m=f.mesh(_t.wall);m.userData.det=d,i.add(m),Rc.push(m)}}i.add(Ty()),yield{p:1,d:99999}}function Dp(){let i=0;for(let[e,t,n,s]of se.roads){let r=s.map(c=>c/10),o=[0];for(let c=2;c<r.length;c+=2)o.push(o[c/2-1]+Math.hypot(r[c]-r[c-2],r[c+1]-r[c-1]));let a={c:e,w:t,n:se.names[n],p:r,cum:o,len:o[o.length-1],id:i++};Ns.push(a);for(let c=0;c<r.length;c+=2){let u=Ah(r[c],r[c+1]);if((wc.get(u)||wc.set(u,[]).get(u)).push([a,c/2]),c){let h=r[c-2],l=r[c-1],f=r[c]-h,d=r[c+1]-l,m=f*f+d*d;if(m<.01)continue;let x={ax:h,az:l,dx:f,dz:d,l2:m,c:e,w:t,n:a.n,r:a,i:c/2-1};Ac.add(x,Math.min(h,r[c]),Math.min(l,r[c+1]),Math.max(h,r[c]),Math.max(l,r[c+1]));let g=Math.sqrt(m);for(let p=0;p<=g;p+=2)Kd(h+f*p/g,l+d*p/g,t/2+.4,2)}}}}function Hi(i,e,t={}){let n=0,s=i.cum.length-1;for(e=Ve(e,0,i.len);s-n>1;){let c=n+s>>1;i.cum[c]<=e?n=c:s=c}let r=i.cum[s]-i.cum[n]||1,o=(e-i.cum[n])/r,a=i.p;return t.dx=(a[s*2]-a[n*2])/r,t.dz=(a[s*2+1]-a[n*2+1])/r,t.x=a[n*2]+(a[s*2]-a[n*2])*o,t.z=a[n*2+1]+(a[s*2+1]-a[n*2+1])*o,t}function Up(i){let e=new Map,t=(h,l,f,d,m)=>{let x=h.p,g=x.length/2,p=[];for(let L=0;L<g;L++){if(L){let N=h.cum[L]-h.cum[L-1],O=Math.ceil(N/5);for(let B=1;B<O;B++)p.push([st(x[L*2-2],x[L*2],B/O),st(x[L*2-1],x[L*2+1],B/O)])}p.push([x[L*2],x[L*2+1]])}let y=p.length;if(y<2)return;let _=Math.floor(x[0]/900)+","+Math.floor(x[1]/900),v=e.get(_);v||e.set(_,v={p:[],c:[],l:[[],[],[],[],[],[],[]]});let C=v.l[m],w=l/2,b=Ip(d),R=(L,N,O)=>(v.p.push(L,O,N),v.c.push(b[0],b[1],b[2]),v.p.length/3-1),S,M,T;for(let L=0;L<y;L++){let N=p[Math.max(0,L-1)],O=p[Math.min(y-1,L+1)],B=O[0]-N[0],z=O[1]-N[1],q=Math.hypot(B,z)||1;B/=q,z/=q;let[k,re]=p[L],pe=k+z*w,de=re-B*w,be=k-z*w,Pe=re+B*w,X=R(pe,de,Ze(pe,de)+f),oe=R(k,re,Ze(k,re)+f+.03),ce=R(be,Pe,Ze(be,Pe)+f);if(L&&C.push(S,M,X,X,M,oe,M,T,oe,oe,T,ce),S=X,M=oe,T=ce,(L===0||L===y-1)&&l>2){let J=L?1:-1,_e=J>0?X:ce;for(let we=1;we<=5;we++){let te=we/5*Math.PI,me=Math.cos(te),Y=Math.sin(te),K=J>0?z:-z,I=J>0?-B:B,fe=k+(K*me+B*J*Y)*w,Z=re+(I*me+z*J*Y)*w,Q=R(fe,Z,Ze(fe,Z)+f);C.push(_e,oe,Q),_e=Q}}}};for(let h of Ns){let l=(h.id*37%17-8)*1.6,f=Ay[h.c].map(d=>d+l);if(h.c===0&&h.w>5.6&&t(h,h.w+2.2,.05,[170,160,140],2),t(h,h.w,[.18,.14,.11,.08,.06][h.c],f,[5,4,3,0,1][h.c]),h.c===0&&h.w>6.5){let d={},m={};for(let x=4;x<h.len-6;x+=9){Hi(h,x,d),Hi(h,x+3,m);let g=Math.floor(h.p[0]/900)+","+Math.floor(h.p[1]/900),p=e.get(g),y=p.p.length/3,_=d.dz*.07,v=-d.dx*.07;for(let[C,w]of[[d,1],[d,-1],[m,-1],[m,1]])p.p.push(C.x+_*w,Ze(C.x,C.z)+.235,C.z+v*w),p.c.push(225,220,205);p.l[6].push(y,y+1,y+2,y,y+2,y+3)}}}for(let h of e.values()){let l=new ct,f=h.p.length;l.setAttribute("position",new Ge(h.p,3));let d=new Int8Array(f);for(let p=1;p<f;p+=3)d[p]=127;l.setAttribute("normal",new ft(d,3,!0)),l.setAttribute("color",new ft(new Uint8Array(h.c),3,!0));let m=h.l.flat(),x=h.p;for(let p=0;p<m.length;p+=3){let y=m[p]*3,_=m[p+1]*3,v=m[p+2]*3;if((x[_+2]-x[y+2])*(x[v]-x[y])-(x[_]-x[y])*(x[v+2]-x[y+2])<0){let C=m[p+1];m[p+1]=m[p+2],m[p+2]=C}}l.setIndex(m);let g=new ot(l,_t.road);g.receiveShadow=!0,g.renderOrder=1,i.add(g)}let n=[],s=[],r=[],o=[[176,128,88],[98,122,66],[150,146,118],[146,138,124]].map(Ip);for(let[h,l]of se.areas){let f=[];for(let m=0;m<l.length;m+=2)f.push(new Me(l[m]/10,l[m+1]/10));if(f.length<3)continue;let d=(m,x,g,p)=>{let y=Math.max(m.distanceTo(x),x.distanceTo(g),g.distanceTo(m));if(y>12&&p<7){if(y===m.distanceTo(x)){let v=m.clone().lerp(x,.5);d(m,v,g,p+1),d(v,x,g,p+1)}else if(y===x.distanceTo(g)){let v=x.clone().lerp(g,.5);d(m,x,v,p+1),d(m,v,g,p+1)}else{let v=m.clone().lerp(g,.5);d(m,x,v,p+1),d(v,x,g,p+1)}return}let _=n.length/3;for(let v of[m,x,g])n.push(v.x,Ze(v.x,v.y)+.05,v.y),s.push(...o[h]);(x.y-m.y)*(g.x-m.x)-(x.x-m.x)*(g.y-m.y)<0?r.push(_,_+2,_+1):r.push(_,_+1,_+2)};for(let m of is.triangulateShape(f,[]))d(f[m[0]],f[m[1]],f[m[2]],0)}let a=new ct;a.setAttribute("position",new Ge(n,3));let c=new Int8Array(n.length);for(let h=1;h<c.length;h+=3)c[h]=127;a.setAttribute("normal",new ft(c,3,!0)),a.setAttribute("color",new ft(new Uint8Array(s),3,!0)),a.setIndex(r);let u=new ot(a,_t.road);u.receiveShadow=!0,i.add(u)}function Np(i){let t=se.H,n=se.nx,s=se.nz,r=[[150,142,112],[122,130,78],[84,102,56],[222,204,160],[66,62,60]],o=r.map(d=>d.map(m=>m/255)),a=new qe;for(let d=0;d<s-1;d+=30)for(let m=0;m<n-1;m+=30){let x=Math.min(30,n-1-m),g=Math.min(30,s-1-d),p=[],y=[],_=[],v=[],C=!1;for(let S=0;S<=g;S++)for(let M=0;M<=x;M++){let T=m+M,L=d+S,N=L*n+T,O=t[N];p.push(se.x0+T*se.cell,O,se.z0+L*se.cell);let B=t[L*n+Math.min(n-1,T+1)]-t[L*n+Math.max(0,T-1)],z=t[Math.min(s-1,L+1)*n+T]-t[Math.max(0,L-1)*n+T],q=Math.hypot(B,32,z);y.push(-B/q,32/q,-z/q);let k=o[se.G[N]];O<0&&(k=[.42,.44,.36]),a.setRGB(k[0],k[1],k[2],bt),_.push(a.r,a.g,a.b)}let w=x+1;for(let S=0;S<g;S++)for(let M=0;M<x;M++){let T=(d+S)*n+m+M;if(t[T]<-1&&t[T+1]<-1&&t[T+n]<-1&&t[T+n+1]<-1)continue;C=!0;let L=S*w+M;v.push(L,L+w,L+1,L+1,L+w,L+w+1)}if(!C)continue;let b=new ct;b.setAttribute("position",new Ge(p,3)),b.setAttribute("normal",new Ge(y,3)),b.setAttribute("color",new Ge(_,3)),b.setIndex(v);let R=new ot(b,_t.ground);R.receiveShadow=!0,i.add(R)}let c=se.ile,u=[],h=[],l=[];for(let d=0;d<c.nz;d++)for(let m=0;m<c.nx;m++){let x=c.bx+m*c.c,g=c.bz+d*c.c,p=c.H[d*c.nx+m],y=Math.min(x-se.x0,se.x1-x,g-se.z0,se.z1-g);y>0&&(p=Ze(x,g)<0?-40:p-Math.min(70,6+y*.3)),u.push(x,p,g);let _=Ve((p-1500)/700,0,1),v=(m*7349+d*9151)%97/97;a.setRGB(st(.29,.36,_)+v*.035,st(.375,.33,_)+v*.035,st(.22,.28,_),bt),h.push(a.r,a.g,a.b)}for(let d=0;d<c.nz-1;d++)for(let m=0;m<c.nx-1;m++){let x=d*c.nx+m;u[x*3+1]<-30&&u[x*3+4]<-30&&u[(x+c.nx)*3+1]<-30&&u[(x+c.nx)*3+4]<-30||l.push(x,x+c.nx,x+1,x+1,x+c.nx,x+c.nx+1)}let f=new ct;f.setAttribute("position",new Ge(u,3)),f.setAttribute("color",new Ge(h,3)),f.setIndex(l),f.computeVertexNormals(),i.add(new ot(f,_t.solid))}function Fp(i){let e=[],t=(f,d,m)=>{f=f.index?f.toNonIndexed():f,m&&f.applyMatrix4(m);let x=new qe(d),g=f.attributes.position.count,p=new Float32Array(g*3);for(let y=0;y<g;y++)p[y*3]=x.r,p[y*3+1]=x.g,p[y*3+2]=x.b;f.setAttribute("color",new ft(p,3)),f.deleteAttribute("uv"),e.push(f)},n=(f,d,m,x=0)=>new Ye().makeRotationY(x).setPosition(f,d,m),s=(f,d,m,x)=>{let g=new As([[-f/2,0],[f/2,0],[f/2,d],[-f/2,d]].map(_=>new Me(..._))),p=f/m,y=p*.36;for(let _=0;_<m;_++){let v=-f/2+p*(_+.5),C=d-.75-y*1.1,w=new Ts;w.moveTo(v-y,.02),w.lineTo(v+y,.02),w.lineTo(v+y,C),w.quadraticCurveTo(v+y*.92,C+y*.75,v,C+y*1.15),w.quadraticCurveTo(v-y*.92,C+y*.75,v-y,C),w.lineTo(v-y,.02),g.holes.push(w)}return new _r(g,{depth:x,bevelEnabled:!1,curveSegments:5})};for(let f of Cr){let d=f.p,m=0,x=0;for(let ce=0;ce<d.length;ce+=2){let J=(ce+2)%d.length,_e=Math.hypot(d[J]-d[ce],d[J+1]-d[ce+1]);_e>x&&(x=_e,m=ce)}let g=(m+2)%d.length,p=Math.atan2(d[g+1]-d[m+1],d[g]-d[m]),y=Math.cos(p),_=Math.sin(p),v=1e9,C=-1e9,w=1e9,b=-1e9;for(let ce=0;ce<d.length;ce+=2){let J=d[ce]*y+d[ce+1]*_,_e=-d[ce]*_+d[ce+1]*y;v=Math.min(v,J),C=Math.max(C,J),w=Math.min(w,_e),b=Math.max(b,_e)}let R=(v+C)/2,S=(w+b)/2,M=R*y-S*_,T=R*_+S*y,L=C-v,N=b-w,O=f.k===20,B=O?3.7:4.6,z=f.g+.25,q=O?"#fbf8ee":"#fffdf6";f.x=M,f.z=T,f.w=L,f.d=N;let k=n(M,z,T,-p),re=(ce,J,_e,we=0)=>k.clone().multiply(n(ce,J,_e,we)),pe=(ce,J,_e,we,te,me,Y,K=0)=>t(new xt(ce,J,_e),Y,re(we,te,me,K));pe(L+1.2,3,N+1.2,0,-1.5,0,"#8d877c"),pe(L-4.4,B*2,N-4.4,0,B,0,"#cfc9b8");for(let ce=0;ce<2;ce++){for(let[J,_e,we,te]of[[L,0,N/2-.45,0],[L,0,-N/2+.45,Math.PI],[N,L/2-.45,0,Math.PI/2],[N,-L/2+.45,0,-Math.PI/2]])t(s(J,B,Math.max(3,Math.round(J/2.7)),.45),q,re(_e,ce*B,we,te));if(pe(L+.5,.28,N+.5,0,(ce+1)*B,0,q),!ce)for(let[J,_e,we,te]of[[L,.12,0,N/2-.1],[L,.12,0,-N/2+.1],[.12,N,L/2-.1,0],[.12,N,-L/2+.1,0]])pe(J,.9,_e,we,B+.55,te,q)}let de=B*2+.14;for(let[ce,J,_e,we]of[[L,0,N/2,0],[L,0,-N/2,0],[N,L/2,0,1],[N,-L/2,0,1]]){pe(we?.3:ce,.5,we?ce:.3,J,de+.25,_e,q);for(let te=-ce/2+.5;te<ce/2;te+=1.15)t(new Za(.36,.75,4),q,re(we?J:te,de+.85,we?te:_e,Math.PI/4))}let be=(ce,J,_e,we,te,me,Y,K)=>t(new kt(ce,J,_e,we),K,re(te,me,Y,Math.PI/we)),Pe=(ce,J,_e,we,te)=>t(new zn(ce,16,8,0,7,0,Math.PI/2).scale(1,1.15,1),te,re(J,_e,we)),X=L/2-1.8,oe=-N/2+1.8;if(O)pe(3.4,de+3.4,3.4,X,(de+3.4)/2,oe,q),pe(4.1,.3,4.1,X,de+3.5,oe,q),be(1.35,1.5,3.6,8,X,de+5.4,oe,q),be(1.95,1.7,.3,8,X,de+7.2,oe,q),be(.95,1.05,2.2,8,X,de+8.4,oe,q),Pe(1.1,X,de+9.5,oe,"#eef0e6"),be(.05,.05,1.3,5,X,de+11.2,oe,"#c9a13b");else{let ce=Math.min(L,N);Pe(ce*.2,0,de+1,0,"#e9efe6"),be(ce*.2,ce*.2,1.1,20,0,de+.5,0,q);for(let[J,_e,we]of[[X,oe,15]])pe(3,de+4,3,J,(de+4)/2,_e,q),pe(3.9,.35,3.9,J,de+4.1,_e,q),be(1.15,1.35,we-5,10,J,de+4+(we-5)/2,_e,q),be(2,1.4,.5,10,J,de+we-1,_e,q),be(.85,.85,2.6,10,J,de+we+.5,_e,q),Pe(1.05,J,de+we+1.8,_e,"#2f7d59"),be(.06,.06,1.6,5,J,de+we+3.7,_e,"#c9a13b");for(let[J,_e]of[[-X,oe],[-X,-oe],[X,-oe]])be(.8,.8,2.4,8,J,de+1.2,_e,q),Pe(.95,J,de+2.4,_e,"#2f7d59")}}let r=0;for(let f of e)r+=f.attributes.position.count;let o=new Float32Array(r*3),a=new Float32Array(r*3),c=new Float32Array(r*3),u=0;for(let f of e)o.set(f.attributes.position.array,u),a.set(f.attributes.normal.array,u),c.set(f.attributes.color.array,u),u+=f.attributes.position.array.length;let h=new ct;h.setAttribute("position",new ft(o,3)),h.setAttribute("normal",new ft(a,3)),h.setAttribute("color",new ft(c,3));let l=new ot(h,_t.solid);return l.castShadow=l.receiveShadow=!0,i.add(l),l}var Ot,Eo,Tc,Ac,_t,wh,Ap,by,Rp,Pp,Ec,Us,Sc,Eh,Sy,Ey,Cr,Rc,Ns,wc,Ah,Ip,Ay,Ir=Pn(()=>{gi();us();gc();bc();So();Ot={wave:{value:0},time:{value:0},noise:{value:null}},Eo=300,Tc=new xi(32),Ac=new xi(48),_t={},wh=i=>{let e=new qe(i);return[e.r*255,e.g*255,e.b*255]},Ap=null,by="if(uNuit>.05&&st<9.5&&vU.y>0.&&tx.a<.5&&L!=12.&&L!=3.&&L!=7.&&L!=14.&&L!=15.){float hf=h1(vec3(floor(q)+vec2(7.,3.),sd*3.1+floor(vWP.x*.02)));float gv=dot(tx.rgb,vec3(.33));float on=step(L==6.?.35:.64,hf)*smoothstep(.16,.03,gv);totalEmissiveRadiance+=mix(vec3(1.,.55,.22),vec3(.75,.9,1.),step(.9,hf))*on*uNuit*(.55+.9*fract(hf*17.));if(L==6.)totalEmissiveRadiance+=tx.rgb*vec3(1.,.72,.42)*step(.35,hf)*uNuit*.7;}",Rp=i=>`if(uMouille>.02&&uRefOn>0.&&uRefY>.5){float dy=abs(vP.y-uRefY);vec4 mr=uRefM*vec4(vP.x,uRefY,vP.z,1.);vec2 ur=mr.xy/mr.w+(n1-.5)*vec2(.012,.03)+rv*.012;vec3 Vv=normalize(cameraPosition-vP);float fr=.06+.94*pow(1.-max(Vv.y,0.),4.);float kr=clamp((${i})*fr*1.15,0.,.85)*smoothstep(1.6,.3,dy)*smoothstep(130.,60.,length(vViewPosition));outgoingLight=mix(outgoingLight,min(texture2D(uRef,clamp(ur,.002,.998)).rgb,vec3(6.)),kr);}`;Pp=`attribute vec2 iW;
void tourne(inout vec3 p,inout vec3 n,float y,float a){float c=cos(a),s=sin(a);p.y-=y;p.yz=vec2(p.y*c+p.z*s,p.z*c-p.y*s);n.yz=vec2(n.y*c+n.z*s,n.z*c-n.y*s);p.y+=y;}
void marcher(inout vec3 p,inout vec3 n){if(uv.y<9.)return;float m=floor(uv.y-9.5),s=sin(iW.x),a=iW.y;
 if(m>4.5&&m<6.5){float d=m<5.5?1.:-1.;tourne(p,n,.47,-max(0.,cos(iW.x)*d*-1.)*a*1.7);tourne(p,n,.88,s*d*a);}
 else if(m>.5&&m<2.5)tourne(p,n,.88,s*(m<1.5?1.:-1.)*a);
 else if(m>2.5&&m<4.5)tourne(p,n,1.38,-s*(m<3.5?1.:-1.)*a*.75);
 else if(m>6.5){float k=max(0.,.95-p.y);p.z+=s*sign(p.x+.001)*k*k*a*.42*smoothstep(0.,.12,abs(p.x));p.x+=cos(iW.x*2.)*k*.012;}}`;Ec=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.s=[],this.i=[]}v(e,t,n,s,r,o,a,c,u,h,l,f){return this.p.push(e,t,n),this.n.push(s[0]*127,s[1]*127,s[2]*127),this.c.push(r[0],r[1],r[2]),this.u.push(o,a,c,u),this.s.push(h,l,f,0),this.p.length/3-1}quad(e,t,n,s){this.i.push(e,t,n,e,n,s)}mesh(e){let t=new ct;t.setAttribute("position",new Ge(this.p,3)),t.setAttribute("normal",new ft(new Int8Array(this.n),3,!0)),t.setAttribute("color",new ft(new Uint8Array(this.c),3,!0)),t.setAttribute("aU",new Ge(this.u,4)),t.setAttribute("aS",new ft(new Uint8Array(this.s),4)),t.setIndex(this.i),t.computeBoundingSphere();let n=new ot(t,e);return n.castShadow=n.receiveShadow=!0,n.matrixAutoUpdate=!1,n}box(e,t,n,s,r,o,a,c,u=0){let h=Math.cos(u),l=Math.sin(u);for(let[f,d,m]of[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0]]){let x=d?[1,0,0]:[m,0,-f],g=d?[0,0,-1]:[0,1,0],p=[];for(let[y,_]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let v=(f+x[0]*y+g[0]*_)*s,C=(d+x[1]*y+g[1]*_)*r,w=(m+x[2]*y+g[2]*_)*o;p.push(this.v(e+v*h-w*l,t+C,n+v*l+w*h,[f*h-m*l,d,f*l+m*h],a,0,0,1,c,16,0,0))}this.quad(...p)}}},Us=["#f2ead8","#efe0bd","#e9cfa0","#f3f1ea","#dfe7df","#cfe0e4","#a9cfd2","#f0c9ae","#e8b394","#d9d3c5","#f4e3a4","#c9d9b6","#b9c9dc","#e7d6cf","#d8a98c","#ffffff"].map(wh),Sc=["#c4c6c4","#d6d7d2","#b98a6c","#a87457","#94604a","#c8c3b8","#a5b3b8","#6796ae","#b85a48","#79a083","#c9a88a","#d0d2ce"].map(wh),Eh=["#e2dccf","#d3cdc0","#efeae0","#c6c1b6"].map(wh),Sy=new xi(40),Ey=[];Cr=[],Rc=[];Ns=[],wc=new Map,Ah=(i,e)=>Math.round(i*2)+","+Math.round(e*2);Ip=i=>i.map(e=>255*Math.pow(Ve(e,0,255)/255,2.2)),Ay=[[112,112,114],[138,130,118],[160,143,120],[165,133,98],[172,162,146]]});function Op(){let i=xp(),e=()=>({uC:Fs(i),uT:Ot.time,uS:{value:hs},uZ:rt.Z,uM:rt.M,uH:rt.H,uSc:rt.S,uG:rt.G,uNt:Ne.nuit,uGr:rt.gris,uDi:rt.disque}),t=s=>{let r=new ot(new zn(1,24,16),new qt({side:pn,depthWrite:!1,fog:!1,uniforms:e(),vertexShader:Iy,fragmentShader:Cy(s)}));return r.frustumCulled=!1,r.renderOrder=-10,r},n=t(!1);return n.userData.env=t(!0),n}function Bp(){let i=new Uint16Array(se.nx*se.nz);for(let s=0;s<i.length;s++)i[s]=Od.toHalfFloat(se.H[s]);let e=new Fn(i,se.nx,se.nz,Ls,On);e.minFilter=e.magFilter=Ut,e.needsUpdate=!0;let t=new qt({uniforms:{uN:Ot.noise,uT:Ot.time,uD:Fs(e),uS:{value:hs},uH:rt.H,uM:rt.M,uSc:rt.S,uJ:rt.jour,uGr:rt.gris,uAir:Ne.air,uNt:Ne.nuit,uRef:Ne.ref,uRefM:Ne.refM,uRefY:Ne.refY,uRefOn:Ne.refOn,uB:{value:new ht(se.x0-8,se.z0-8,se.nx*se.cell,se.nz*se.cell)}},vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 p;uniform sampler2D uN,uD,uRef;uniform float uT,uJ,uGr,uAir,uNt,uRefY,uRefOn;uniform mat4 uRefM;uniform vec3 uS,uH,uM,uSc;uniform vec4 uB;void main(){vec3 v=cameraPosition-p;float D=length(v);v/=D;
vec2 q=(p.xz-uB.xy)/uB.zw;float dep=40.;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)dep=-texture2D(uD,q).r;
// trois tailles de vagues : houle, clapot, rides
vec2 a=texture2D(uN,p.xz*.031+uT*vec2(.011,.017)).ba+texture2D(uN,p.zx*.083-uT*vec2(.021,.013)).ba+texture2D(uN,p.xz*.0047+uT*.002).ba-1.505;
vec2 r2=(texture2D(uN,p.xz*.31+uT*vec2(.05,-.04)).ba-.502)*smoothstep(60.,5.,D);a+=r2*.8;float f=1./(1.+D*.0022);
vec3 n=normalize(vec3(a.x*.42*f,1.,a.y*.42*f));float fr=.02+.98*pow(1.-max(dot(n,v),0.),5.);
float big=texture2D(uN,p.xz*.0011+uT*.0003).g;
vec3 c=mix(vec3(.09,.52,.50),vec3(.012,.19,.31),smoothstep(.4,7.,dep));c=mix(c,vec3(.008,.085,.19),smoothstep(6.,28.,dep));c*=(.85+.35*big)*uJ;c=mix(c,vec3(dot(c,vec3(.33)))*vec3(.8,1.,1.05),uGr*.5);
// cr\xEAtes translucides \xE0 contre-jour
c+=vec3(.05,.35,.3)*uSc*pow(max(dot(-v,uS),0.),3.)*max(a.x+a.y,0.)*.35*f;
vec3 r=reflect(-v,n);r.y=abs(r.y);vec3 sk=mix(uH,uM,smoothstep(0.,.45,r.y));sk+=uSc*pow(max(dot(r,uS),0.),8.)*.12*(1.-uGr);
if(uRefOn>0.&&uRefY<.5&&D<400.){vec4 m=uRefM*vec4(p.x,0.,p.z,1.);vec2 u=m.xy/m.w+n.xz*vec2(.12,.2);vec3 rf=texture2D(uRef,clamp(u,.002,.998)).rgb;sk=mix(sk,min(rf,vec3(6.)),smoothstep(400.,220.,D));}
c=mix(c,sk,min(fr,.85));
float sp=pow(max(dot(r,uS),0.),mix(260.,90.,smoothstep(100.,2500.,D)));c+=uSc*sp*mix(3.2,1.,uNt)*(1.-uGr);
// \xE9cume qui avance et se retire sur la plage, moutons au large
float w=texture2D(uN,p.xz*.06+uT*.01).r,w2=texture2D(uN,p.xz*.23-uT*.02).r;float ly=dep+sin(uT*.8+w*5.)*.12;float fo=smoothstep(.3,.02,ly)*(.35+.9*w2)+smoothstep(.09,.0,abs(ly-.55-.25*w))*smoothstep(.45,.75,w2)*.7;
fo+=smoothstep(.72,.86,w*.6+big*.5+w2*.12)*.35*f*smoothstep(900.,200.,D);c=mix(c,(uSc*.35+uH*.55)*.95,clamp(fo,0.,1.)*.8);
float fS=max(dot(-v,uS),0.);c=mix(c,uH+uSc*(pow(fS,5.)*.16+pow(fS,40.)*.2),1.-exp(-D*uAir));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),n=new ot(new _n(1,1).rotateX(-Math.PI/2),t);return n.scale.set(9e4,1,9e4),n.frustumCulled=!1,n}function Hp({renderer:i,scene:e,camera:t,sun:n,hemi:s,ciel:r}){let o=9,a=0,c=0,u=150+Math.random()*200,h=0,l=9,f=!0,d=new gr(i),m=new cs;m.add(r.userData.env);let x=(H,ie,ue,ye)=>H.set(st(ie[0],ue[0],ye),st(ie[1],ue[1],ye),st(ie[2],ue[2],ye)),g={sunI:3.5,hemiI:1.8,expo:1},p=new D,y=new D,_=new D;function v(H){if(H<5.6||H>18.4)return hs.set(.42,.72,.38).normalize();let ue=(Ve(H,6,18.1)-6)/12*Math.PI;return hs.set(Math.cos(ue),Math.max(.045,Math.sin(ue)*.95),.38).normalize()}function C(H){let ie=0;for(;ie<Cc.length-2&&Cc[ie+1][0]<=H;)ie++;let ue=Cc[ie],ye=Cc[ie+1],We=Ve((H-ue[0])/(ye[0]-ue[0]),0,1),ve=Qe=>st(ue[Qe],ye[Qe],We),Te=a;x(rt.Z.value,ue[1],ye[1],We),x(rt.M.value,ue[2],ye[2],We),x(rt.H.value,ue[3],ye[3],We),x(rt.S.value,ue[4],ye[4],We);let Ue=ve(5);x(p,ue[6],ye[6],We),x(y,ue[7],ye[7],We);let Fe=rt.M.value.dot(_.set(.25,.55,.2))*.55+rt.H.value.dot(_)*.35;_.set(Fe*.94,Fe,Fe*1.05),rt.Z.value.lerp(_,Te*.85),rt.M.value.lerp(_,Te*.8),rt.H.value.lerp(_,Te*.75),g.sunI=Ue*(1-Te*.86),g.hemiI=ve(8)*(1+Te*.12),g.expo=ve(9),Ne.nuit.value=Ve(ve(10)+Te*.18,0,1),Ne.air.value=ve(11)+Te*.0011,rt.gris.value=Te,rt.jour.value=Ve(p.y*ve(8)/1.12,.03,.8)*(1-.78*Ve(ve(10),0,1)),n.color.setRGB(rt.S.value.x,rt.S.value.y,rt.S.value.z),n.intensity=g.sunI,s.color.setRGB(p.x,p.y,p.z),s.groundColor.setRGB(y.x,y.y,y.z),s.intensity=g.hemiI;let Le=Ve(Ue/3.9,0,1);rt.S.value.multiplyScalar(Le*3*(1-Te*.8)),Ne.sunC.value.copy(rt.S.value).multiplyScalar(.5),rt.G.value.set(y.x,y.y,y.z).multiplyScalar(g.hemiI*.2),e.fog.color.setRGB(rt.H.value.x,rt.H.value.y,rt.H.value.z),i.toneMappingExposure=g.expo}let w=[[0,0],[5.7,0],[6.5,0],[8.5,0],[13,0],[16.9,0],[17.8,0],[18.5,0],[13,1],[21,1]],b=[];function R(){let H=o,ie=a;for(let[ue,ye]of w)a=ye,v(ue),C(ue),b.push(d.fromScene(m,0,.1,10).texture);a=ie,o=H,v(H),C(H),d.dispose()}function S(){if(!Je.matiere||!b.length){e.environment=null;return}let H=0,ie=1e9;w.forEach(([ue,ye],We)=>{let ve=Math.abs(ue-o);ve=Math.min(ve,24-ve)+Math.abs(ye-(a>.5?1:0))*30,ve<ie&&(ie=ve,H=We)}),e.environment=b[H]}let M=1400,T=new Float32Array(M*6),L=Zt(12);for(let H=0;H<M;H++){let ie=L()*24,ue=L()*14,ye=L()*24;T.set([ie,ue,ye,ie,ue,ye],H*6)}let N=new Float32Array(M*2);for(let H=0;H<M;H++)N[H*2+1]=1;let O=new ct;O.setAttribute("position",new ft(T,3)),O.setAttribute("e",new ft(N,1));let B=new vr(O,new qt({transparent:!0,depthWrite:!1,uniforms:{uT:Ot.time,uP:Ne.pluie,uH:rt.H,uSc:rt.S},vertexShader:"attribute float e;uniform float uT,uP;varying float vA;void main(){vec3 b=vec3(24.,14.,24.);vec3 q=position;q.y-=uT*(11.+fract(position.x*7.)*4.);q.x+=uT*1.6;vec3 o=cameraPosition-b*.5;q=o+mod(q-o,b);vA=(1.-e)*uP*smoothstep(12.,6.,length(q.xz-cameraPosition.xz));q+=vec3(-.09,.62,0.)*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:`uniform vec3 uH;varying float vA;void main(){gl_FragColor=vec4(uH*1.2+.06,vA*.5);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));B.frustumCulled=!1,B.visible=!1,B.renderOrder=6,e.add(B);let z=220,q=new Float32Array(z*3),k=new Float32Array(z*4),re=new Float32Array(z),pe=[];for(let H=0;H<z;H++)pe.push({t:9,d:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,s:1,g:0,c:[1,1,1],a:0});let de=0,be=new ct;be.setAttribute("position",new ft(q,3)),be.setAttribute("c",new ft(k,4)),be.setAttribute("s",new ft(re,1));let Pe=new oo(be,new qt({transparent:!0,depthWrite:!1,uniforms:{uH:rt.H,uS:rt.S,uE:Fs(800),uJ:rt.jour},vertexShader:"attribute vec4 c;attribute float s;uniform float uE;varying vec4 vC;void main(){vC=c;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(uE*s/max(.4,-m.z),220.);vC.a*=smoothstep(.5,2.,-m.z);}",fragmentShader:`uniform vec3 uH,uS;uniform float uJ;varying vec4 vC;void main(){vec2 q=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(q));gl_FragColor=vec4(vC.rgb*(uH*.7+uS*.22+.02),vC.a*a*a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));Pe.frustumCulled=!1,Pe.renderOrder=5,e.add(Pe);let X=(H,ie,ue,ye,We,ve,Te,Ue,Fe,Le,Qe)=>{let $e=pe[de=(de+1)%z];Object.assign($e,{t:0,d:Te,x:H,y:ie,z:ue,vx:ye,vy:We,vz:ve,s:Ue,g:Fe,c:Le,a:Qe})},oe=14,ce=new Mr;ce.setAttribute("position",new Ge([0,0,.32,-.95,0,-.05,0,0,-.2,0,0,.32,0,0,-.2,.95,0,-.05,0,.03,.42,-.07,0,-.1,.07,0,-.1,0,.02,-.1,-.12,0,-.45,.12,0,-.45],3));let J=new oi(new Float32Array(oe*4),4),_e=new oi(new Float32Array(oe),1);ce.setAttribute("b",J),ce.setAttribute("ca",_e),ce.instanceCount=oe;let we=new ot(ce,new qt({side:nn,uniforms:{uT:Ot.time,uH:rt.H,uJ:rt.jour,uAir:Ne.air},vertexShader:"attribute vec4 b;attribute float ca;uniform float uT;varying float vD,vB;void main(){vec3 q=position;float ph=uT*(6.+fract(ca*9.)*3.)+ca*20.;float bat=sin(ph)*.6*smoothstep(-.6,.5,sin(uT*.6+ca*9.))+.12;q.y+=abs(q.x)*bat;q.x*=1.-abs(bat)*.25;vB=abs(q.x);float C=cos(b.w),S=sin(b.w);q=vec3(q.x*C+q.z*S,q.y,-q.x*S+q.z*C)*.62;vec4 m=viewMatrix*vec4(b.xyz+q,1.);vD=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 uH;uniform float uJ,uAir;varying float vD,vB;void main(){gl_FragColor=vec4(mix(mix(vec3(.05,.045,.045),vec3(.11),vB)*max(uJ,.1),uH,1.-exp(-vD*uAir*3.)),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));we.frustumCulled=!1,e.add(we);let te=Array.from({length:oe},(H,ie)=>({r:14+L()*45,h:13+L()*22,w:(.12+L()*.14)*(L()<.5?-1:1),p:L()*7,cx:(L()-.5)*70,cz:(L()-.5)*70})),me=null,Y=0,K=null,I=new xi(64),fe=null;function Z(H){for(let ue of H)I.add(ue,ue[0],ue[2],ue[0],ue[2]);let ie=new ct;ie.setAttribute("position",new Ge(H.flatMap(ue=>[ue[0],ue[1],ue[2]]),3)),K=new oo(ie,new qt({transparent:!0,depthWrite:!1,blending:Qr,uniforms:{uNt:Ne.nuit,uE:Fs(800),uAir:Ne.air},vertexShader:"uniform float uE,uAir;varying float vA;void main(){vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uE*1.5/max(1.,-m.z),2.2,90.);vA=exp(m.z*uAir*1.5)*mix(.75,1.,smoothstep(300.,30.,-m.z));}",fragmentShader:`uniform float uNt;varying float vA;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);gl_FragColor=vec4(vec3(1.,.62,.28)*(smoothstep(.5,0.,d)*smoothstep(.5,0.,d)*.55+smoothstep(.12,.03,d)*2.6)*uNt*vA,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),K.frustumCulled=!1,K.renderOrder=4,e.add(K)}function Q(H){let ie=document.createElement("canvas");ie.width=64,ie.height=128;let ue=ie.getContext("2d");for(let ve of[20,44]){let Te=ue.createRadialGradient(ve,108,2,ve,80,58);Te.addColorStop(0,"rgba(255,240,205,.95)"),Te.addColorStop(.5,"rgba(255,225,170,.28)"),Te.addColorStop(1,"rgba(255,225,170,0)"),ue.fillStyle=Te,ue.fillRect(0,0,64,128)}let ye=new Ui(ie);ye.colorSpace=bt;let We=new ri({map:ye,transparent:!0,depthWrite:!1,blending:Qr,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-16});fe=new ai(new _n(4.6,11).rotateX(-Math.PI/2).rotateY(Math.PI).translate(0,.12,7),We,H),fe.frustumCulled=!1,fe.renderOrder=3,fe.count=0,e.add(fe)}let le=0,Re=0,Se=[],P=[],E=0,W=new Ye;function ne(H,{S:ie,traffic:ue,stalls:ye,h:We,onSlope:ve}){let Te=ie.mode==="ride";if(Je.moment==="cycle")Te&&(o=(o+H*24/Ry*(o>19||o<5?2:1))%24);else{let U=zp[Je.moment]-o;f?o=zp[Je.moment]:(U>12&&(U-=24),U<-12&&(U+=24),o=(o+Ve(U,-H*3,H*3)+24)%24)}Je.pluie&&Te?(u-=H,u<=0&&(c=c?0:1,u=c?55+Math.random()*50:260+Math.random()*260)):!Je.pluie&&!he&&(c=0),he&&(he-=H,c=1,he<=0&&(he=0,c=0)),a+=Ve(c-a,-H/14,H/9),h+=Ve((a>.4?1:0)-h,-H/70,H/12),Ne.pluie.value=ls(.35,.9,a),Ne.mouille.value=h,B.visible=Te&&Ne.pluie.value>.01,(f||Math.abs(o-l)>.035)&&(l=o,v(o),ne.pas=!0),C(o),ie.mode!=="load"&&S(),f=!1,Ne.temps.value=ie.t%1e3;let Ue=ie.x,Fe=ie.z,Le=i.getDrawingBufferSize(new Me).y/(2*Math.tan(t.fov*Math.PI/360));Pe.material.uniforms.uE.value=Le,K&&(K.material.uniforms.uE.value=Le,K.visible=Ne.nuit.value>.03);let Qe=Ne.nuit.value;if(Qe>.02&&(le-=H)<=0&&K){le=.2;let U=Ue+Math.sin(ie.a)*10,xe=Fe+Math.cos(ie.a)*10,$=[...I.near(U,xe,64)].map(Ee=>[Math.hypot(Ee[0]-U,Ee[2]-xe),Ee]).sort((Ee,Ce)=>Ee[0]-Ce[0]),ge=$[6]?$[6][0]:64;for(let Ee=0;Ee<6;Ee++){let Ce=Ne.lampes.value[Ee];$[Ee]?Ce.set($[Ee][1][0],$[Ee][1][1]-.15,$[Ee][1][2],5.5*ls(ge+.1,ge-14,$[Ee][0])||0):Ce.set(0,-999,0,0)}}if(Te?(Ne.phare.value.set(Ue+Math.sin(ie.a)*.75,ie.y+1,Fe+Math.cos(ie.a)*.75),Ne.phareD.value.set(Math.sin(ie.a-ie.st*.3),-.13+Math.sin(ie.pitch),Math.cos(ie.a-ie.st*.3)).normalize()):Ne.phare.value.y=-999,fe){let U=0;if(Qe>.25&&We<200)for(let xe of ue.cars)xe.R&&Math.hypot(xe.x-Ue,xe.z-Fe)<130&&U<fe.instanceMatrix.count&&fe.setMatrixAt(U++,ve(xe.x,xe.z,xe.a,.1));fe.count=U,fe.instanceMatrix.needsUpdate=!0,fe.material.color.setScalar(Qe*1.3)}let $e=Je.particules;if(Pe.visible=$e,we.visible=$e&&We<400&&a<.5,!$e)return;if((Re-=H)<=0&&(Re=1.2,Se=[],P=[],Te)){for(let U=0;U<6.28;U+=.2)for(let xe of[8,18,30,44]){let $=Ue+Math.cos(U)*xe,ge=Fe+Math.sin(U)*xe,Ee=Ze($,ge);Ee<.35&&Ee>-.5&&Se.push([$,ge])}if(ye){let U=0;for(let xe of ye.h.near(Ue,Fe,70))++U%9===0&&P.length<4&&P.push(xe)}}if(Te){let U=Math.abs(ie.v);if((ie.off||ie.road&&ie.road.s.c>=3)&&U>2&&h<.3&&Math.random()<H*U*3&&X(Ue-Math.sin(ie.a)*.6+(Math.random()-.5)*.3,ie.y+.05,Fe-Math.cos(ie.a)*.6,(Math.random()-.5)*.7,.35+Math.random()*.4,(Math.random()-.5)*.7,1.6,.35,1.1,[.95,.78,.58],.28),h>.5&&U>3&&Math.random()<H*U*4&&X(Ue+Math.sin(ie.a)*.6,ie.y+.05,Fe+Math.cos(ie.a)*.6,(Math.random()-.5)*1.8,1+Math.random(),(Math.random()-.5)*1.8,.5,.1,.2,[1,1.05,1.1],.4),Se.length&&Math.random()<H*7){let[$,ge]=Se[Math.random()*Se.length|0];for(let Ee=0;Ee<4;Ee++)X($+Math.random()*2-1,.15,ge+Math.random()*2-1,Math.random()-.5,1.1+Math.random()*1.5,Math.random()-.5,1.3,.4,.9,[1.2,1.25,1.3],.35)}for(let $ of P)Math.random()<H*3.2&&X($[0]+.5,$[1]+1.1,$[2]+.3,.25+Math.random()*.2,.75+Math.random()*.3,Math.random()*.2-.1,4.2,.28,.75,[.8,.8,.84],.17)}for(let U=0;U<z;U++){let xe=pe[U];xe.t+=H;let $=xe.t/xe.d;if($>=1){k[U*4+3]=0,re[U]=0;continue}xe.x+=(xe.vx+.25)*H,xe.z+=xe.vz*H,xe.y+=xe.vy*H,xe.d<1.5&&(xe.vy-=(xe.d<1?6:2.2)*H),q[U*3]=xe.x,q[U*3+1]=xe.y,q[U*3+2]=xe.z,re[U]=xe.s+xe.g*$,k[U*4]=xe.c[0],k[U*4+1]=xe.c[1],k[U*4+2]=xe.c[2],k[U*4+3]=xe.a*Math.min(1,$*6)*(1-$)}be.attributes.position.needsUpdate=be.attributes.c.needsUpdate=be.attributes.s.needsUpdate=!0,(me===null||Math.hypot(me-Ue,Y-Fe)>170)&&(me=Ue,Y=Fe),me=st(me,Ue,H*.05),Y=st(Y,Fe,H*.05);let yt=Math.max(0,Ze(me,Y));te.forEach((U,xe)=>{let $=U.p+ie.t*U.w,ge=me+U.cx+Math.cos($)*U.r,Ee=Y+U.cz+Math.sin($)*U.r;J.setXYZW(xe,ge,yt+U.h+Math.sin(ie.t*.3+xe)*2,Ee,Math.atan2(-Math.sin($)*U.w,Math.cos($)*U.w)),_e.setX(xe,U.p/7)}),J.needsUpdate=_e.needsUpdate=!0}let he=0;return{update:ne,preparer:R,poserLampes:Z,creerFaisceaux:Q,pleuvoir:()=>{he=75},cacher:[B,Pe,we],get heure(){return o},set heure(H){o=H},regler:(H,ie,ue)=>{o=H,ie!==void 0&&(a=ie,c=ie>.5?1:0,h=ue??ie,ie>.5?he=1e6:he=0)},get pluie(){return a}}}var hs,Fs,wo,rt,Cc,zp,Ry,Cy,Iy,kp=Pn(()=>{gi();us();Ir();gc();So();hs=new D(-.62,.6,.36).normalize(),Fs=i=>({value:i}),wo=(i=0,e=0,t=0)=>({value:new D(i,e,t)}),rt={Z:wo(),M:wo(),H:wo(),S:wo(),G:wo(),jour:Fs(1),gris:Fs(0),disque:Fs(1)},Cc=[[0,[.005,.009,.026],[.01,.018,.045],[.022,.032,.058],[.55,.68,1],.75,[.34,.44,.8],[.2,.21,.28],1,1.32,1,1e-4],[4.9,[.006,.012,.034],[.014,.022,.055],[.035,.04,.07],[.55,.68,1],.65,[.34,.44,.8],[.2,.21,.28],1,1.32,1,12e-5],[5.6,[.03,.06,.17],[.17,.18,.3],[.56,.33,.26],[1,.45,.25],0,[.5,.52,.78],[.26,.22,.22],.9,1.18,.7,16e-5],[6.4,[.06,.15,.4],[.33,.42,.56],[.9,.62,.42],[1,.56,.3],2.2,[.62,.7,.92],[.42,.34,.27],1.25,1.06,.08,17e-5],[8,[.08,.23,.53],[.3,.53,.77],[.64,.69,.7],[1,.8,.58],3.9,[.7,.82,.98],[.56,.48,.38],1.25,1.05,0,1e-4],[11,[.085,.25,.56],[.3,.56,.8],[.54,.65,.72],[1,.9,.75],4.3,[.7,.83,.98],[.6,.52,.4],1.35,1.02,0,7e-5],[15,[.085,.25,.56],[.3,.56,.8],[.55,.65,.715],[1,.84,.62],4.2,[.7,.83,.98],[.6,.52,.4],1.35,1.04,0,7e-5],[16.8,[.07,.2,.46],[.4,.5,.61],[.9,.7,.48],[1,.66,.36],3.9,[.7,.74,.9],[.56,.44,.32],1.2,1.08,0,11e-5],[17.7,[.05,.11,.3],[.5,.36,.37],[1.02,.5,.23],[1,.44,.18],2.5,[.68,.6,.76],[.46,.32,.25],1.15,1.1,.18,15e-5],[18.4,[.022,.045,.14],[.24,.15,.24],[.56,.24,.19],[1,.32,.14],0,[.48,.44,.74],[.24,.19,.21],.85,1.2,.72,15e-5],[19.3,[.006,.012,.034],[.014,.022,.055],[.04,.04,.075],[.55,.68,1],.65,[.34,.44,.8],[.2,.21,.28],1,1.32,1,11e-5],[24,[.005,.009,.026],[.01,.018,.045],[.022,.032,.058],[.55,.68,1],.75,[.34,.44,.8],[.2,.21,.28],1,1.32,1,1e-4]],zp={matin:7.2,jour:14.6,coucher:17.55,nuit:21},Ry=1440,Cy=i=>`varying vec3 d;uniform sampler2D uC;uniform float uT,uNt,uGr,uDi;uniform vec3 uS,uZ,uM,uH,uSc,uG;
float hs(vec3 p){p=fract(p*vec3(.1031,.1137,.0973));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
void main(){vec3 n=normalize(d);float h=max(n.y,0.);float s=max(dot(n,uS),0.);
vec3 hz=mix(uH,uH*vec3(1.25,.95,.8)+uSc*.04,pow(max(dot(normalize(vec3(n.x,0.,n.z)),normalize(vec3(uS.x,0.,uS.z))),0.),3.)*smoothstep(.75,.1,uS.y)*(1.-uNt));
vec3 c=mix(hz,uM,smoothstep(0.,.24,h));c=mix(c,uZ,smoothstep(.14,.9,h));
c+=uSc*(pow(s,7.)*.05+pow(s,60.)*.12)*(1.-uGr);
${i?"":`c+=uSc*mix(smoothstep(.99935,.9997,s)*12.,smoothstep(.99965,.9998,s)*5.,uNt)*uDi*(1.-uGr);
if(uNt>.05&&n.y>.02){vec3 q=n*170.,i=floor(q);float r=hs(i);vec3 o=fract(q)-.5;c+=vec3(.8,.9,1.)*step(.985,r)*smoothstep(.32,.0,length(o))*(.5+.5*sin(uT*2.+r*900.))*uNt*uNt*(1.-uGr)*smoothstep(.02,.25,n.y)*1.3;}`}
if(n.y>.015){vec2 q=n.xz/(n.y+.16);float a=texture2D(uC,q*.13+uT*.0009).a,b=texture2D(uC,q*.31-uT*.0006).a,e=texture2D(uC,(q+uS.xz*.12)*.13+uT*.0009).a;
 float k=smoothstep(mix(.25,-.35,uGr),mix(.95,.3,uGr),a*.75+b*.4)*smoothstep(.015,.16,n.y)*mix(.88,.97,uGr);
 float li=clamp(1.05-a*.55+(a-e)*.9+pow(s,4.)*.35,0.,1.);
 vec3 amb=mix(uM,uH,.5)*.9,lum=amb*.75+uSc*.26;vec3 nu=mix(amb*.78,lum,li);nu=mix(nu,amb*mix(.75,1.02,li),uGr);nu+=uSc*pow(s,12.)*.3*(1.-k)*(1.-uGr);c=mix(c,nu,k);}
${i?"c=mix(uG,c,smoothstep(-.1,.02,n.y));":""}
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,Iy="varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}"});function Wp(i){let e=Pc.find(t=>t.id===i);e&&(Bt={...Bt,id:e.id,nom:e.court||e.nom,lat:e.lat,lon:e.lon,tz:e.tz,methode:Bt.choisi&&Bt.methodeChoisie?Bt.methode:e.m,geo:!1,choisi:!0},Lc())}function Xp(i,e){let t="UTC";try{t=Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{}Bt={...Bt,id:"geo",nom:"ta position",lat:Math.round(i*100)/100,lon:Math.round(e*100)/100,tz:t,methode:Bt.methodeChoisie?Bt.methode:Math.abs(i)>35?"12":"18",geo:!0,choisi:!0},Lc()}function qp(i){zs[i]&&(Bt.methode=i,Bt.methodeChoisie=!0,Lc())}function Yp(i,e){i in Bt.adj&&(Bt.adj[i]=Math.max(-30,Math.min(30,Bt.adj[i]+e)),Lc())}function Uy(i){let e=i-2451545,t=To(357.529+.98560028*e,360),n=To(280.459+.98564736*e,360),s=To(n+1.915*Math.sin(li(t))+.02*Math.sin(li(2*t)),360),r=23.439-36e-8*e,o=To(Ic(Math.atan2(Math.cos(li(r))*Math.sin(li(s)),Math.cos(li(s))))/15,24);return{dec:Ic(Math.asin(Math.sin(li(r))*Math.sin(li(s)))),eqt:n/15-o}}function Ch(i,e){let t=Vp[i]||(Vp[i]=new Intl.DateTimeFormat("en-US",{timeZone:i,hourCycle:"h23",weekday:"short",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})),n={};for(let s of t.formatToParts(new Date(e)))n[s.type]=s.value;return n}function Ny(i,e){let t=Ch(i,e);return Math.round((Date.UTC(+t.year,+t.month-1,+t.day,+t.hour%24,+t.minute,+t.second)-Math.floor(e/1e3)*1e3)/6e4)}function Fy(i,e,t,n,s){let r=zs[n.methode]||zs[18],o=n.lat,a=i,c=e;c<=2&&(a--,c+=12);let u=Math.floor(a/100),h=2-u+Math.floor(u/4),l=Math.floor(365.25*(a+4716))+Math.floor(30.6001*(c+1))+t+h-1524.5-n.lon/360,f=w=>Uy(l+w/24),d=To(12-f(12).eqt,24)+s-n.lon/15,m=(w,b)=>{let R=li(f(b).dec),S=li(o);return Ic(Math.acos((-Math.sin(li(w))-Math.sin(R)*Math.sin(S))/(Math.cos(R)*Math.cos(S))))/15},x=w=>{let b=f(w).dec,R=-Ic(Math.atan(1/(1+Math.tan(li(Math.abs(o-b))))));return m(R,w)},g=d-m(.833,6),p=d+m(.833,18),y=d-m(r.f,5),_=d+m(r.i,19.5),v=24-(p-g);(!isFinite(y)||g-y>r.f/60*v)&&(y=g-r.f/60*v),(!isFinite(_)||_-p>r.i/60*v)&&(_=p+r.i/60*v);let C=n.adj||{};return{fajr:y+(C.fajr||0)/60,dhuhr:d+(1+(C.dhuhr||0))/60,asr:d+x(15.5)+(C.asr||0)/60,maghrib:p+(1+(C.maghrib||0))/60,isha:_+(C.isha||0)/60,lever:g,coucher:p}}function $p(i=Date.now(),e=Bt){let t=[];for(let n of[-1,0,1]){let s=Ch(e.tz,i+n*864e5),r=+s.year,o=+s.month,a=+s.day,c=s.weekday==="Fri",u=Ny(e.tz,Date.UTC(r,o-1,a,12)),h=Fy(r,o,a,e,u/60),l=Date.UTC(r,o-1,a)-u*6e4;for(let f in Pr){let d=l+Math.round(h[f]*60)*6e4,m=f==="dhuhr"&&c?Ly:Py[f];t.push({n:f,nom:f==="dhuhr"&&c?"Jumu\u2019a":Pr[f],debut:d,fin:d+m*6e4})}}return t.sort((n,s)=>n.debut-s.debut)}function Zp(i=Date.now(),e=Bt){if(!e.choisi)return null;for(let t of $p(i,e)){if(i>=t.debut&&i<t.fin)return{ferme:t};if(i>=t.debut-Dy*6e4&&i<t.debut)return{bientot:t}}return null}var Pr,Pc,zs,Py,Ly,Dy,Gp,Rh,Bt,Lc,Ao,Ro,li,Ic,To,Vp,Jp,Lr,Ih=Pn(()=>{Pr={fajr:"Fajr",dhuhr:"Dhuhr",asr:"Asr",maghrib:"Maghrib",isha:"Isha"},Pc=[{id:"moroni",nom:"Moroni",lat:-11.7037,lon:43.2516,tz:"Indian/Comoro",m:"18"},{id:"mutsamudu",nom:"Mutsamudu",lat:-12.1675,lon:44.3994,tz:"Indian/Comoro",m:"18"},{id:"fomboni",nom:"Fomboni",lat:-12.28,lon:43.7425,tz:"Indian/Comoro",m:"18"},{id:"mamoudzou",nom:"Mamoudzou",lat:-12.7806,lon:45.2278,tz:"Indian/Mayotte",m:"18"},{id:"reunion",nom:"La R\xE9union (Saint-Denis)",court:"La R\xE9union",lat:-20.8823,lon:55.4504,tz:"Indian/Reunion",m:"18"},{id:"toulouse",nom:"Toulouse",lat:43.6047,lon:1.4442,tz:"Europe/Paris",m:"12"},{id:"marseille",nom:"Marseille",lat:43.2965,lon:5.3698,tz:"Europe/Paris",m:"12"},{id:"lyon",nom:"Lyon",lat:45.764,lon:4.8357,tz:"Europe/Paris",m:"12"},{id:"paris",nom:"Paris",lat:48.8566,lon:2.3522,tz:"Europe/Paris",m:"12"},{id:"dunkerque",nom:"Dunkerque",lat:51.0343,lon:2.3768,tz:"Europe/Paris",m:"12"}],zs={18:{f:18,i:17,nom:"18\xB0 / 17\xB0",info:"Ligue islamique mondiale, courant aux Comores"},15:{f:15,i:15,nom:"15\xB0 / 15\xB0",info:"Interm\xE9diaire"},12:{f:12,i:12,nom:"12\xB0 / 12\xB0",info:"Courant dans les mosqu\xE9es de France"}},Py={fajr:30,dhuhr:30,asr:30,maghrib:25,isha:30},Ly=75,Dy=10,Gp="mv_lieu",Rh=()=>({...Pc[0],methode:"18",adj:{fajr:0,dhuhr:0,asr:0,maghrib:0,isha:0},choisi:!1}),Bt=(()=>{try{let i=JSON.parse(localStorage.getItem(Gp));if(i&&isFinite(i.lat)&&isFinite(i.lon)&&i.tz)return{...Rh(),...i,adj:{...Rh().adj,...i.adj}}}catch{}return Rh()})(),Lc=()=>{try{localStorage.setItem(Gp,JSON.stringify(Bt))}catch{}},Ao=()=>Bt;Ro=(i=Bt)=>i.geo?"heure locale":`heure de ${i.nom}`,li=i=>i*Math.PI/180,Ic=i=>i*180/Math.PI,To=(i,e)=>(i-=e*Math.floor(i/e),i<0?i+e:i);Vp={};Jp=(i=Date.now(),e=Bt)=>$p(i,e).find(t=>t.debut>i),Lr=(i,e=Bt)=>{let t=Ch(e.tz,i);return+t.hour%24+" h "+t.minute}});function Lh(i){Ph=i||null,Co(),Io("#lieu").hidden=!1}function zy(){Io("#lieu").hidden=!0,Ph&&Ph()}function Co(){let i=Io("#lieu");i.innerHTML="";let e=Ao(),t=Gt("div",{className:"lieu-in"});t.append(Gt("h2",{textContent:"O\xF9 es-tu ?"}),Gt("p",{textContent:"Le jeu fait une pause pendant chaque pri\xE8re, \xE0 l\u2019heure de ton lieu. Une bande jaune te pr\xE9vient 10 minutes avant."}));let n=Gt("p",{className:"lieu-msg"}),s=Gt("button",{className:"lieu-geo",textContent:"Utiliser ma position"});s.onclick=()=>{if(!navigator.geolocation){n.textContent="Ton appareil ne donne pas sa position. Choisis une ville.";return}n.textContent="Recherche de ta position\u2026",navigator.geolocation.getCurrentPosition(o=>{Xp(o.coords.latitude,o.coords.longitude),Co()},()=>{n.textContent="Position refus\xE9e ou introuvable. Choisis une ville dans la liste."},{timeout:12e3,maximumAge:36e5})},t.append(s,Gt("small",{textContent:"Ta position reste sur ton appareil. Elle n\u2019est envoy\xE9e nulle part."}),n);let r=Gt("div",{className:"lieu-villes"});for(let o of Pc){let a=Gt("button",{textContent:o.nom});e.choisi&&e.id===o.id&&(a.className="on"),a.onclick=()=>{Wp(o.id),Co()},r.append(a)}if(t.append(r),e.choisi){let o=Jp();t.append(Gt("p",{className:"lieu-etat",textContent:`Lieu : ${e.geo?"ta position":e.nom}. Prochaine pri\xE8re : ${o.nom} \xE0 ${Lr(o.debut)} (${Ro()}).`}));let a=Gt("details");a.append(Gt("summary",{textContent:"R\xE9gler les horaires sur ta mosqu\xE9e"}),Gt("p",{textContent:"Les horaires changent un peu selon les mosqu\xE9es. Choisis la m\xE9thode, puis avance ou recule chaque pri\xE8re de quelques minutes."}));let c=Gt("div",{className:"lieu-meth"});for(let h in zs){let l=Gt("button",{textContent:zs[h].nom,title:zs[h].info});e.methode===h&&(l.className="on"),l.onclick=()=>{qp(h),Co(),Io("#lieu details").open=!0},c.append(l)}a.append(c,Gt("small",{textContent:"18\xB0/17\xB0 : Comores. 12\xB0/12\xB0 : beaucoup de mosqu\xE9es de France."}));let u=Gt("div",{className:"lieu-adj"});for(let h in Pr){let l=e.adj[h]||0,f=(d,m)=>{let x=Gt("button",{textContent:d,ariaLabel:`${d==="\u2212"?"Reculer":"Avancer"} ${Pr[h]} d\u2019une minute`});return x.onclick=()=>{Yp(h,m),Co(),Io("#lieu details").open=!0},x};u.append(Gt("span",{textContent:Pr[h]}),f("\u2212",-1),Gt("b",{textContent:(l>0?"+":"")+l+" min"}),f("+",1))}a.append(u),t.append(a),t.append(Gt("button",{className:"lieu-ok",textContent:"C\u2019est bon",onclick:zy}))}i.append(t)}var Io,Gt,Ph,Kp,jp=Pn(()=>{Ih();Io=i=>document.querySelector(i),Gt=(i,e={},...t)=>{let n=Object.assign(document.createElement(i),e);return n.append(...t),n},Ph=null;Kp=()=>!Ao().choisi});function Qp(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),c={},u={},h=[],l=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let y=0,_=a.length;y<_;y++){let v=a[y],C=i.attributes[v];c[v]=new C.constructor(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);let w=i.morphAttributes[v];w&&(u[v]||(u[v]=[]),w.forEach((b,R)=>{let S=new b.array.constructor(b.count*b.itemSize);u[v][R]=new b.constructor(S,b.itemSize,b.normalized)}))}let d=e*.5,m=Math.log10(1/e),x=Math.pow(10,m),g=d*x;for(let y=0;y<r;y++){let _=n?n.getX(y):y,v="";for(let C=0,w=a.length;C<w;C++){let b=a[C],R=i.getAttribute(b),S=R.itemSize;for(let M=0;M<S;M++)v+=`${~~(R[l[M]](_)*x+g)},`}if(v in t)h.push(t[v]);else{for(let C=0,w=a.length;C<w;C++){let b=a[C],R=i.getAttribute(b),S=i.morphAttributes[b],M=R.itemSize,T=c[b],L=u[b];for(let N=0;N<M;N++){let O=l[N],B=f[N];if(T[B](o,R[O](_)),S)for(let z=0,q=S.length;z<q;z++)L[z][B](o,S[z][O](_))}}t[v]=o,h.push(o),o++}}let p=i.clone();for(let y in i.attributes){let _=c[y];if(p.setAttribute(y,new _.constructor(_.array.slice(0,o*_.itemSize),_.itemSize,_.normalized)),y in u)for(let v=0;v<u[y].length;v++){let C=u[y][v];p.morphAttributes[y][v]=new C.constructor(C.array.slice(0,o*C.itemSize),C.itemSize,C.normalized)}}return p.setIndex(h),p}var em=Pn(()=>{});function tm(i,e,t,n,s=.05){let r=new As;r.moveTo(...i[0]);for(let c=1;c<i.length;c++)r.lineTo(...i[c]);let o=i[0][1];for(let c of[...t].sort((u,h)=>h-u))r.lineTo(c+n,o),r.absarc(c,o-.02,n,0,Math.PI,!1),r.lineTo(c-n,o);r.closePath();let a=new _r(r,{depth:e-s*2,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelOffset:-s,bevelSegments:2,curveSegments:7});return a.rotateY(-Math.PI/2),a.translate(e/2-s,0,0),a}function Oy(i,e,t,n,s=1){let r=i.attributes.position;for(let o=0;o<r.count;o++){let a=Ve((r.getY(o)-e)/(t-e),0,1);r.setX(o,r.getX(o)*st(1,n,a))}return i.computeVertexNormals(),i}function By(i,e,t,n,s=.2){i.piece(Sn(n,n,s,16),"#19191a",ae(e,n,t,0,0,Math.PI/2)),i.piece(Sn(n*.62,n*.62,s+.015,12),"#a9abad",ae(e,n,t,0,0,Math.PI/2),Ft.chrome),i.piece(Sn(n*.2,n*.2,s+.04,8),"#55585b",ae(e,n,t,0,0,Math.PI/2))}function ki(i){let e=new Tt,t="#ffffff",n="#15191d",s="#26282b",r="#c4c8cb",o={berline:{w:1.66,r:.31,ax:[-1.27,1.27],bas:[[-2.05,.34],[-2.1,.62],[-2.04,.9],[-1.2,.95],[.72,.93],[1.7,.84],[2.03,.7],[2.08,.5],[2.02,.34]],cab:[[-1.55,.92],[-.95,1.4],[.28,1.42],[.98,.92]],kp:.8},citadine:{w:1.55,r:.29,ax:[-1.12,1.15],bas:[[-1.72,.33],[-1.78,.6],[-1.72,.94],[-.6,.96],[.7,.95],[1.45,.87],[1.72,.72],[1.76,.5],[1.7,.33]],cab:[[-1.7,.93],[-1.42,1.46],[.2,1.48],[.82,.93]],kp:.83},minibus:{w:1.72,r:.32,ax:[-1.35,1.45],bas:[[-2.2,.36],[-2.24,.7],[-2.2,1.12],[1.55,1.12],[1.98,1.05],[2.16,.8],[2.18,.55],[2.12,.36]],cab:[[-2.2,1.1],[-2.12,1.93],[.98,1.95],[1.3,1.86],[1.92,1.1]],kp:.87},pickup:{w:1.74,r:.37,ax:[-1.4,1.42],bas:[[-2.35,.46],[-2.38,1.06],[-.5,1.08],[-.48,1.05],[.95,1.06],[2.1,.98],[2.3,.82],[2.32,.6],[2.26,.46]],cab:[[-.52,1.04],[-.42,1.66],[.42,1.68],[1.08,1.04]],kp:.82}}[i];e.piece(tm(o.bas,o.w,o.ax,o.r+.07),t,null,Ft.peinture);let a=o.cab,c=a[0][1],u=Math.max(...a.map(b=>b[1])),h=o.w-.12;e.piece(Oy(tm(a,h,[],0,.03),c,u,o.kp),n,null,Ft.verre);let l=a.slice(1,-1),f=l[0][0],d=l[l.length-1][0],m=new xt(h*o.kp+.02,.05,d-f+.1,1,1,1);e.piece(m,t,ae(0,u+.012,(f+d)/2),Ft.peinture);let x=(b,R,S)=>{for(let M of[-1,1]){let T=M*(h/2+.004),L=M*(h*o.kp/2+.006),N=Math.hypot(R[0]-b[0],R[1]-b[1],L-T),O=Nt(.035,N,S),B=new Ye().lookAt(new D,new D(0,0,1),new D(0,1,0)),z=new D(L-T,R[1]-b[1],R[0]-b[0]).normalize(),q=new sn().setFromUnitVectors(new D(0,1,0),z);B.compose(new D((T+L)/2,(b[1]+R[1])/2,(b[0]+R[0])/2),q,new D(1,1,1)),e.piece(O,t,B,Ft.peinture)}},g=a[1],p=a[a.length-1],y=a[a.length-2];x(a[0],g,.09),x(p,y,.07);let _=(f+d)/2-.05;if(x([_,c],[_,u],.08),i==="minibus"&&(x([_-1,c],[_-1,u],.07),x([_+.95,c],[_+.95,u],.07)),i==="pickup"){e.piece(Nt(o.w-.26,.02,1.68),s,ae(0,1.085,-1.42));for(let b of[-1,1])e.piece(Nt(.05,.05,1.75),r,ae(b*(o.w/2-.1),1.14,-1.42),Ft.chrome)}if(i==="minibus"){e.piece(Nt(1.2,.05,2.2),"#7d8083",ae(0,u+.09,-.7));for(let b of[-1.7,-.7,.3])e.piece(Nt(1.3,.04,.05),r,ae(0,u+.13,b),Ft.chrome)}let v=Math.max(...o.bas.map(b=>b[0])),C=Math.min(...o.bas.map(b=>b[0])),w=o.bas[0][1]+.33;for(let b of[-1,1]){e.piece(Sn(.095,.095,.05,12),"#fff4d6",ae(b*(o.w/2-.24),w+.03,v-.02,Math.PI/2),Ft.phare),e.piece(Sn(.115,.115,.03,12),r,ae(b*(o.w/2-.24),w+.03,v-.03,Math.PI/2),Ft.chrome),e.piece(Nt(.12,.22,.04),"#c1170f",ae(b*(o.w/2-.13),w+.12,C+.02),Ft.feu),e.piece(Nt(.16,.1,.07),s,ae(b*(o.w/2+.06),c+.1,p[0]-.14)),e.piece(Nt(.02,.03,.16),r,ae(b*(o.w/2+.004),c-.13,-.12),Ft.chrome),e.piece(Nt(.012,.42,.012),"#3a3d40",ae(b*(o.w/2+.001),c-.26,.42));for(let R of o.ax)By(e,b*(o.w/2-.12),R,o.r)}return e.piece(Nt(o.w-.5,.13,.04),s,ae(0,w+.02,v-.005)),e.piece(Nt(o.w+.03,.13,.14),i==="berline"?r:s,ae(0,o.bas[0][1]+.06,v-.01),i==="berline"?Ft.chrome:.99),e.piece(Nt(o.w+.03,.13,.14),i==="berline"?r:s,ae(0,o.bas[0][1]+.06,C+.01),i==="berline"?Ft.chrome:.99),e.piece(Nt(.46,.1,.02),"#f4f4ee",ae(0,o.bas[0][1]+.09,v+.065)),e.piece(Nt(.46,.1,.02),"#f0c93a",ae(0,o.bas[0][1]+.09,C-.065)),e.piece(Nt(o.w-.3,.12,v-C-.6),"#0d0d0e",ae(0,o.bas[0][1]-.04,0)),e.geo()}function Dc(i,e,t=.66,n=0){let s=new lo(i.map(c=>new Me(c[0],c[1])),e),r=s.attributes.position,o=i[0][1],a=i[i.length-1][1];for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getY(c),l=r.getZ(c),f=Math.atan2(u,l),d=1+n*Math.sin(f*7)*Ve(1-(h-o)/(a-o)*1.5,0,1);r.setXYZ(c,u*d,h,l*d*t)}return s.computeVertexNormals(),s}function im(){let i=new Tt;for(let e of[-1,1]){let t=e>0?2:1,n=t+4;i.piece(new Yn(.078,.32,3,9),"#2b3a55",ae(e*.088,.68,0),.99,t),i.piece(new Yn(.058,.32,3,8),"#2b3a55",ae(e*.088,.27,0),.99,n),i.piece(Nt(.085,.065,.25),"#d9d6cf",ae(e*.088,.035,.045),.99,n),nm(i,e,"#ffffff",!1,.225)}return i.piece(Dc([[.001,.82],[.15,.84],[.158,.98],[.165,1.12],[.195,1.3],[.185,1.41],[.09,1.475],[.05,1.49]],12,.6),"#ffffff",null),Dh(i,1.62),i.piece(Po(.108,12,8,0,7,0,1.45),"#15100d",ae(0,1.635,-.012,-.18,0,0,[.9,1.12,1.02])),i.geo()}function sm(){let i=new Tt;for(let e of[-1,1]){let t=e>0?2:1;i.piece(new Yn(.045,.3,2,6),Dr,ae(e*.09,.24,0),.99,t+4),i.piece(Nt(.09,.045,.25),"#4a3220",ae(e*.09,.03,.045),.99,t+4),nm(i,e,"#ffffff",!0,.235,1.42,1.25)}return i.piece(Dc([[.255,.15],[.25,.17],[.225,.5],[.2,.85],[.195,1.1],[.21,1.3],[.195,1.42],[.1,1.49],[.055,1.51]],16,.66,.06),"#ffffff",null,.99,7),Dh(i,1.64),i.piece(Sn(.098,.104,.1,14),"#f3ead2",ae(0,1.735,-.004),Ft.tissu),i.piece(Sn(.098,.098,.006,14),"#efe4c8",ae(0,1.787,-.004)),i.geo()}function rm(i){for(let e of[-1,1]){let t=e>0?2:1;i.piece(Nt(.08,.045,.23),"#5a3a26",ae(e*.08,.03,.05),.99,t+4),i.piece(Po(.042,8,6),Dr,ae(e*.27,.88,.1,0,0,0,[.7,1.15,.9]),.99,e>0?4:3),i.piece(new Yn(.05,.2,3,7),"#ffffff",ae(e*.262,1.03,.06,-.25),Ft.tissu,e>0?4:3)}i.piece(Dc([[.29,.07],[.285,.09],[.25,.45],[.215,.8],[.2,1],[.215,1.2]],16,.72,.07),"#ffffff",null,Ft.tissu,7),i.piece(Dc([[.3,.92],[.295,.94],[.27,1.12],[.24,1.3],[.17,1.44],[.105,1.5]],16,.74,.05),"#ffffff",null,Ft.tissu),Dh(i,1.58),i.piece(Po(.135,16,12),"#ffffff",ae(0,1.585,-.035,0,0,0,[.95,1.13,1]),Ft.tissu),i.piece(Sn(.09,.16,.14,12),"#ffffff",ae(0,1.45,-.015),Ft.tissu)}function om(){let i=new Tt;return rm(i),i.geo()}function am(){let i=new Tt;rm(i),i.piece(Sn(.27,.19,.13,16),"#c9542c",ae(0,1.815,-.02)),i.piece(Sn(.05,.09,.05,10),"#e8dcc0",ae(0,1.745,-.02));let e=["#e3a22c","#f0cf3a","#7aa336","#d8602a"];for(let t=0;t<9;t++)i.piece(new yn(.075,1),e[t%4],ae(Math.cos(t*2.4)*(t?.13:0),1.89,Math.sin(t*2.4)*(t?.13:0)-.02));return i.geo()}function cm(){let i=new Tt,e=new xt(3.6,1.9,12,1,2,10).toNonIndexed(),t=e.attributes.position;for(let o=0;o<t.count;o++){let a=t.getZ(o)/6,c=t.getY(o),u=(a>0?1-a*a*.96:1-a*a*.3)*(c<-.5?.45:c<.2?.86:1);t.setX(o,t.getX(o)*u),c>.5&&t.setY(o,c+Math.max(0,a)**2*1.25+Math.max(0,-a)**2*.7)}e.computeVertexNormals(),i.piece(e,"#6e4a2c",ae(0,.45,0)),i.piece(Nt(2.7,.06,8.6),"#8b6a45",ae(0,1.18,-.4)),i.piece(Sn(.09,.13,8.5,8),"#7b5a38",ae(0,5.2,.7,.06)),i.piece(Sn(.05,.07,10.5,7),"#7b5a38",ae(0,6.7,.9,.85));let n=new ct,s=[0,10.1,-3,0,3.6,4.6,0,1.9,-3.9],r=[];for(let o=0;o<2;o++)for(let a of o?[0,2,1]:[0,1,2])r.push(s[a*3]+(o?-.02:.02),s[a*3+1],s[a*3+2]);return n.setAttribute("position",new Ge(r,3)),n.computeVertexNormals(),i.piece(n,"#efe6cf",null),i.piece(Nt(1.6,1,1.8),"#7f5a37",ae(0,1.6,-4)),i.geo()}function lm(){let i=new Tt;return i.piece(Sn(.05,.09,6.6,8),"#8d9296",ae(0,3.3,0),Ft.chrome),i.piece(Sn(.035,.04,1.5,6),"#8d9296",ae(0,6.6,.66,Math.PI/2-.12),Ft.chrome),i.piece(Nt(.24,.09,.62),"#62676b",ae(0,6.72,1.5)),i.piece(Nt(.18,.03,.5),"#ffe2ae",ae(0,6.665,1.5),Ft.ampoule),i.geo()}var Ft,Tt,ae,Nt,Sn,Po,Dr,nm,Dh,um=Pn(()=>{gi();us();Ft={phare:-9,feu:-8,ampoule:-7,tissu:-6,verre:-5,peinture:-4,chrome:-3},Tt=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}add(e,t,n,s){e=e.index?e.toNonIndexed():e,n&&e.applyMatrix4(n);let r=new qe(t),o=e.attributes.position,a=e.attributes.normal,c=e.attributes.uv;for(let u=0;u<o.count;u++){this.p.push(o.getX(u),o.getY(u),o.getZ(u)),this.n.push(a.getX(u),a.getY(u),a.getZ(u));let h=s?st(s,1,Ve(a.getY(u)*.5+.5,0,1)):1;this.c.push(r.r*h,r.g*h,r.b*h),this.u.push(c?c.getX(u):.99,c?c.getY(u):.01)}return this}piece(e,t,n,s=.99,r=-1){let o=this.u.length;this.add(e,t,n);for(let a=o;a<this.u.length;a+=2)this.u[a]=s,this.u[a+1]=r<0?.01:10+r;return this}geo(){let e=new ct;return e.setAttribute("position",new Ge(this.p,3)),e.setAttribute("normal",new Ge(this.n,3)),e.setAttribute("color",new Ge(this.c,3)),e.setAttribute("uv",new Ge(this.u,2)),e}},ae=(i,e,t,n=0,s=0,r=0,o=1)=>new Ye().compose(new D(i,e,t),new sn().setFromEuler(new Xt(n,s,r,"YXZ")),Array.isArray(o)?new D(...o):new D(o,o,o)),Nt=(i,e,t)=>new xt(i,e,t),Sn=(i,e,t,n=6)=>new kt(i,e,t,n,1),Po=(i,e=10,t=8,...n)=>new zn(i,e,t,...n);Dr="#7a5038";nm=(i,e,t,n,s=.24,r=1.4,o=1)=>{let a=e>0?4:3;i.piece(new Yn(.047*o,.23,3,8),t,ae(e*s,r-.15,0,0,0,e*.12),.99,a),i.piece(new Yn(n?.05*o:.034,.22,3,8),n?t:Dr,ae(e*(s+.035),r-.4,.045,-.32),.99,a),i.piece(Po(.042,8,6),Dr,ae(e*(s+.035),r-.56,.1,0,0,0,[.7,1.15,.9]),.99,a)},Dh=(i,e=1.6)=>{i.piece(Sn(.052,.058,.12,8),Dr,ae(0,e-.13,0)),i.piece(Po(.102,14,11),Dr,ae(0,e,.008,0,0,0,[.86,1.14,.98]))}});function Hy(i,e,t,n,s,r,o,a){for(let c=0;c<s;c++){let u=c/s,h=(c+1)/s,l=t*u*u,f=t*h*h,d=e/s;i.add(Vi(st(r,o,h),st(r,o,u),d*1.04,n).toNonIndexed(),a,ae((l+f)/2,e*(u+h)/2,0,0,0,-Math.atan2(f-l,d)))}i.u.fill(-1)}function mm(i,e,t,n,s,r,o,a,c,u){let h=[],l=0,f=0,d=o;for(let p=0;p<=s;p++)h.push([l,f,d]),l+=Math.cos(d)*n/s,f+=Math.sin(d)*n/s,d-=a/s;let m=Math.cos(r),x=Math.sin(r),g=(p,y)=>{let[_,v]=h[p],C=v-Math.abs(y)*c*.32;return[t+_*m-y*c*x,e+C,_*x+y*c*m]};for(let p=0;p<s;p++)for(let y of[-1,1]){let _=[[g(p,0),p/s,.5],[g(p+1,0),(p+1)/s,.5],[g(p+1,y),(p+1)/s,.5+y*.5],[g(p,y),p/s,.5+y*.5]];for(let v of[0,1,2,0,2,3]){let[C,w,b]=_[v];i.p.push(...C),i.n.push(m*.25,.95,x*.25);let R=u?.75+.3*w:.6;i.c.push(R,R,R*.95),i.u.push(u?w*.5:-2,b)}}}function ky(i){let e=new Tt;Hy(e,8.5,1.1,i?6:3,i?6:2,.24,.13,"#8b7a64");let t=i?13:6;for(let n=0;n<t;n++)mm(e,8.5,1.1,3.7+n%3*.4,i?5:2,n*2.399,.75-n/t*1.05,1.35,i?.95:.7,i);if(i)for(let n=0;n<5;n++)e.add(new yn(.16,0),"#7a8a2c",ae(1.1+Math.cos(n*1.3)*.25,8.25,Math.sin(n*1.3)*.25));if(i)for(let n=e.u.length-300*2;n<e.u.length;n++)e.u[n]=-1;return e.geo()}function Vy(i){let e=new Tt;if(e.add(Vi(.16,.3,3.2,i?6:3).toNonIndexed(),"#6b5844",ae(0,1.6,0)),i)for(let s=0;s<3;s++)e.add(Vi(.07,.14,2.4,4).toNonIndexed(),"#6b5844",ae(Math.cos(s*2.1)*.7,3.6,Math.sin(s*2.1)*.7,Math.sin(s*2.1)*.6,0,-Math.cos(s*2.1)*.6));e.u.fill(-1);let t=Zt(3),n=[[0,5.7,0,2.3],[1.5,4.9,.6,1.7],[-1.4,5,.8,1.75],[.2,4.7,-1.6,1.7],[-.5,6.8,.2,1.4]];if(i)for(let[s,r,o,a]of n)for(let c=0;c<7;c++){let u=t()*7,h=(t()-.3)*1.5,l=Math.cos(u)*Math.cos(h),f=Math.sin(h),d=Math.sin(u)*Math.cos(h),m=new _n(a*1.75,a*1.75),x=e.p.length/3;e.add(m,"#fff",ae(s+l*a*.45,r+f*a*.45,o+d*a*.45,-h*.7+t()*.5,Math.atan2(l,d),t()*6));for(let g=x;g<e.p.length/3;g++){let p=e.p[g*3]-0,y=e.p[g*3+1]-4.6,_=e.p[g*3+2],v=Math.hypot(p,y,_);e.n[g*3]=p/v,e.n[g*3+1]=y/v,e.n[g*3+2]=_/v;let C=Ve(.42+(e.p[g*3+1]-3)*.13,.4,1);e.c[g*3]=e.c[g*3+1]=e.c[g*3+2]=C,e.u[g*2]=.5+e.u[g*2]*.5}}else for(let[s,r,o,a]of[[0,5.5,0,2.9]]){let c=e.p.length/3;e.add(new yn(a,0),"#fff",ae(s,r,o,0,0,0,[1,.75,1]),.45);for(let u=c;u<e.p.length/3;u++)e.u[u*2]=-2}return e.geo()}function Gy(i){let e=new Tt;e.add(Vi(.1,.17,2,i?5:3).toNonIndexed(),"#8b9a52",ae(0,1,0)),e.u.fill(-1);let t=i?8:4;for(let n=0;n<t;n++){let s=e.u.length;mm(e,1.9,0,2.3,i?4:2,n*2.4,1.15-n%4*.28,1.9,.36,i);for(let r=s;r<e.u.length;r+=2)e.u[r]=-3}return e.geo()}function Wy(i){let e=new Tt,t=Zt(8);if(i)for(let n=0;n<7;n++){let s=n*2.4,r=e.p.length/3;e.add(new _n(1.7,1.5),"#fff",ae(Math.cos(s)*.35,.62,Math.sin(s)*.35,-.35,s,t()));for(let o=r;o<e.p.length/3;o++){e.n[o*3]=0,e.n[o*3+1]=1,e.n[o*3+2]=0;let a=Ve(.5+e.p[o*3+1]*.4,.45,1);e.c[o*3]=e.c[o*3+1]=e.c[o*3+2]=a,e.u[o*2]=.5+e.u[o*2]*.5}}else e.add(new yn(.9,0),"#fff",ae(0,.55,0,0,0,0,[1,.7,1]),.5),e.u.fill(-2);return e.geo()}function gm(i,e){let t=Zt(i*92821^e*68917),n=i*Wt,s=e*Wt,r=ph(n+Wt/2,s+Wt/2),o=[],a=[150,150,210,60,30][r]*1.5;for(let c=0;c<a;c++){let u=n+t()*Wt,h=s+t()*Wt,l=t(),f=.75+t()*.55,d=t()*6.28,m=t(),x=ph(u,h);if(x===4&&m>.12||x===3&&m>.25||zt(u,h)||zt(u+2,h)||zt(u-2,h)||zt(u,h+2)||zt(u,h-2))continue;let g=Ze(u,h);if(g<1.2)continue;let p=Ep(u,h);if(p>=0&&m*.9+.1>(p-.015)/.09)continue;let y=x===1||x===2,_=y?l<.42?0:l<.68?1:l<.82?2:3:l<.24?0:l<.5?1:l<.7?2:3;o.push([_,u,g-.1,h,f*(_===1&&y?1.25:1),d,.8+m*.4])}return o}function Ky(i,e){let n=new vn(768,1024,{type:On,generateMipmaps:!0,minFilter:Rn,magFilter:Ut});n.texture.anisotropy=4;let s=new ri({map:e,vertexColors:!0,side:nn,alphaTest:.4});s.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",vm)};let r=new cs,o=new ot(Uc[0],s),a=new as(-Do,Do,Do,-Do,.1,60);r.add(o);let c=new qe,u=i.getClearAlpha(),h=i.autoClear;i.getClearColor(c),i.setClearColor(0,0),i.setRenderTarget(n),i.clear(),i.autoClear=!1;for(let l=0;l<3;l++)for(let f=0;f<4;f++){o.geometry=Uc[l];let d=[0,30,60,88][f]*Math.PI/180;a.position.set(0,Bh+Math.sin(d)*25,Math.cos(d)*25),a.lookAt(0,Bh,0),n.viewport.set(l*256,f*256,256,256),n.scissor.set(l*256,f*256,256,256),n.scissorTest=!0,i.setRenderTarget(n),i.render(r,a)}return n.scissorTest=!1,n.viewport.set(0,0,256*3,256*4),i.setRenderTarget(null),i.autoClear=h,i.setClearColor(c,u),s.dispose(),n.texture}function*_m(i,e){Oh=i;let t=vp();Fh=new Ni({map:t,vertexColors:!0,side:nn,alphaTest:.45}),Fh.onBeforeCompile=l=>{l.uniforms.uTime=Ot.time,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`vec3 transformed=position;
#ifdef USE_INSTANCING
float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.11;float am=max(0.,position.y-1.)*.012;transformed.x+=sin(uTime*1.3+ph)*am;transformed.z+=sin(uTime*1.7+ph*1.7+position.x)*am;
#endif`),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",vm).replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection=1.;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;"),Bi(l,null,{emis:hm})},Uc=[ky(1),Vy(1),Gy(1),Wy(1)].map(l=>Qp(l)),Uh=new Ni({map:Ky(e,t),alphaTest:.42}),Uh.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA;attribute vec2 iB;varying float vTe;`).replace("#include <beginnormal_vertex>",`vec3 cI=iA.xyz+vec3(0.,iA.w*${Bh.toFixed(1)},0.);vec3 toC=normalize(cameraPosition-cI);vec3 rtB=normalize(vec3(toC.z,0.,-toC.x)+vec3(1e-5,0.,0.));vec3 upB=cross(toC,rtB);
vec3 objectNormal=normalize(rtB*position.x*.9+upB*position.y*.8+toC*.5+vec3(0.,.65,0.));`).replace("#include <begin_vertex>",`vec3 transformed=cI+(rtB*position.x+upB*position.y)*${Do.toFixed(1)}*iA.w;vTe=iB.y;float lg=floor(clamp(asin(clamp(toC.y,-1.,1.))*1.90986+.5,0.,3.));float mi=fract(iB.y*37.)>.5?1.:-1.;vMapUv=vec2((iB.x+.5+position.x*mi*.49)/3.,(lg+.5+position.y*.49)/4.);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying float vTe;`).replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv);tx.rgb/=max(tx.a,.04);tx.a*=1.+.4*max(0.,log2(max(1e-5,length(fwidth(vMapUv)*vec2(768.,1024.)))));diffuseColor*=tx;diffuseColor.rgb*=vTe*.92;"),Bi(l,null,{emis:hm})};let n=new _n(2,2),s=5,r=Math.floor(se.x0/Wt),o=Math.floor(se.x1/Wt),a=Math.floor(se.z0/Wt),c=Math.floor(se.z1/Wt),u=Math.ceil((o-r+1)/s)*Math.ceil((c-a+1)/s),h=0;for(let l=a;l<=c;l+=s)for(let f=r;f<=o;f+=s){let d=[],m=[],x=[];for(let g=l;g<l+s&&g<=c;g++)for(let p=f;p<f+s&&p<=o;p++){if(Ze((p+.5)*Wt,(g+.5)*Wt)<-6)continue;let y=gm(p,g),_={o:d.length/4},v=Math.ceil(y.length*Jy);for(let C=0;C<v;C++){let w=y[C];w[0]>2||(d.push(w[1],w[2],w[3],w[4]),m.push(w[0],w[6]))}_.n=d.length/4-_.o,x.push([p+","+g,_])}if(d.length){let g=new Mr;g.index=n.index,g.setAttribute("position",n.attributes.position),g.setAttribute("normal",n.attributes.normal),g.setAttribute("uv",n.attributes.uv);let p=new oi(new Float32Array(d),4);g.setAttribute("iA",p),g.setAttribute("iB",new oi(new Float32Array(m),2)),g.instanceCount=d.length/4;let y=new ii;for(let v=0;v<d.length;v+=4)y.expandByPoint(xm.set(d[v],d[v+1]+4,d[v+2]));g.boundingSphere=y.getBoundingSphere(new si),g.boundingSphere.radius+=9;let _=new ot(g,Uh);_.boundingSphere=g.boundingSphere,_.matrixAutoUpdate=!1,i.add(_),No.push(_);for(let[v,C]of x)C.a=p,zh.set(v,C)}yield++h/u}}function ym(i,e,t,n){let s=new Set;if(n)for(let o=Math.floor((i-t)/Wt);o<=Math.floor((i+t)/Wt);o++)for(let a=Math.floor((e-t)/Wt);a<=Math.floor((e+t)/Wt);a++){let c=Math.max(o*Wt-i,0,i-(o+1)*Wt),u=Math.max(a*Wt-e,0,e-(a+1)*Wt);Math.hypot(c,u)<t&&s.add(o+","+a)}for(let[o,a]of Lo)if(!s.has(o)){for(let u of a)Oh.remove(u),u.dispose();Lo.delete(o);let c=zh.get(o);c&&fm(c,!1)}let r=0;for(let o of s)if(!Lo.has(o)){let a=zh.get(o);if(!a){Lo.set(o,[]);continue}if(r++>1)break;let[c,u]=o.split(",").map(Number),h=[[],[],[],[]];for(let l of gm(c,u))h[l[0]].push(l);Lo.set(o,h.map((l,f)=>{if(!l.length)return null;let d=new ai(Uc[f],Fh,l.length);return l.forEach((m,x)=>{d.setMatrixAt(x,Zy(m)),d.setColorAt(x,Uo.setRGB(m[6],m[6]*(f===3&&m[6]>1.1?.75:1),m[6]*.95))}),d.castShadow=f<3,d.receiveShadow=!0,d.computeBoundingSphere(),Oh.add(d),d}).filter(Boolean)),fm(a,!0)}}function jy(){let i=new Tt,e=new xt(1.5,.75,6.6,1,1,6).toNonIndexed(),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getZ(n)/3.3,r=s>0?1-s*s*.93:1-s*s*.12;t.setX(n,t.getX(n)*r*(t.getY(n)<0?.62:1)),t.getY(n)>0&&t.setY(n,t.getY(n)+Math.max(0,s)**2*.45)}e.computeVertexNormals(),i.add(e,"#ffffff",ae(0,.2,0)),i.add(fs(1.15,.05,4),"#8b7a5e",ae(0,.585,-.6));for(let n of[-1.8,-.3,1.1])i.add(fs(1.3,.07,.3),"#6b4f33",ae(0,.68,n));return i.add(fs(.35,.8,.35),"#2a2d31",ae(0,.8,-3.35)),i.geo()}function Mm(i){let e=Zt(99),t={},n=new ui(i,ki("citadine"),30,190),s=new ui(i,ki("minibus"),12,190),r=new ui(i,ki("berline"),22,190),o=new ui(i,ki("pickup"),14,190);n.car=s.car=r.car=o.car=!0;let a=["#f2f2ee","#d8d8d4","#b9bec2","#8f2f2a","#2b4a72","#3a3d40","#f2f2ee","#c9b48a","#4f7d86"],c=new Tt;c.add(Vi(.09,.14,7.6,6),"#6f6355",ae(0,3.8,0)),c.add(fs(1.5,.1,.1),"#5d5246",ae(0,7.2,0));for(let b of[-.65,0,.65])c.add(Vi(.04,.05,.18,5),"#d9ded8",ae(b,7.33,0));let u=new ui(i,c.geo(),70,210),h=[];for(let b of Ns){if(b.c<2&&b.len>30){let R=null;for(let S=6+e()*8;S<b.len-4;S+=36){Hi(b,S,t);let M=b.w/2+(b.c===0?1.9:.7),T=t.x+t.dz*M,L=t.z-t.dx*M;if(zt(T,L)&1){R=null;continue}let O=Ze(T,L);u.put(T,O-.1,L,Math.atan2(t.dx,t.dz),1,"#fff");let B=[T,O,L,t.dz,-t.dx];if(R)for(let z of[-.65,0,.65]){let q=null;for(let k=0;k<=4;k++){let re=k/4,pe=[st(R[0]+R[3]*z,T+B[3]*z,re),st(R[1],O,re)+7.3-Math.sin(re*Math.PI)*.75,st(R[2]+R[4]*z,L+B[4]*z,re)];q&&h.push(...q,...pe),q=pe}}R=B}}if(b.c<3&&b.w>3.4)for(let R=8+e()*40;R<b.len-6;R+=14+e()*(b.c===0?60:120)){Hi(b,R,t);let S=e()<.5?1:-1,M=b.w/2+(b.c===0?.55:.35),T=t.x+t.dz*M*S,L=t.z-t.dx*M*S,N=T*T+L*L>9025;for(let O of[-2,0,2])zt(T+t.dx*O+t.dz*S*.8,L+t.dz*O-t.dx*S*.8)&1&&(N=!1);if(N){let O=e();(O<.18?s:O<.36?o:O<.66?r:n).put(T,Math.max(Ze(T,L),Ze(t.x,t.z))+.14,L,Math.atan2(t.dx,t.dz)+(S>0?Math.PI:0),1,Ct(e,a))}}}let l=[],f=new ui(i,lm(),26,200);for(let b of Ns){if(b.c>1||b.len<40)continue;let R=b.c===0?38:62;for(let S=R*.6;S<b.len-6;S+=R){Hi(b,S,t);let M=b.c===0&&(S/R|0)%2?1:-1,T=b.w/2+(b.c===0?1.3:.55),L=t.x+t.dz*T*M,N=t.z-t.dx*T*M;if(zt(L,N)&1)continue;let O=Ze(L,N),B=Math.atan2(-t.dz*M,t.dx*M);f.put(L,O-.1,N,B,1,"#fff"),l.push([L+Math.sin(B)*1.5,O+6.5,N+Math.cos(B)*1.5])}}let d=new ct;d.setAttribute("position",new Ge(h,3));let m=new ro({color:"#1c1c1e",transparent:!0,depthWrite:!1});m.onBeforeCompile=b=>{b.vertexShader=b.vertexShader.replace("void main() {","varying float vD;void main(){").replace("#include <fog_vertex>",`#include <fog_vertex>
vD=-mvPosition.z;`),b.fragmentShader=b.fragmentShader.replace("void main() {","varying float vD;void main(){if(vD>170.)discard;").replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a*=.75*smoothstep(170.,20.,vD);`)};let x=new vr(d,m);x.frustumCulled=!1,x.visible=!1,i.add(x);let g=new Tt;g.add(fs(2.1,.08,1.1),"#8a6a48",ae(0,.78,0));for(let b of[-.95,.95])for(let R of[-.45,.45])g.add(fs(.06,.78,.06),"#6b5036",ae(b,.39,R));let p=Zt(4),y=["#d8432f","#e79a2b","#f0cf3a","#6da23a","#8a4a2a","#c7b98a","#3f7d3a"];for(let b=0;b<15;b++)g.add(new yn(.13+p()*.07,0),Ct(p,y),ae(-.88+b%5*.44,.92,-.32+(b/5|0)*.32));for(let b of[-1.1,1.1])g.add(Vi(.025,.025,2.3,4),"#77706a",ae(b,1.15,-.55));for(let b of[-1.1,1.1])g.add(Vi(.025,.025,2,4),"#77706a",ae(b,1,.75));g.add(fs(2.7,.04,1.9),"#ffffff",ae(0,2.17,.1,.21));let _=new ui(i,g.geo(),90,150);for(let[b,R,S,M]of se.pois){if(b!=="m")continue;let T=/volo/i.test(R)?240:/march/i.test(R)?50:16,L=T>100?105:55;for(let N=0,O=0;N<T*14&&O<T;N++){let B=e()*6.28,z=8+Math.sqrt(e())*L,q=S+Math.cos(B)*z,k=M+Math.sin(B)*z;if(zt(q,k))continue;let re=bn(q,k,26,2);!re||re.d<re.s.w/2+1.5||(_.put(q,Ze(q,k),k,Math.atan2(re.x-q,re.z-k),1,Ct(e,["#3f7fc0","#e06a3a","#f1ead6","#3f9a6a","#e2c43e","#c9405a","#e8e4da"])),O++)}}let v=new ui(i,jy(),60,700,!1);v.boat=!0;for(let b=0,R=0;b<9e3&&R<150;b++){let S=e()*6.28,M=Math.sqrt(e())*(b<2500?330:3800),T=(b<2500?-150:-300)+Math.cos(S)*M,L=(b<2500?-60:0)+Math.sin(S)*M,N=Ze(T,L);N>-.9||N<-(b<2500?6:3)||(v.put(T,0,L,e()*6.28,.8+e()*.5,Ct(e,["#f3f1ea","#3d86b8","#e8c94a","#c9493a","#4ba08a","#f3f1ea"])),R++)}let C=new Tt;for(let[b,R,S]of se.tanks)C.add(Vi(S,S,8,20),"#e4e4de",ae(b,Ze(b,R)+3.6,R));for(let b of se.piers)for(let R=2;R<b.length;R+=2){let S=Math.hypot(b[R]-b[R-2],b[R+1]-b[R-1]);S>1&&C.add(fs(3.4,3.2,S+2),"#a29d92",ae((b[R]+b[R-2])/2,.35,(b[R+1]+b[R-1])/2,0,Math.atan2(b[R]-b[R-2],b[R+1]-b[R-1])))}if(C.p.length){let b=new ot(C.geo(),_t.solid);b.castShadow=b.receiveShadow=!0,i.add(b)}let w=new ui(i,cm(),7,900,!1);for(let b=0,R=0;b<4e3&&R<6;b++){let S=e()*6.28,M=60+e()*260,T=-120+Math.cos(S)*M,L=-40+Math.sin(S)*M,N=Ze(T,L);if(N>-1.2||N<-9)continue;let O=!0;for(let B of w.h.near(T,L,40))Math.hypot(B[0]-T,B[2]-L)<32&&(O=!1);O&&(w.put(T,0,L,e()*6.28,.85+e()*.35,Ct(e,["#ffffff","#e9d9c4","#d8c4a8"])),R++)}return Hh.push(n,s,u,_,v,r,o,f,w),{pools:Hh,wires:x,boats:v.m,dhows:w.m,stalls:_,lampes:l}}function bm(i,e,t){if(!(!t&&Math.hypot(i-dm,e-pm)<14)){dm=i,pm=e;for(let n of Hh)n.update(i,e)}}function Fc(i,e,t,n,s=1.25,r=.74){let o=Math.sin(t),a=Math.cos(t),c=Ze(i+o*s,e+a*s),u=Ze(i-o*s,e-a*s),h=Ze(i+a*r,e-o*r),l=Ze(i-a*r,e+o*r);return ae(i,(c+u+h+l)/4+n,e,-Math.atan2(c-u,2*s),t,Math.atan2(h-l,2*r))}var fs,Vi,Fh,Uh,Wt,zh,Lo,Oh,Uc,Xy,qy,Yy,xm,$y,Uo,Nh,Zy,Jy,Do,Bh,vm,hm,No,fm,ui,Hh,Qy,eM,dm,pm,Nc,tM,kh=Pn(()=>{gi();us();gc();Ir();bc();em();So();um();Ir();fs=(i,e,t)=>new xt(i,e,t),Vi=(i,e,t,n=6)=>new kt(i,e,t,n,1);Wt=128,zh=new Map,Lo=new Map;Xy=new Ye,qy=new sn,Yy=new Xt,xm=new D,$y=new D,Uo=new qe,Nh=new Ye().makeScale(0,0,0),Zy=i=>Xy.compose(xm.set(i[1],i[2],i[3]),qy.setFromEuler(Yy.set(0,i[5],0)),$y.set(i[4],i[4]*(.85+i[6]*.2),i[4])),Jy=.5,Do=6,Bh=5.2,vm="if(vMapUv.x>-.05){vec4 tx=texture2D(map,vMapUv);tx.a*=1.+.35*max(0.,log2(max(1e-5,length(fwidth(vMapUv)*512.))));diffuseColor*=tx;}else if(vMapUv.x<-2.5)diffuseColor.rgb*=vec3(.3,.45,.12);else if(vMapUv.x<-1.5)diffuseColor.rgb*=vec3(.17,.255,.085);",hm="totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.15,1.3,.35)*uSunC*(pow(max(dot(normalize(-vViewPosition),uSunV),0.),3.)*.5+.05)*uFxSss;";No=[],fm=(i,e)=>{if(!i.a||!i.n)return;let t=i.a.array;if(e){i.b=new Float32Array(i.n);for(let n=0;n<i.n;n++)i.b[n]=t[(i.o+n)*4+3],t[(i.o+n)*4+3]=0}else if(i.b){for(let n=0;n<i.n;n++)t[(i.o+n)*4+3]=i.b[n];i.b=null}i.a.addUpdateRange(i.o*4,i.n*4),i.a.needsUpdate=!0};ui=class{constructor(e,t,n,s,r=!0){this.h=new xi(64),this.R=s,this.max=n,this.m=new ai(t,_t.solid,n),this.m.frustumCulled=!1,this.m.castShadow=r,this.m.receiveShadow=!0;for(let o=0;o<n;o++)this.m.setColorAt(o,Uo.set("#fff"));this.m.count=0,e.add(this.m),this.n=0,this.fresh=!1}put(e,t,n,s,r,o){this.h.add([e,t,n,s,r,o],e,n,e,n),this.n++,this.fresh=!0}update(e,t){let n=[];for(let r of this.h.near(e,t,this.R)){let o=(r[0]-e)**2+(r[2]-t)**2;o<this.R*this.R&&n.push([o,r])}n.sort((r,o)=>r[0]-o[0]);let s=Math.min(this.max,n.length);for(let r=0;r<s;r++){let o=n[r][1];this.m.setMatrixAt(r,this.car?Fc(o[0],o[2],o[3],.15):ae(o[0],o[1],o[2],0,o[3],0,o[4])),this.m.setColorAt(r,Uo.set(o[5]||"#fff"))}this.m.count=s,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}},Hh=[];Qy=["#b8283a","#e08a1e","#2f7fb5","#2f8a5b","#8a3f86","#e6c33a","#d65a86","#1f4f8a","#f0ece0","#7a2f2a","#35a3a0"],eM=["#f2efe8","#c23a30","#2f6aa8","#e2b53c","#3c8a5a","#2c2c30","#f2efe8","#9ac0d8"];dm=1e9,pm=1e9;Nc=class{constructor(e){this.r=Zt(17),this.cars=[],this.ppl=[];let t=(s,r)=>{let o=new ai(s,_t.solid,r);return o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,e.add(o),o};this.mc=[t(ki("berline"),8),t(ki("minibus"),7),t(ki("citadine"),6),t(ki("pickup"),4)];let n=(s,r)=>{let o=t(s,r);return o.material=_t.gens,o.customDepthMaterial=_t.gensOmbre,s.setAttribute("iW",o.pas=new oi(new Float32Array(r*2),2)),o};this.mp=[n(sm(),14),n(im(),18),n(om(),18),n(am(),6)],this.mc.forEach((s,r)=>{for(let o=0;o<s.count;o++)this.cars.push({m:s,i:o,t:r}),s.setColorAt(o,Uo.set(Ct(this.r,["#f2f2ee","#e9e4d2","#f2f2ee","#c2c6c8","#9c2f28","#2d4b73","#d8b23a"])))}),this.mp.forEach((s,r)=>{for(let o=0;o<s.count;o++)this.ppl.push({m:s,i:o,t:r}),s.setColorAt(o,Uo.set(r===0?Ct(this.r,["#f6f3ea","#f6f3ea","#e2dccb","#cdd6d8"]):Ct(this.r,r===1?eM:Qy)))})}spawn(e,t,n,s,r){let o=e.cand,a=this.cand(t,n,s);if(!a.length){e.R=null;return}for(let c=0;c<8;c++){let u=a[this.r()*a.length|0];if(e.car&&u.c>1)continue;let h=Math.hypot(u.ax-t,u.az-n);if(!(h>s||h<(r?e.car?26:5:e.car?90:55))){e.R=u.r,e.s=u.r.cum[u.i],e.dir=this.r()<.5?1:-1,e.v=0,e.top=e.car?5.5+this.r()*4:.8+this.r()*.7,e.side=this.r()<.5?1:-1,e.off=this.r()*.8,e.ph=this.r()*7,e.stand=!e.car&&this.r()<.22;return}}e.R=null}cand(e,t,n){return this.cc&&Math.hypot(e-this.cx,t-this.cz)<30&&this.cr===n?this.cc:(this.cx=e,this.cz=t,this.cr=n,this.cc=[...tM(e,t,n)].filter(s=>s.c<4||s.c===4))}update(e,t,n,s,r,o){let a={};for(let c of this.cars){if(c.car=!0,(!c.R||Math.hypot(c.x-t,c.z-n)>260)&&(c.R||o||this.r()<.03)&&this.spawn(c,t,n,240,o),!c.R){c.m.setMatrixAt(c.i,Nh),c.x=1e6,c.z=1e6;continue}let u=c.top*(c.R.c===0?1.25:.8);Hi(c.R,c.s,a);let h=a.dx*c.dir,l=a.dz*c.dir,f=(y,_,v)=>{let C=y-c.x,w=_-c.z,b=C*h+w*l,R=Math.abs(C*l-w*h);b>0&&b<v&&R<1.7&&(u=Math.min(u,Math.max(0,(b-4.4)*1.1)))};if(c.x<1e5){let y=u;f(r.x,r.z,14),c.att=u<y&&c.v<.6?(c.att||0)+e:Math.max(0,(c.att||0)-e*.35),c.ev=(c.ev||0)+Ve((c.att>2?2.3:0)-(c.ev||0),-e*.9,e*1.1),c.ev>.6&&u<1&&(u=1);for(let _ of this.cars)_!==c&&_.R&&Math.abs(_.x-c.x)<14&&Math.abs(_.z-c.z)<14&&(Math.cos(_.a-c.a)>.2||_.i<c.i)&&f(_.x,_.z,12)}if(c.v+=Ve(u-c.v,-9*e,2.6*e),c.s+=c.v*c.dir*e,c.s<=0||c.s>=c.R.len){let y=c.s<=0?0:c.R.p.length/2-1,_=(wc.get(Ah(c.R.p[y*2],c.R.p[y*2+1]))||[]).filter(([v,C])=>v!==c.R&&v.c<2);if(_.length){let[v,C]=Ct(this.r,_);c.R=v,c.s=v.cum[C],c.dir=C===0?1:C===v.p.length/2-1?-1:this.r()<.5?1:-1}else c.dir*=-1,c.s=Ve(c.s,.01,c.R.len-.01)}Hi(c.R,c.s,a);let d=Math.min(c.R.w*.25,1.9)+(c.ev||0);c.ev>0&&zt(a.x-a.dz*c.dir*(d+1),a.z+a.dx*c.dir*(d+1))&1&&(d-=c.ev);let m=a.x-a.dz*c.dir*d,x=a.z+a.dx*c.dir*d,g=Math.atan2(a.dx*c.dir,a.dz*c.dir);(c.x>1e5||c.x===void 0||Math.hypot(m-c.x,x-c.z)>14)&&(c.x=m,c.z=x,c.a=g);let p=1-Math.exp(-5*e);c.x+=(m-c.x)*p,c.z+=(x-c.z)*p,c.a+=Math.atan2(Math.sin(g-c.a),Math.cos(g-c.a))*p,c.m.setMatrixAt(c.i,Fc(c.x,c.z,c.a,.18))}for(let c of this.ppl){if((!c.R||Math.hypot(c.x-t,c.z-n)>130)&&(c.R||o||this.r()<.05)&&this.spawn(c,t,n,120,o),!c.R){c.m.setMatrixAt(c.i,Nh),c.x=1e6,c.z=1e6;continue}let u=Math.hypot((c.x||1e6)-r.x,(c.z||1e6)-r.z);c.stand||(c.s+=c.top*c.dir*e),(c.s<=0||c.s>=c.R.len)&&(c.dir*=-1,c.s=Ve(c.s,.01,c.R.len-.01)),Hi(c.R,c.s,a);let h=c.R.w/2+(c.R.c===0?.3:-.35)+c.off*.6;u<4&&(h+=.8*(4-u)/4),c.d=c.d===void 0?h:c.d+(h-c.d)*Math.min(1,e*3),c.x=a.x+a.dz*c.side*c.d,c.z=a.z-a.dx*c.side*c.d;let l=c.stand?Math.atan2(-a.dz*c.side,a.dx*c.side):Math.atan2(a.dx*c.dir,a.dz*c.dir);c.pas=(c.pas||c.ph)+(c.stand?0:c.top*e*4.4);let f=c.stand?0:Math.abs(Math.sin(c.pas));c.m.pas.setXY(c.i,c.pas%6.2832,c.stand?0:Ve(c.top*.42,.3,.6)),c.m.setMatrixAt(c.i,zt(c.x,c.z)===1?Nh:ae(c.x,Ze(c.x,c.z)+.1-f*.018,c.z,0,l,0,(c.t===0?1.03:c.t===1?1:.97)*(.94+c.ph%1*.1)))}for(let c of[...this.mc,...this.mp])c.instanceMatrix.needsUpdate=!0;for(let c of this.mp)c.pas.needsUpdate=!0}},tM=(i,e,t)=>Ac.near(i,e,t)});function nM(){try{let i=JSON.parse(localStorage.getItem(wm));if(i&&i.v===Em&&Array.isArray(i.panier)){let e={...Bc(),...i,stats:{...Bc().stats,...i.stats}};e.argent=Oc(e.argent);for(let t of e.entreprises)if(t.caisse!==void 0&&(t.caisse=Oc(t.caisse)),t.prix)for(let n in t.prix)t.prix[n]=Math.max(Os,Oc(t.prix[n]));return e}}catch{}return Bc()}function Fo(){if(Fr){Fr=!1;try{localStorage.setItem(wm,JSON.stringify(Xe))}catch{}}}function iM(){let i=new Date;return i.getFullYear()*1e3+Math.floor((i-new Date(i.getFullYear(),0,1))/864e5)}function zc(i){let e=un[i];if(!e||e.perdu)return 0;let t=iM()*31+[...i].reduce((s,r)=>s*33+r.charCodeAt(0)|0,7),n=Zt(t)();return Math.max(Os,Oc(e.p*(.85+n*.3)))}function sM(){let i={},e=()=>new Tt,t=(o,a,c,u=8)=>new kt(o,a,c,u),n=(o,a,c)=>new xt(o,a,c),s=(o,a=8,c=6)=>new zn(o,a,c),r=e();r.add(t(.045,.045,.24),"#a9d8ea",ae(0,.045,0,0,0,Math.PI/2)),r.add(t(.018,.018,.04),"#1e5fd0",ae(.14,.045,0,0,0,Math.PI/2)),i.bouteille=r,r=e(),r.add(t(.033,.033,.12,10),"#c8302c",ae(0,.033,0,0,0,Math.PI/2)),r.add(t(.034,.034,.012,10),"#d9d9d9",ae(.06,.033,0,0,0,Math.PI/2)),i.canette=r,r=e(),r.add(n(.5,.06,.62),"#b98b55",ae(0,.03,0)),r.add(n(.48,.01,.02),"#8d6637",ae(0,.062,0)),i.carton=r,r=e(),r.add(t(.04,.04,.22),"#2f6b3a",ae(0,.04,0,0,0,Math.PI/2)),r.add(t(.016,.022,.07),"#2f6b3a",ae(.14,.04,0,0,0,Math.PI/2)),i.verre=r,r=e(),r.add(n(.55,.04,.8),"#ece4cc",ae(0,.02,0,0,.3,0)),r.add(n(.3,.005,.2),"#c0392b",ae(0,.043,0,0,.3,0)),i.sac=r,r=e(),r.add(n(.62,.05,.34),"#7a4a2a",ae(0,.08,0,.1,0,.08)),r.add(t(.02,.02,.9,5),"#5d3a22",ae(.05,.04,.1,0,.6,Math.PI/2)),r.add(n(.25,.2,.03),"#8a5532",ae(-.2,.1,-.1,.2,.4,0)),i.ferraille=r,r=e(),r.add(new Cs(.3,.1,8,18),"#1f1f1f",ae(0,.1,0,Math.PI/2)),i.pneu=r,r=e();for(let o=0;o<4;o++)r.add(t(.025,.03,.9,5),"#7a5a3a",ae(0,.03+o%2*.04,-.1+o*.07,0,.2*o,Math.PI/2));i.bois=r,r=e(),r.add(s(.06),"#e3a22c",ae(0,.06,0,0,0,0,[1,.85,1.3])),r.add(s(.03),"#6e9a2c",ae(0,.09,.05)),i.mangue=r,r=e(),r.add(s(.11,10,8),"#6e5232",ae(0,.1,0,0,0,0,[1,.9,1.1])),i.coco=r,r=e(),r.add(n(.11,.025,.09),"#4a2e1a",ae(0,.013,0)),i.portefeuille=r,r=e(),r.add(n(.075,.012,.15),"#151515",ae(0,.006,0)),r.add(n(.065,.002,.13),"#27445a",ae(0,.013,0)),i.telephone=r;for(let o in i)i[o]=i[o].geo();return i}function Tm(i){let{scene:e,S:t,keys:n,toast:s,places:r}=i,o=sM(),a={},c=[],u=0,h=null,l=null,f=null,d=!1,m=0;for(let te in un){let me=new ai(o[te],_t.solid,24);me.count=0,me.castShadow=!1,me.receiveShadow=!0,me.frustumCulled=!1,e.add(me),a[te]=me}let x=new ai(new Ka(.11,0),new ri({color:"#f3c659"}),40);x.count=0,x.frustumCulled=!1,e.add(x);let g=r.find(te=>/Volo/.test(te.n)),p=se.pois.filter(te=>te[0]==="q"&&te[1]!=="Moroni"),y=Object.keys(un),_=y.reduce((te,me)=>te+un[me].w,0),v=Math.random,C=()=>{let te=v()*_;for(let me of y)if(te-=un[me].w,te<=0)return me;return"bouteille"};function w(te){for(let me=0;me<6;me++){let Y=v()*6.283,K=te?18+v()*150:90+v()*90,I=t.x+Math.cos(Y)*K,fe=t.z+Math.sin(Y)*K,Z=bn(I,fe,30,2);if(!Z)continue;let Q=v()<.5?1:-1,le=Math.hypot(Z.s.dx,Z.s.dz)||1,Re=Z.s.dz/le,Se=-Z.s.dx/le,P=Z.s.w/2+.4+v()*.9,E=Z.x+Re*P*Q,W=Z.z+Se*P*Q;if(zt(E,W)&1||zt(E+.6,W)&1||zt(E,W+.6)&1)continue;let ne=Ze(E,W);if(ne<.8||c.some(ie=>Math.abs(ie.x-E)<4&&Math.abs(ie.z-W)<4))continue;let he=C(),H={t:he,x:E,y:ne,z:W,ry:v()*6.28};if(un[he].perdu){let ie=p.length?p[v()*p.length|0]:null;H.owner={nom:Sm[v()*Sm.length|0],q:ie?ie[1]:"Moroni",x:ie?ie[2]:g.x,z:ie?ie[3]:g.z}}c.push(H);return}}let b=new Ye,R=new sn,S=new D,M=new D(1,1,1),T=new Xt;function L(te){let me={};for(let K in a)me[K]=0;let Y=0;for(let K of c){let I=Math.hypot(K.x-t.x,K.z-t.z);if(I>120)continue;let fe=a[K.t];me[K.t]>=24||(b.compose(S.set(K.x,K.y,K.z),R.setFromEuler(T.set(0,K.ry,0)),M.set(1,1,1)),fe.setMatrixAt(me[K.t]++,b),I<45&&Y<40&&(b.compose(S.set(K.x,K.y+.85+Math.sin(te*2.4+K.x)*.08,K.z),R.setFromEuler(T.set(0,te*1.6,0)),M.set(1,1.4,1)),x.setMatrixAt(Y++,b)))}for(let K in a)a[K].count=me[K],a[K].instanceMatrix.needsUpdate=!0;x.count=Y,x.instanceMatrix.needsUpdate=!0}let N=Nr("#eco"),O=Nr("#act"),B=Nr("#guide");function z(){N.innerHTML="",N.append(dt("span",{className:"eco-a",textContent:En(Xe.argent)}),dt("span",{className:"eco-b",textContent:"Bien "+Xe.bien}),wn(`Panier ${Xe.panier.length}/${Vh}`,()=>de("panier"),"eco-p"));let te=["Ramasse des objets au bord des rues : ralentis pr\xE8s d\u2019un rep\xE8re dor\xE9, puis touche E.","Va au march\xE9 Volo-Volo (touche M pour la carte).","Vends ton panier au march\xE9.",`Ouvre ton \xE9tal : il faut ${En(ds.argent)} et ${ds.bien} de Bien.`];Xe.guide<4?(B.hidden=!1,B.innerHTML="",B.append(dt("b",{textContent:`\xC9tape ${Xe.guide+1} sur 4`})," ",te[Xe.guide])):B.hidden=!0}let q=te=>{Xe.guide===te&&(Xe.guide=te+1,vi(),z(),Xe.guide===4&&s("Bravo !","Ton \xE9tal est ouvert. Reviens encaisser tes ventes."))};function k(te){if(Xe.panier.length>=Vh){s("Panier plein","Va vendre au march\xE9 Volo-Volo.");return}c.splice(c.indexOf(te),1);let me=un[te.t];Xe.panier.push(te.owner?{t:te.t,owner:te.owner}:{t:te.t}),Xe.stats.ramasses++,me.d&&Xe.bien++,vi(),z(),q(0),te.owner?s(`${me.nom} de ${te.owner.nom}`,`Il ne se vend pas. ${te.owner.nom} habite \xE0 ${te.owner.q} : va le lui rendre (voir la carte).`):s(me.nom+(me.d?" \xB7 +1 Bien":""),me.d?"Dans ton panier. La rue est plus propre.":`Dans ton panier. Prix au march\xE9 : environ ${En(zc(te.t))}.`)}function re(te){let me=Xe.panier[te];Xe.panier.splice(te,1),Xe.bien+=8,Xe.stats.rendus++,vi(),z(),s(`${me.owner.nom} te remercie !`,`Tu as rendu son ${un[me.t].nom.toLowerCase()}. +8 Bien.`)}function pe(te,me){let Y=0,K=0;for(let I=Xe.panier.length-1;I>=0&&K<me;I--)Xe.panier[I].t===te&&!Xe.panier[I].owner&&(Xe.panier.splice(I,1),Y+=zc(te),K++);K&&(Xe.argent+=Y,Xe.stats.vendus+=K,Xe.stats.gagne+=Y,vi(),z(),q(2),X())}function de(te){f=te,d=!0;for(let me in n)n[me]=0;Nr("#ecop").hidden=!1,X()}function be(){f=null,d=!1,Nr("#ecop").hidden=!0,Fo()}let Pe=!1;function X(){let te=Nr("#ecop");te.innerHTML="";let me=dt("div",{className:"ecop-in"});te.append(me);let Y=(I,fe)=>{me.append(dt("div",{className:"ecop-h"},dt("h2",{textContent:I}),wn("Fermer",be,"ecop-x"))),fe&&me.append(dt("p",{textContent:fe}))},K=()=>{let I={};for(let fe of Xe.panier)fe.owner||(I[fe.t]=(I[fe.t]||0)+1);return I};if(f==="panier"){Y(`Ton panier (${Xe.panier.length}/${Vh})`),Xe.panier.length||me.append(dt("p",{textContent:"Il est vide. Ramasse des objets au bord des rues."}));let I=K();for(let fe in I)me.append(dt("div",{className:"ecop-l"},dt("span",{textContent:`${I[fe]} \xD7 ${I[fe]>1?un[fe].pl:un[fe].nom}`}),dt("small",{textContent:`environ ${En(zc(fe))} pi\xE8ce`})));Xe.panier.forEach(fe=>{fe.owner&&me.append(dt("div",{className:"ecop-l perdu"},dt("span",{textContent:`${un[fe.t].nom} de ${fe.owner.nom}`}),dt("small",{textContent:`\xC0 rendre \xE0 ${fe.owner.q}`})))}),me.append(dt("p",{className:"ecop-s",textContent:`Argent : ${En(Xe.argent)} \xB7 Bien : ${Xe.bien} \xB7 Objets ramass\xE9s : ${Xe.stats.ramasses} \xB7 Objets rendus : ${Xe.stats.rendus}`})),Pe?me.append(dt("div",{className:"ecop-conf"},dt("p",{textContent:"Tout effacer et recommencer de z\xE9ro ? Ton argent, ton Bien, ton panier et ton \xE9tal seront perdus."}),wn("Oui, tout effacer",()=>{Xe=Bc(),Fr=!0,Fo(),Pe=!1,be(),ce(),z(),s("Nouvelle partie","Bonne route !")},"ecop-danger"),wn("Non, je garde ma partie",()=>{Pe=!1,X()}))):me.append(wn("Recommencer",()=>{Pe=!0,X()},"ecop-reset"));return}if(f==="marche"){Y("March\xE9 Volo-Volo","Les prix changent un peu chaque jour.");let I=K(),fe=0;Object.keys(I).length||me.append(dt("p",{textContent:"Tu n\u2019as rien \xE0 vendre. Ramasse des objets au bord des rues."}));for(let Q in I){let le=zc(Q);fe+=le*I[Q],me.append(dt("div",{className:"ecop-l"},dt("span",{textContent:`${I[Q]} \xD7 ${I[Q]>1?un[Q].pl:un[Q].nom}`}),dt("small",{textContent:`${En(le)} pi\xE8ce`}),wn("Vendre 1",()=>pe(Q,1)),wn("Tout",()=>pe(Q,99))))}fe&&me.append(wn(`Tout vendre : ${En(fe)}`,()=>{for(let Q in I)pe(Q,99)},"ecop-go")),Xe.panier.some(Q=>Q.owner)&&me.append(dt("p",{className:"ecop-s",textContent:"Les objets perdus ne se vendent pas : rends-les \xE0 leur propri\xE9taire."}));let Z=zo();if(Z)me.append(wn(`G\xE9rer ton \xE9tal \xAB ${Z.nom} \xBB`,()=>{f="etal",X()},"ecop-go"));else{let Q=Xe.argent>=ds.argent&&Xe.bien>=ds.bien;if(me.append(dt("h3",{textContent:"Ouvrir ton \xE9tal"}),dt("p",{textContent:`Il faut ${En(ds.argent)} et ${ds.bien} de Bien. Tu as ${En(Xe.argent)} et ${Xe.bien} de Bien.`})),Q){let le=dt("input",{type:"text",maxLength:24,placeholder:"Invente un nom pour ton \xE9tal",className:"ecop-in-nom"});me.append(le,dt("small",{textContent:"Invente un nom : pas celui d\u2019un vrai commerce."}),wn(`Acheter l\u2019\xE9tal : ${En(ds.argent)}`,()=>{let Re=le.value.trim().replace(/\s+/g," ");if(Re.length<2){le.focus(),le.placeholder="\xC9cris un nom d\u2019au moins 2 lettres";return}Xe.argent-=ds.argent,Xe.entreprises.push({type:"etal",nom:Re,stock:{},prix:Object.fromEntries(Object.entries(Ur).map(([Se,P])=>[Se,P.r])),caisse:0,ventes:0,acc:{}}),vi(),ce(),z(),q(3),f="etal",X()},"ecop-go"))}}return}if(f==="etal"){let I=zo();Y(`Ton \xE9tal \xAB ${I.nom} \xBB`,"Ach\xE8te du stock chez le grossiste, fixe tes prix. Un prix juste attire les clients et te donne du Bien ; trop cher, ils partent.");for(let fe in Ur){let Z=Ur[fe],Q=I.stock[fe]||0,le=I.prix[fe],Re=le/Z.r,Se=Re<=1.15?["Prix juste","ok"]:Re<=1.45?["Un peu cher","moy"]:["Trop cher","ko"];me.append(dt("div",{className:"ecop-l etal"},dt("span",{textContent:`${Z.nom} \xB7 stock ${Q}`}),dt("small",{className:Se[1],textContent:`${En(le)} \xB7 ${Se[0]}`}),wn("\u221225",()=>{I.prix[fe]=Math.max(Os,le-Os),vi(),X()}),wn("+25",()=>{I.prix[fe]=le+Os,vi(),X()}),wn(`+10 (${En(Z.a*10)})`,()=>{if(Xe.argent<Z.a*10){s("Pas assez d\u2019argent",`Il faut ${En(Z.a*10)}.`);return}Xe.argent-=Z.a*10,I.stock[fe]=Q+10,vi(),z(),X()})))}me.append(dt("p",{className:"ecop-s",textContent:`Ventes : ${I.ventes} \xB7 Dans la caisse : ${En(I.caisse)}`})),I.caisse>0&&me.append(wn(`Encaisser ${En(I.caisse)}`,()=>{Xe.argent+=I.caisse,Xe.stats.gagne+=I.caisse,I.caisse=0,vi(),z(),X()},"ecop-go")),me.append(wn("Retour au march\xE9",()=>{f="marche",X()}))}}let oe=null;function ce(){oe&&(e.remove(oe),oe=null);let te=zo();if(!te||!g||!g.pose)return;let[me,Y,K]=g.pose,I=me+Math.cos(K)*3.4,fe=Y-Math.sin(K)*3.4;zt(I,fe)&1&&(I=me-Math.cos(K)*3.4,fe=Y+Math.sin(K)*3.4);let Z=new Tt;Z.add(new xt(2.4,.08,1.1),"#8a6a48",ae(0,.8,0));for(let ne of[-1.1,1.1])for(let he of[-.45,.45])Z.add(new xt(.07,.8,.07),"#6b5036",ae(ne,.4,he));for(let ne of[-1.2,1.2])Z.add(new kt(.03,.03,2.4,5),"#77706a",ae(ne,1.2,-.5));Z.add(new xt(2.8,.05,1.9),"#1f7a4d",ae(0,2.4,0,.2));let Q=["#e3a22c","#f0cf3a","#6e5232","#c7a46a","#e06a3a"];for(let ne=0;ne<12;ne++)Z.add(new yn(.12,0),Q[ne%5],ae(-.9+ne%6*.36,.92,-.2+(ne/6|0)*.36));let le=new Xn,Re=new ot(Z.geo(),_t.solid);Re.castShadow=!0,le.add(Re);let Se=document.createElement("canvas");Se.width=512,Se.height=96;let P=Se.getContext("2d");P.fillStyle="#f3c659",P.fillRect(0,0,512,96),P.fillStyle="#1c2a30",P.font='800 46px Figtree,"Segoe UI",sans-serif',P.textAlign="center",P.textBaseline="middle",P.fillText(te.nom,256,50,480);let E=new Ui(Se);E.colorSpace=bt;let W=new ot(new _n(2.4,.45),new ri({map:E,side:nn}));W.position.set(0,2.05,.56),le.add(W),le.position.set(I,Ze(I,fe),fe),le.rotation.y=K+Math.PI,e.add(le),oe=le,te.x=I,te.z=fe}ce(),document.addEventListener("keydown",te=>{if(!document.querySelector("#priere:not([hidden]),#lieu:not([hidden])")){if(d){te.code==="Escape"&&(be(),te.preventDefault()),te.stopPropagation();return}te.code==="KeyE"&&!te.repeat&&t.mode==="ride"&&(te.preventDefault(),te.stopPropagation(),J())}},!0),O.onclick=()=>J();function J(){h&&(h.k==="item"?k(h.it):h.k==="rendre"?re(h.i):de(h.k))}function _e(te,me){if(t.mode!=="ride"){O.hidden=!0;return}if(u-=te,u<=0){u=.4;for(let Q=c.length-1;Q>=0;Q--)Math.hypot(c[Q].x-t.x,c[Q].z-t.z)>240&&c.splice(Q,1);for(let Q=0;Q<3&&c.length<34;Q++)w(c.length<12)}L(me);let Y=zo();if(Y)for(let Q in Ur){if(!(Y.stock[Q]||0))continue;let Re=Y.prix[Q]/Ur[Q].r,Se=Re<=1?1+(1-Re)*1.5:Math.exp(-3.4*(Re-1));for(Y.acc[Q]=(Y.acc[Q]||0)+te/60*1.3*Se;Y.acc[Q]>=1&&Y.stock[Q]>0;)Y.acc[Q]-=1,Y.stock[Q]--,Y.caisse+=Y.prix[Q],Y.ventes++,Re<=1.15&&(Xe.bienFrac+=.2,Xe.bienFrac>=1&&(Xe.bienFrac-=1,Xe.bien++,z())),vi();Re>1.6&&Math.random()<te/90&&s("Les clients repartent",`Ton prix est trop \xE9lev\xE9 pour : ${Ur[Q].nom.toLowerCase()}.`)}let K=Math.abs(t.v);h=null;let I="",fe=null,Z=2.7;for(let Q of c){let le=Math.hypot(Q.x-t.x,Q.z-t.z);le<Z&&(Z=le,fe=Q)}if(fe)K>2.8?I=`Ralentis pour ramasser : ${un[fe.t].nom.toLowerCase()}`:(h={k:"item",it:fe},I=`Ramasser : ${un[fe.t].nom.toLowerCase()}`);else{let Q=Xe.panier.findIndex(le=>le.owner&&Math.hypot(le.owner.x-t.x,le.owner.z-t.z)<45);if(Q>=0){let le=Xe.panier[Q];K<2.8?(h={k:"rendre",i:Q},I=`Rendre le ${un[le.t].nom.toLowerCase()} \xE0 ${le.owner.nom}`):I=`Ralentis : ${le.owner.nom} est par ici`}else g&&Math.hypot(g.x-t.x,g.z-t.z)<120&&(q(1),K<2.8?(h={k:"marche"},I="March\xE9 Volo-Volo : vendre"):I="Ralentis pour entrer au march\xE9")}O.hidden=!I,I&&(O.textContent=I+(h?" (E)":""),O.classList.toggle("off",!h)),m+=te,m>5&&(m=0,Fo())}return addEventListener("pagehide",()=>{Fr=!0,Fo()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(Fr=!0,Fo())}),z(),{update:_e,bloque:()=>d,marques:()=>{let te=[];for(let Y of Xe.panier)Y.owner&&te.push({x:Y.owner.x,z:Y.owner.z,n:`${Y.owner.nom} (${un[Y.t].nom.toLowerCase()})`,c:"#f3c659"});let me=zo();return me&&me.x!==void 0&&te.push({x:me.x,z:me.z,n:`Ton \xE9tal \xAB ${me.nom} \xBB`,c:"#1f7a4d"}),te},fermer:be,items:c,agir:J,ouvrir:de}}var un,Ur,ds,Sm,Os,Oc,Vh,Em,wm,Bc,Xe,Fr,vi,zo,En,Nr,dt,wn,Am=Pn(()=>{gi();us();Ir();kh();un={bouteille:{nom:"Bouteille en plastique",pl:"Bouteilles en plastique",p:25,w:20,d:1},canette:{nom:"Canette",pl:"Canettes",p:25,w:16,d:1},carton:{nom:"Carton",pl:"Cartons",p:50,w:12,d:1},verre:{nom:"Bouteille en verre",pl:"Bouteilles en verre",p:25,w:8,d:1},sac:{nom:"Sac de riz vide",pl:"Sacs de riz vides",p:50,w:6,d:1},ferraille:{nom:"Ferraille",pl:"Ferraille",p:150,w:6,d:1},pneu:{nom:"Vieux pneu",pl:"Vieux pneus",p:200,w:2,d:1},bois:{nom:"Bois sec",pl:"Bois sec",p:50,w:8,d:0},mangue:{nom:"Mangue tomb\xE9e",pl:"Mangues tomb\xE9es",p:75,w:8,d:0},coco:{nom:"Noix de coco",pl:"Noix de coco",p:125,w:6,d:0},portefeuille:{nom:"Portefeuille",pl:"Portefeuilles",p:0,w:.8,perdu:1},telephone:{nom:"T\xE9l\xE9phone",pl:"T\xE9l\xE9phones",p:0,w:.7,perdu:1}},Ur={mangues:{nom:"Mangues",a:50,r:75},bananes:{nom:"Bananes",a:25,r:50},cocos:{nom:"Noix de coco",a:100,r:150},mkatra:{nom:"Mkatra (galettes)",a:50,r:100},jus:{nom:"Jus de fruits",a:100,r:175}},ds={argent:5e3,bien:25},Sm=["Said","Ali","Fatima","Mariama","Ahmed","Zaharia","Mohamed","Anrifa","Ibrahim","Nassur","Echata","Youssouf","Halima","Abdou","Rachida","Moussa","Faouzia","Hamada"],Os=25,Oc=i=>Math.max(0,Math.round(i/Os)*Os),Vh=12,Em=1,wm="mv_eco",Bc=()=>({v:Em,argent:0,bien:0,bienFrac:0,panier:[],entreprises:[],guide:0,stats:{ramasses:0,rendus:0,vendus:0,gagne:0}}),Xe=nM();Fr=!1,vi=()=>{Fr=!0};zo=()=>Xe.entreprises.find(i=>i.type==="etal");En=i=>Math.round(i).toLocaleString("fr-FR")+" KMF";Nr=i=>document.querySelector(i),dt=(i,e={},...t)=>{let n=Object.assign(document.createElement(i),e);return n.append(...t),n},wn=(i,e,t="")=>{let n=dt("button",{textContent:i,className:t});return n.onclick=e,n}});var AM=Ym(()=>{gi();us();So();kp();Ir();bc();Ih();jp();Am();kh();var at=i=>document.querySelector(i),Hs=new URLSearchParams(location.search),rM=matchMedia("(pointer:coarse)").matches,ps=(i,e)=>{at("#bar i").style.width=(i*100).toFixed(1)+"%",e&&(at("#step").textContent=e)},oM=new qe("#c4d3dc"),gn,Kt,je,Pt,Vo,Vc,Xi,Yo,_i,zr,Gh,yi,hi,F={mode:"load",x:0,z:0,a:0,v:0,st:0,lx:0,ly:0,ped:0,wheel:0,y:0,pitch:0,roll:0,t:0,dist:0},Xc=[{pr:1.6,sh:2048,R:230},{pr:1.25,sh:1536,R:200},{pr:1,sh:1536,R:170},{pr:.85,sh:1024,R:140},{pr:.7,sh:1024,R:110},{pr:.62,sh:0,R:80}],Lt=rM?2:devicePixelRatio>1?1:2,Bo=0,Ho=0,Hc=0;try{let i=+localStorage.getItem("mv_q2");localStorage.getItem("mv_q2")!==null&&i>=0&&i<6&&(Lt=i)}catch{}Hs.has("q")&&(Lt=+Hs.get("q"));function qc(i){Lt=Ve(i,0,5);let e=Xc[Lt];gn.setPixelRatio(Math.min(e.pr,devicePixelRatio*(e.pr<1?e.pr:1))),Om(),e.sh!==Pt.shadow.mapSize.x&&e.sh&&(Pt.shadow.mapSize.set(e.sh,e.sh),Pt.shadow.map?.dispose(),Pt.shadow.map=null),Pt.castShadow=!!e.sh&&F.mode!=="load",Pt.shadow.needsUpdate=!0,!Je.perso&&hi&&(Object.assign(Je,pc(Lt)),Ar(),Gc("*"));try{localStorage.setItem("mv_q2",Lt)}catch{}}var Wh=0,kc=0,Rm={};function aM(i){if(F.mode!=="ride"||document.hidden||Hs.has("q")){kc=5,Bo=Ho=0;return}if((kc-=i)>0||(Bo+=Math.min(i,.1),++Ho<50))return;let e=Bo/Ho;Bo=Ho=0,e>1/28?(Hc=0,++Wh>1&&Lt<5&&(Wh=0,Rm[Lt]=F.t,qc(Lt+1),kc=1.5)):(Wh=0,e<1/38&&Lt>0&&!(F.t-Rm[Lt-1]<120)?++Hc>5&&(Hc=0,qc(Lt-1),kc=1.5):Hc=0)}function Om(){let i=innerWidth,e=innerHeight;gn.setSize(i,e,!1),je.aspect=i/e,je.fov=i<e?82:68,je.updateProjectionMatrix()}function cM(){let i=new Xn,e=new Xn,t=new Tt,n=new Tt,s="#1b1b1d",r="#c9ccd0",o="#1f7a4d",a="#8d6247",c="#f1ede2",u=new co([[-.33,.03,-.13],[-.24,.035,-.04],[-.1,.02,.02],[0,0,.03],[.1,.02,.02],[.24,.035,-.04],[.33,.03,-.13]].map(m=>new D(...m)));t.add(new ja(u,30,.0125,8),r),t.add(new kt(.021,.021,.12,10),s,ae(0,-.04,.03)),t.add(new xt(.05,.045,.07),s,ae(0,0,.03));for(let m of[-1,1]){let x=ae(m*.3,.034,-.095,0,m*-.72,0),g=(p,y,_)=>t.add(p,y,x.clone().multiply(_));g(new kt(.018,.018,.13,10),s,ae(0,0,-.02,Math.PI/2)),g(new xt(.012,.01,.13),r,ae(-m*.012,-.018,.06,.12,-m*.25)),g(new zn(.045,12,9),a,ae(0,.014,-.028,0,0,0,[.92,.62,1.12]));for(let p=0;p<4;p++)g(new Yn(.0115,.034,3,7),a,ae(m*.024-m*.004,.004,-.062+p*.023,0,0,m*.55));g(new Yn(.0125,.036,3,7),a,ae(-m*.022,.004,.012,Math.PI/2,-m*.4,0)),t.add(new kt(.036,.075,.95,14),c,ae(m*.375,-.045,-.61,Math.PI/2-.12,-m*.12,0)),t.add(new kt(.03,.034,.06,10),a,ae(m*.325,.03,-.15,Math.PI/2-.12,-m*.2,0))}t.add(new kt(.026,.026,.02,16),"#b9bcc0",ae(.09,.045,.02)),t.add(new zn(.026,14,7,0,7,0,1.5),"#d8dadd",ae(.09,.052,.02)),t.add(new xt(.2,.12,.012),"#8a5a34",ae(0,-.12,.13));for(let m=0;m<4;m++){t.add(new xt(.34,.012,.012),"#9c6b3f",ae(0,-.06-m*.045,.33)),t.add(new xt(.34,.012,.012),"#9c6b3f",ae(0,-.06-m*.045,.11));for(let x of[-1,1])t.add(new xt(.012,.012,.22),"#8a5a34",ae(x*.17,-.06-m*.045,.22))}for(let m=0;m<9;m++)for(let x of[.11,.33])t.add(new xt(.01,.17,.01),"#8a5a34",ae(-.16+m*.04,-.13,x));t.add(new xt(.33,.01,.22),"#7a4e2c",ae(0,-.21,.22)),t.add(new yn(.055,1),"#d98a2b",ae(-.07,-.15,.2)),t.add(new yn(.055,1),"#c9a63a",ae(.03,-.16,.25)),t.add(new yn(.05,1),"#d98a2b",ae(.08,-.16,.17));for(let m of[-1,1])t.add(new kt(.012,.012,.7,7),o,ae(m*.055,-.42,.17,-.3,0,0,[1,1.2,1]));e.add(new ot(t.geo(),_t.solid)),e.position.set(0,1.14,.72);let h=new Xn,l=.335;n.add(new Cs(l,.021,7,36),s),n.add(new Cs(l-.024,.009,5,36),r);for(let m=0;m<14;m++)n.add(new xt(.003,l*2-.05,.003),r,ae(0,0,0,0,0,m*Math.PI/14));let f=new ot(n.geo(),_t.solid);f.rotation.y=Math.PI/2,h.add(f),h.position.set(0,-.8,.36),e.add(h);let d=new Tt;return d.add(new kt(.017,.017,.75,8),o,ae(0,.8,.28,1.25)),i.add(new ot(d.geo(),_t.solid)),i.add(e),i.traverse(m=>{m.isMesh&&(m.castShadow=!0)}),i.userData={bar:e,w:h},i}var Qt={},on=null,Vn=null,jh=!1;function lM(){addEventListener("keydown",r=>{r.metaKey||r.ctrlKey||(Qt[r.code]=1,/Arrow|Space/.test(r.code)&&r.preventDefault(),Go(),r.code==="KeyM"&&Dm(),r.code==="KeyP"&&hi&&(hi.ouvert()?hi.fermer():hi.ouvrir()),r.code==="Escape"&&hi&&hi.fermer(),r.code==="Escape"&&(at("#map").hidden=!0),r.code==="KeyR"&&mM(),Im())}),addEventListener("keyup",r=>Qt[r.code]=0),addEventListener("blur",()=>{for(let r in Qt)Qt[r]=0});let i=at("#view"),e=at("#stick"),t=at("#stick i");i.addEventListener("pointerdown",r=>{Go(),i.setPointerCapture(r.pointerId),r.pointerType!=="mouse"&&!on&&r.clientX<innerWidth*.55?(on={id:r.pointerId,x:r.clientX,y:r.clientY,dx:0,dy:0},e.style.left=r.clientX+"px",e.style.top=r.clientY+"px",e.classList.add("on"),Im()):Vn||(Vn={id:r.pointerId,x:r.clientX,y:r.clientY})}),i.addEventListener("pointermove",r=>{if(on&&r.pointerId===on.id){let o=(r.clientX-on.x)/56,a=(r.clientY-on.y)/56,c=Math.max(1,Math.hypot(o,a));on.dx=o/c,on.dy=a/c,t.style.transform=`translate(${on.dx*44}px,${on.dy*44}px)`}else Vn&&r.pointerId===Vn.id&&(F.lx=Ve(F.lx-(r.clientX-Vn.x)*.0045,-2.7,2.7),F.ly=Ve(F.ly-(r.clientY-Vn.y)*.0035,-.7,.9),Vn.x=r.clientX,Vn.y=r.clientY,Vn.t=1)});let n=r=>{on&&r.pointerId===on.id&&(on=null,e.classList.remove("on"),e.style.left=e.style.top="",t.style.transform=""),Vn&&r.pointerId===Vn.id&&(Vn=null)};i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n);let s=at("#brake");s.onpointerdown=r=>{jh=!0,s.setPointerCapture(r.pointerId)},s.onpointerup=s.onpointercancel=()=>jh=!1,i.addEventListener("contextmenu",r=>r.preventDefault()),at("#mini").onclick=Dm,at("#close").onclick=()=>at("#map").hidden=!0,at("#snd").onclick=()=>{Go(),At.on=!At.on,at("#snd").textContent=At.on?"Son activ\xE9":"Son coup\xE9"},addEventListener("resize",Om)}var Cm=0,Im=()=>{F.mode==="ride"&&!Cm&&(Cm=1,setTimeout(()=>at("#help").classList.add("off"),3500))},At={on:!0};function Go(){if(At.c){At.c.state==="suspended"&&At.c.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;let e=At.c=new i,t=e.createBuffer(1,e.sampleRate*4,e.sampleRate),n=t.getChannelData(0),s=0;for(let o=0;o<n.length;o++)s=s*.96+(Math.random()*2-1)*.2,n[o]=s;let r=(o,a,c)=>{let u=e.createBufferSource(),h=e.createBiquadFilter(),l=e.createGain();return u.buffer=t,u.loop=!0,h.type=o,h.frequency.value=a,h.Q.value=c,l.gain.value=0,u.connect(h).connect(l).connect(e.destination),u.start(0,Math.random()*3),{g:l.gain,f:h.frequency}};At.wind=r("bandpass",420,.5),At.sea=r("lowpass",520,.3),At.tyre=r("highpass",1500,.4),At.pluie=r("highpass",900,.2)}var tf=0;function uM(i){if(!At.wind)return;let e=At.c.currentTime,t=At.on&&F.mode==="ride"?1:0,n=Math.abs(F.v);At.wind.g.setTargetAtTime(t*(.015+n*n*.0022),e,.2),At.wind.f.setTargetAtTime(300+n*45,e,.2),At.tyre.g.setTargetAtTime(t*n*.007*(F.off?2.2:1),e,.1),At.pluie.g.setTargetAtTime(t*Ne.pluie.value*.16,e,.6),At.sea.g.setTargetAtTime(t*(.03+.42*tf*(.62+.38*Math.sin(i*.7))),e,.3)}var Xh=.42;function hM(){let i=0;for(let e=0;e<3;e++){let t=!1;for(let n of Tc.near(F.x,F.z,2)){let s=n.length,r=1e9,o=0,a=0;for(let g=0;g<s;g+=2){let p=(g+2)%s,y=n[p]-n[g],_=n[p+1]-n[g+1],v=Ve(((F.x-n[g])*y+(F.z-n[g+1])*_)/(y*y+_*_||1),0,1),C=n[g]+y*v,w=n[g+1]+_*v,b=Math.hypot(F.x-C,F.z-w);b<r&&(r=b,o=C,a=w)}let c=Qd(n,F.x,F.z);if(!c&&r>=Xh)continue;let u=(F.x-o)/(r||1),h=(F.z-a)/(r||1);c&&(u=-u,h=-h),F.x=o+u*Xh,F.z=a+h*Xh,t=!0;let l=Math.sin(F.a)*u+Math.cos(F.a)*h;i=Math.max(i,-l*Math.sign(F.v||1));let f=-h,d=u,m=Math.sign(f*Math.sin(F.a)+d*Math.cos(F.a))||1,x=Math.atan2(f*m,d*m);F.a+=Math.atan2(Math.sin(x-F.a),Math.cos(x-F.a))*.09}if(!t)break}i>.15&&(F.v*=1-Ve(i,0,.9)*.5)}function fM(i){let e=Qt.ArrowUp||Qt.KeyW?1:0,t=Qt.ArrowDown||Qt.KeyS?1:0,n=(Qt.ArrowRight||Qt.KeyD?1:0)-(Qt.ArrowLeft||Qt.KeyA?1:0);on&&(e=Ve(-on.dy*1.3+.15,0,1),t=on.dy>.55?1:0,n=Math.sign(on.dx)*Math.max(0,Math.abs(on.dx)-.12)/.88);let s=Qt.Space||jh,r=Qt.ShiftLeft||Qt.ShiftRight;F.st+=(n-F.st)*(1-Math.exp(-i*(n?4.5:8)));let o=F.road=bn(F.x,F.z,14,4);F.off=!o||o.d>o.s.w/2+1.6;let a=Math.sin(F.a),c=Math.cos(F.a),u=(Ze(F.x+a*1.4,F.z+c*1.4)-Ze(F.x-a*1.4,F.z-c*1.4))/2.8,h=(r?15:9.5)*(F.off?.6:1)*Ve(1-u*2.2,.42,1.5);e&&(F.v+=(F.v<h?3.4*e*(1-Math.max(0,F.v)/h)+1*e:0)*i),F.v-=Ve(u,-.25,.25)*3.2*i*(F.v>.4?1:0),F.v-=F.v*(e?.02:.16)*i+(F.off?Math.sign(F.v)*.35*i:0),s||t&&F.v>.2?F.v-=Math.sign(F.v)*Math.min(Math.abs(F.v),9*i):t&&(F.v=Math.max(-1.6,F.v-2.4*i)),!e&&!t&&Math.abs(F.v)<.12&&(F.v=0),F.v=Math.min(F.v,19);let l=Math.abs(F.v);F.a-=F.st*Math.sign(F.v||1)*1.75*Math.min(1,l/2.2+(n&&l<.6?.42:0))/(1+l*.115)*i;for(let _ of Yo.cars){if(!_.R)continue;let v=F.x-_.x,C=F.z-_.z;if(v*v+C*C>16)continue;let w=Math.cos(_.a),b=Math.sin(_.a),R=v*w-C*b,S=v*b+C*w;if(Math.abs(R)<1.2&&Math.abs(S)<2.5){let M=1.2-Math.abs(R),T=2.5-Math.abs(S);if(M<T){let L=Math.sign(R||1)*M;F.x+=L*w,F.z-=L*b}else{let L=Math.sign(S||1)*T;F.x+=L*b,F.z+=L*w}F.v*=.6}}let f=F.x,d=F.z;F.x+=Math.sin(F.a)*F.v*i,F.z+=Math.cos(F.a)*F.v*i,hM();let m=26;(F.x<se.x0+m||F.x>se.x1-m||F.z<se.z0+m||F.z>se.z1-m)&&(F.x=Ve(F.x,se.x0+m,se.x1-m),F.z=Ve(F.z,se.z0+m,se.z1-m),F.v*=.8,Yc("Fin de la zone","Le reste de Ngazidja viendra plus tard. Fais demi-tour.")),Ze(F.x,F.z)<.25&&(F.x=f,F.z=d,F.v*=-.25,Yc("C\u2019est la mer !","Le v\xE9lo ne flotte pas.")),F.dist+=Math.abs(F.v)*i,F.wheel+=F.v*i/.335,e&&(F.ped+=i*(3+l*.55));let x=.55,g=Ze(F.x+a*x,F.z+c*x),p=Ze(F.x-a*x,F.z-c*x),y=(g+p)/2+(F.off?.05:.17);F.y=Math.abs(F.y-y)>3?y:st(F.y,y,1-Math.exp(-i*16)),F.pitch=st(F.pitch,Math.atan2(g-p,x*2),1-Math.exp(-i*7)),F.roll=st(F.roll,F.st*Math.min(.24,l*.026),1-Math.exp(-i*6)),!Vn&&l>1&&(F.lx*=Math.exp(-i*1.5),F.ly*=Math.exp(-i*1.5))}var Pm=new Xt(0,0,0,"YXZ");function Bm(i,e){let t=Math.sin(F.ped*2)*.008*Ve(F.v/5,0,1),n=F.off?Math.sin(F.dist*7)*.006:0;i.set(F.x-Math.sin(F.a)*.12,F.y+1.63+t+n,F.z-Math.cos(F.a)*.12),Pm.set(F.pitch*.8-.17+F.ly,F.a+Math.PI+F.lx,-F.roll*.75+Math.sin(F.ped)*.004),e.setFromEuler(Pm)}function dM(){let i=Xi.userData;Xi.position.set(F.x,F.y,F.z),Xi.rotation.set(-F.pitch,F.a,F.roll*.8,"YXZ"),i.bar.rotation.y=-F.st*.38,i.w.children[0].rotation.set(0,Math.PI/2,0),i.w.rotation.x=F.wheel}var Wo=new D,Oo=new D,qh=new sn,Yh=new sn,Cn=null;function Xo(i,e,t,n,s=0){F.x=i,F.z=e,F.a=t,F.v=F.st=F.lx=F.ly=F.roll=F.pitch=0,F.y=Ze(i,e)+.17,Cn={t:0,dur:n,arc:s,p:je.position.clone(),q:je.quaternion.clone()},F.mode="fly",Xi.visible=!1,document.body.classList.remove("riding")}function pM(i){Cn.t+=Math.min(i,.05);let e=Ve(Cn.t/Cn.dur,0,1),t=e*e*e*(e*(e*6-15)+10);Bm(Oo,Yh);let n=ls(0,.86,e),s=Cn.p.y,r=Oo.y+(s-Oo.y)*Math.pow(1-t,1.35)+Math.sin(e*Math.PI)**2*Cn.arc;je.position.set(st(Cn.p.x,Oo.x,n),r,st(Cn.p.z,Oo.z,n));let o=Ze(je.position.x,je.position.z)+st(14,1.4,ls(.8,1,e));je.position.y<o&&(je.position.y=o),Wo.set(F.x+Math.sin(F.a)*14,F.y+1.2,F.z+Math.cos(F.a)*14);let a=new Ye().lookAt(je.position,Wo,je.up);qh.setFromRotationMatrix(a),je.position.distanceTo(Wo)<6&&qh.copy(Yh);let c=ls(0,.35,e);je.quaternion.copy(Cn.q).slerp(qh,c).slerp(Yh,ls(.72,1,e)),e>=1&&(F.mode="ride",Cn=null,Xi.visible=!0,document.body.classList.add("riding"),Bo=Ho=0)}function Hm(i,e,t,n){let s=n===0&&bn(i,e,170,0)||bn(i,e,160,1)||bn(i,e,400,2);if(!s)return[i,e,t||0];let r=Math.atan2(s.s.dx,s.s.dz);t===void 0&&s.d>3&&(t=Math.atan2(i-s.x,e-s.z)),t!==void 0&&Math.cos(r-t)<0&&(r+=Math.PI);let o=Math.min(1.6,s.s.w*.22);return[s.x-Math.cos(r)*o,s.z+Math.sin(r)*o,r]}function Qh(i,e,t,n){at("#map").hidden=!0,Go();let[s,r,o]=Hm(i,e,t,n),a=Math.hypot(s-F.x,r-F.z);Xo(s,r,o,Ve(2.6+a/900,3,6.5),Ve(a*.35,60,900))}function Lm(i){at("#map").hidden=!0,Go();let e=Math.hypot(i[0]-F.x,i[1]-F.z);Xo(...i,Ve(2.6+e/900,3,6.5),Ve(e*.35,60,900))}function mM(){if(F.mode!=="ride")return;let[i,e,t]=Hm(F.x,F.z,F.a);F.x=i,F.z=e,F.a=t,F.v=0}var jt=3,Gi;function gM(){let i=Gi=document.createElement("canvas");i.width=Math.ceil((se.x1-se.x0)/jt),i.height=Math.ceil((se.z1-se.z0)/jt);let e=i.getContext("2d"),t=se.nx,n=new ImageData(se.nx,se.nz),s=[[222,211,189],[176,190,132],[128,160,102],[240,224,180],[120,112,104]];for(let a=0;a<se.H.length;a++){let c=se.H[a],u=c<0?[92,160,186]:s[se.G[a]],h=c<0?1+Math.max(c,-20)*.012:Ve(1+((se.H[a+1]||c)-c)*.05,.8,1.15);n.data.set([u[0]*h,u[1]*h,u[2]*h,255],a*4)}let r=document.createElement("canvas");r.width=t,r.height=se.nz,r.getContext("2d").putImageData(n,0,0),e.drawImage(r,-se.cell/jt/2,-se.cell/jt/2,t*se.cell/jt,se.nz*se.cell/jt);let o=wp();o&&e.drawImage(o.img,(o.x0-se.x0)/jt,(o.z0-se.z0)/jt,o.size/jt,o.size/jt),e.lineCap=e.lineJoin="round";for(let[a,c]of[[1,"#5b4f3e"],[0,"#fffdf5"]])for(let u of Ns)if(!(u.c>2)){e.strokeStyle=!a&&u.c===0?"#f6cf6b":c,e.lineWidth=[3.6,2,1.2][u.c]+a*1.2,e.beginPath();for(let h=0;h<u.p.length;h+=2)e.lineTo((u.p[h]-se.x0)/jt,(u.p[h+1]-se.z0)/jt);e.stroke()}}function xM(){let i=at("#mini"),e=i.getContext("2d"),t=i.width;e.save(),e.fillStyle="#5ca0ba",e.fillRect(0,0,t,t),e.translate(t/2,t*.62),e.rotate(F.a-Math.PI),e.scale(1.5,1.5),e.drawImage(Gi,-(F.x-se.x0)/jt,-(F.z-se.z0)/jt),e.restore(),e.fillStyle="#c0392b",e.strokeStyle="#fff",e.lineWidth=3,e.beginPath(),e.moveTo(t/2,t*.62-13),e.lineTo(t/2+9,t*.62+9),e.lineTo(t/2,t*.62+4),e.lineTo(t/2-9,t*.62+9),e.closePath(),e.stroke(),e.fill()}var km;function Dm(){if(F.mode!=="ride")return;at("#map").hidden=!1;let i=at("#big"),e=i.getBoundingClientRect(),t=Math.min(2,devicePixelRatio);i.width=e.width*t,i.height=e.height*t;let n=i.getContext("2d"),s=Math.min(i.width/Gi.width,i.height/Gi.height),r=(i.width-Gi.width*s)/2,o=(i.height-Gi.height*s)/2;km={k:s,ox:r,oy:o,d:t},n.fillStyle="rgb(70,122,141)",n.fillRect(0,0,i.width,i.height),n.drawImage(Gi,r,o,Gi.width*s,Gi.height*s);let a=h=>r+(h-se.x0)/jt*s,c=h=>o+(h-se.z0)/jt*s;n.font=`600 ${12*t}px Figtree,"Segoe UI",sans-serif`,n.textAlign="center",n.lineJoin="round";let u=[];for(let h of Wi){let l=a(h.x),f=c(h.z);n.fillStyle="#c0392b",n.strokeStyle="#fff",n.lineWidth=2*t,n.beginPath(),n.arc(l,f,5*t,0,7),n.fill(),n.stroke();let d=n.measureText(h.n).width,m=[l-d/2,f-20*t,l+d/2,f-6*t];u.some(x=>m[0]<x[2]&&m[2]>x[0]&&m[1]<x[3]&&m[3]>x[1])||(u.push(m),n.lineWidth=3.5*t,n.strokeText(h.n,l,f-9*t),n.fillStyle="#2b2620",n.fillText(h.n,l,f-9*t))}if(zr)for(let h of zr.marques()){let l=a(h.x),f=c(h.z);n.fillStyle=h.c,n.strokeStyle="#1c2a30",n.lineWidth=2.5*t,n.beginPath(),n.arc(l,f,7*t,0,7),n.fill(),n.stroke(),n.lineWidth=3.5*t,n.strokeStyle="#fff",n.strokeText(h.n,l,f+22*t),n.fillStyle="#2b2620",n.fillText(h.n,l,f+22*t)}n.save(),n.translate(a(F.x),c(F.z)),n.rotate(Math.PI-F.a),n.fillStyle="#17324a",n.strokeStyle="#fff",n.beginPath(),n.moveTo(0,-11*t),n.lineTo(7*t,8*t),n.lineTo(0,4*t),n.lineTo(-7*t,8*t),n.closePath(),n.stroke(),n.fill(),n.restore()}var Wi=[];function vM(){let i=(r,o,a,c)=>{let u=se.pois.find(h=>o.test(h[1]));u&&Wi.push({n:r,x:u[2],z:u[3],look:a,info:c})};i("Ancienne Mosqu\xE9e du Vendredi",/^Ancienne Mosqu/,void 0,"Au bord du vieux port, elle remonte \xE0 1427."),i("Grande Mosqu\xE9e",/^Grande Mosquée$/,void 0,"Au c\u0153ur de la m\xE9dina, \xE0 Badjanani.");let e=Cr.find(r=>r.k===21),t=Wi.find(r=>r.n==="Grande Mosqu\xE9e");e&&t&&(t.x=e.cx,t.z=e.cz),i("March\xE9 Volo-Volo",/Volovolo/i,void 0,"Le grand march\xE9 de Moroni."),i("Palais de Justice",/^Palais de Justice/),i("Mus\xE9e des Comores",/^Mus[ée]e des Comores/i),i("Universit\xE9",/^Université des Comores/),i("Corniche",/^Café de la Corniche/,void 0,"La route du bord de mer."),i("Gare du Nord",/^Gare du Nord/),i("Itsandra",/Itsandra Sim|^Sim Sim/,void 0,"Le village voisin, avec sa plage."),i("Iconi",/Poste d.Iconi/,void 0,"L\u2019ancienne capitale du Bambao."),i("Mvouni",/^Mvouni/),i("Hamramba",/^École Française/);let n=Wi.find(r=>/Volo/.test(r.n));if(n){let r=-1;for(let o=0;o<6.28;o+=.1)for(let a=10;a<125;a+=12){let c=bn(n.x+Math.cos(o)*a,n.z+Math.sin(o)*a,9,1);if(c)for(let u of[0,Math.PI]){let h=Math.atan2(c.s.dx,c.s.dz)+u,l=c.x-Math.cos(h)*1.2,f=c.z+Math.sin(h)*1.2,d=0;for(let m of _i.pools[3].h.near(l,f,50)){let x=m[0]-l,g=m[2]-f,p=Math.hypot(x,g);p<48&&(x*Math.sin(h)+g*Math.cos(h))/p>.8&&!(zt(l+x/2,f+g/2)&1)&&(d+=1.5-p/48)}d>r&&(r=d,n.pose=[l,f,h])}}}let s=at("#list");for(let r of Wi){let o=document.createElement("button");o.textContent=r.n,o.onclick=()=>r.pose?Lm(r.pose):Qh(r.x,r.z,r.look,r.info?0:1),s.append(o)}at("#big").onclick=r=>{let o=r.target.getBoundingClientRect(),a=km,c=((r.clientX-o.left)*a.d-a.ox)/a.k*jt+se.x0,u=((r.clientY-o.top)*a.d-a.oy)/a.k*jt+se.z0;if(!(c<se.x0||c>se.x1||u<se.z0||u>se.z1)){for(let h of Wi)if(Math.hypot(h.x-c,h.z-u)<14*a.d/a.k*jt){if(h.pose)return Lm(h.pose);c=h.x,u=h.z;break}Qh(c,u)}}}var Um,$h="";function Yc(i,e){if($h===i)return;$h=i;let t=at("#toast");t.innerHTML="";let n=document.createElement("b");n.textContent=i,t.append(n,e||""),t.classList.add("on"),clearTimeout(Um),Um=setTimeout(()=>{t.classList.remove("on"),setTimeout(()=>$h="",4e3)},4200)}var Nm=new Set,Zh=0;function _M(i){if(Zh+=i,at("#kmh").textContent=Math.round(Math.abs(F.v)*3.6),Zh<.12)return;Zh=0,xM();let e=F.road,t="",n=750;for(let o of se.pois)if(o[0]==="q"){let a=Math.hypot(o[2]-F.x,o[3]-F.z);a<n&&o[1]!=="Moroni"&&(n=a,t=o[1])}let s=e&&e.s.n?e.s.n:"";at("#street").textContent=s||t||"Moroni",at("#area").textContent=s&&t?t:s?"Moroni":"";for(let o of Wi)o.info&&!Nm.has(o.n)&&Math.hypot(o.x-F.x,o.z-F.z)<60&&(Nm.add(o.n),Yc(o.n,o.info));let r=0;for(let o=0;o<6.2;o+=.785)for(let a of[25,70,140])Ze(F.x+Math.cos(o)*a,F.z+Math.sin(o)*a)<0&&(r+=a===25?.3:a===70?.14:.06);tf=Math.min(1,r)}function yM(){if(!Pt.castShadow)return;let i=je.position.y-Ze(je.position.x,je.position.z),e=Ve(45+i*1.3,58,1500),t=Pt.shadow.camera,n=Wo.set(0,0,-1).applyQuaternion(je.quaternion);n.y=0,n.normalize();let s=je.position.x+n.x*e*.68,r=je.position.z+n.z*e*.68,o=2*e/Pt.shadow.mapSize.x*4;s=Math.round(s/o)*o,r=Math.round(r/o)*o;let a=Ze(s,r);Math.abs(t.right-e)>e*.02&&(t.left=t.bottom=-e,t.right=t.top=e,t.near=1,t.far=e*6+600,t.updateProjectionMatrix()),Pt.shadow.normalBias=Ve(e*.0016,.05,1.2),Pt.target.position.set(s,a,r),Pt.position.copy(hs).multiplyScalar(e*3+200).add(Pt.target.position),Pt.target.updateMatrixWorld()}var ko=!1,$c=0;function MM(){let i=Date.now()+(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&+Hs.get("decal")||0)*6e4,e=Zp(i),t=at("#bande"),n=at("#priere");if(e&&e.bientot){let s=e.bientot,r=Math.max(1,Math.ceil((s.debut-i)/6e4));t.textContent=`La pri\xE8re de ${s.nom} commence dans ${r} min (${Lr(s.debut)}, ${Ro()}). Le jeu s\u2019arr\xEAtera \xE0 ce moment-l\xE0 pour que chacun aille prier, et reprendra vers ${Lr(s.fin)}.`,t.hidden=!1}else t.hidden=!0;document.body.classList.toggle("bande",!t.hidden),ko=!!(e&&e.ferme),n.hidden=!ko;for(let s of["#ecop","#fxp","#map","#act"])at(s).inert=ko;if(ko){let s=e.ferme;at("#pr-t").textContent=`C\u2019est l\u2019heure de la pri\xE8re de ${s.nom}`,at("#pr-m").innerHTML="",at("#pr-m").append("Va prier, le jeu est en pause jusqu\u2019\xE0 ",Object.assign(document.createElement("b"),{textContent:Lr(s.fin)}),`, ${Ro()}.`);for(let o in Qt)Qt[o]=0;At.c&&At.c.state==="running"&&At.c.suspend()}else At.c&&At.c.state==="suspended"&&document.hasFocus()&&At.c.resume()}var qo=null;function Gc(i){if((i==="*"||i==="matiere")&&qo!==Je.matiere){let e={..._t};qo=Je.matiere,Th(qo),Kt.traverse(t=>{for(let n in e)t.material===e[n]&&(t.material=_t[n]),t.customDepthMaterial===e[n]&&(t.customDepthMaterial=_t[n])})}if(i==="*"||i==="ombres"){let e=Je.ombres?Qu:go;gn.shadowMap.type!==e&&(gn.shadowMap.type=e,Pt.shadow.needsUpdate=!0,Kt.traverse(t=>{if(t.material)for(let n of[].concat(t.material))n.needsUpdate=!0}))}}var bM=new D(-2500,1750,1500),SM=new D(420,60,-60),Fm=0,ef=0,Wc=0,zm=0,EM=0;function Vm(i){requestAnimationFrame(Vm);let e=(i-ef)/1e3;if(ef=i,i-$c>1e3&&($c=i,MM()),ko)return;if(F.mode==="load"){if(i-zm<130)return;zm=i}let t=Ve(e,.001,F.mode==="load"?.2:.05);F.t+=t,Ot.time.value=F.t,Gm(t),aM(Math.min(e,.25))}function Gm(i){if(Ot.wave.value<Wc&&(Ot.wave.value=Math.min(Wc,Ot.wave.value+i*Math.max(260,(Wc-Ot.wave.value)*1.4))),F.mode==="load"){Fm+=i;let s=1-Math.exp(-Fm*.03);je.position.copy(bM).lerp(Wo.set(-900,760,620),s),je.lookAt(SM)}else F.mode==="fly"&&pM(i);if(F.mode==="ride"){let s=Math.ceil(i/.02);for(let r=0;r<s;r++)fM(i/s);dM(),Bm(je.position,je.quaternion),_M(i)}zr&&zr.update(i,F.t);let e=je.position.y-Math.max(0,Ze(je.position.x,je.position.z)),t=F.mode==="ride"?.12:Ve(e*.05,.3,20);if(Math.abs(je.near-t)>t*.1&&(je.near=t,je.updateProjectionMatrix()),Vc.position.copy(je.position),Vo.position.x=je.position.x,Vo.position.z=je.position.z,F.mode!=="load"){let s=F.mode==="ride"||Cn&&Cn.t/Cn.dur>.45;if(ym(F.x,F.z,Xc[Lt].R,s),s&&bm(F.x,F.z),Yo.update(i,F.x,F.z,F.t,F,F.mode==="fly"&&Cn.t<.1),_i.wires.visible=e<120,F.mode==="ride"){let r=[9e3,7e3,6e3,5e3,4e3,3e3][Lt];for(let a of No)a.visible=a.boundingSphere.center.distanceTo(je.position)<r;let o=[9e3,6e3,4200,3e3,2300,1800][Lt];for(let a of Rc){let c=a.geometry.boundingSphere;a.visible=c.center.distanceTo(je.position)-c.radius<(a.userData.det?260:o)}}else{for(let r of No)r.visible=!0;for(let r of Rc)r.visible=!r.userData.det||e<250}_i.boats.position.y=Math.sin(F.t*1.1)*.08,_i.dhows.position.y=Math.sin(F.t*.8)*.12}F.mode!=="load"&&Tp(je.position.x,je.position.z,e<600),yi.update(i,{S:F,traffic:Yo,stalls:_i&&_i.stalls,h:e,onSlope:Fc}),(++EM%[1,1,2,2,3,3][Lt]===0||yi.update.pas)&&(yM(),Pt.shadow.needsUpdate=!0,yi.update.pas=!1),uM(F.t),je.updateMatrixWorld(),Ne.sunV.value.copy(hs).transformDirection(je.matrixWorldInverse);let n=Ne.mouille.value>.15&&F.mode==="ride"?Ze(F.x,F.z)+.19:tf>.02&&e<60?0:null;Je.reflets&&F.mode==="ride"&&n!==null?lp(gn,Kt,je,n,[Xi,_i.wires,...yi.cacher,...n?[]:[Vo]],Lt<2?.5:.33,n?170:420):Ne.refOn.value=0,fp(gn,Kt,je,hs,Math.abs(F.v),F.t,Lt,F.mode==="load"),hi&&hi.image(i)}var Jh=()=>new Promise(i=>{let e=new MessageChannel;e.port1.onmessage=i,e.port2.postMessage(0)}),Bs=()=>new Promise(i=>{let e=0,t=()=>e++||i();requestAnimationFrame(t),setTimeout(t,120)});function Kh(){let i=Ao();at("#prlieu").textContent="Lieu des pri\xE8res : "+(i.choisi?i.geo?"ma position":i.nom:"\xE0 choisir")}async function wM(){Kp()&&Lh(()=>{$c=0,Kh()}),Kh(),at("#prlieu").onclick=()=>Lh(()=>{$c=0,Kh()}),gn=new Ba({canvas:at("#view"),antialias:!0,powerPreference:"high-performance"}),gn.shadowMap.enabled=!0,gn.shadowMap.type=go,gn.toneMapping=th,gn.toneMappingExposure=1.02,gn.info.autoReset=!0,Kt=new cs,Kt.fog=new Ha(oM,6e-5),je=new an(68,1,8,6e4),Pt=new ic("#ffe9c8",3.5),Pt.castShadow=!1,Pt.shadow.autoUpdate=!1,Gh=new nc("#bcd7f2","#a8967a",1.8),Kt.add(Pt,Pt.target,Gh),qc(Lt),ap(Lt),Ar(),await $d(t=>ps(t*.22,"Le relief de Ngazidja")),ps(.24,"La photo vue du ciel"),await Sp(gn),Zd(),qo=Je.matiere,Th(qo),Np(Kt),Vc=Op(),Vo=Bp(),Kt.add(Vc,Vo),yi=Hp({renderer:gn,scene:Kt,camera:je,sun:Pt,hemi:Gh,ciel:Vc}),ps(.3,"Les rues"),requestAnimationFrame(t=>{ef=t,Vm(t)}),await Bs(),await Bs(),document.body.classList.add("seen"),Dp(),await Jh(),Up(Kt),await Bs();let i=performance.now();for(let t of Lp(Kt))Wc=t.d,ps(.35+t.p*.4,`${Math.round(t.p*se.nb).toLocaleString("fr-FR")} b\xE2timents`),performance.now()-i>45&&(await Jh(),i=performance.now());cp(Jd(),se.x0,se.z0),Fp(Kt),await Bs();for(let t of _m(Kt,gn))ps(.76+t*.16,"Cocotiers et manguiers"),performance.now()-i>45&&(await Jh(),i=performance.now());ps(.94,"March\xE9s, taxis et bateaux"),await Bs(),_i=Mm(Kt),Yo=new Nc(Kt),Xi=cM(),Xi.visible=!1,Kt.add(Xi),yi.preparer(),yi.poserLampes(_i.lampes),yi.creerFaisceaux(25),gM(),vM(),lM(),hi=dp(Gc,()=>Lt,()=>yi.pleuvoir()),at("#fxb").onclick=()=>{at("#map").hidden=!0,hi.ouvrir()},Gc("*"),zr=Tm({scene:Kt,S:F,keys:Qt,toast:Yc,places:Wi}),ps(.98,"On descend"),await Bs();let e=TM();for(Hs.has("pos")&&(e=Hs.get("pos").split(",").map(Number));Ot.wave.value<3200;)await Bs();ps(1),document.body.classList.add("ready"),F.mode="fly",Pt.castShadow=!!Xc[Lt].sh,Hs.has("pos")?Xo(...e,.2):Xo(...e,8.5),window.G={S:F,eco:zr,amb:yi,FX:Je,FXU:Ne,appliquerFX:Gc,syncU:Ar,props:_i,camera:je,renderer:gn,scene:Kt,W:se,goTo:Qh,PLACES:Wi,keys:Qt,tick:Gm,TIERS:Xc,setTier:qc,get tier(){return Lt},landmarks:Cr,nearRoad:bn,flyTo:Xo,traffic:Yo,occAt:zt,far:No}}function TM(){let i=Cr.find(o=>o.k===20),e=null,t=-1e9;for(let o=0;o<6.28;o+=.13)for(let a of[40,50,60,75,90,105]){let c=bn(i.cx+Math.cos(o)*a,i.cz+Math.sin(o)*a,14,1);if(!c)continue;let u=Math.atan2(i.cx-c.x,i.cz-c.z),h=Math.atan2(c.s.dx,c.s.dz);Math.cos(h-u)<0&&(h+=Math.PI);let l=0;for(let m=.1;m<.85;m+=.05)zt(st(c.x,i.cx,m),st(c.z,i.cz,m))&1&&l++;let f=Math.hypot(i.cx-c.x,i.cz-c.z),d=Math.cos(h-u)*7-l*.6-(f<32?3:0)-(c.s.c,0);d>t&&(t=d,e=[c.x,c.z,h])}let[n,s,r]=e;return[n-Math.cos(r)*1.2,s+Math.sin(r)*1.2,r]}wM().catch(i=>{console.error(i),at("#step").textContent=/WebGL/i.test(i.message)?"Ce navigateur ne sait pas afficher la 3D. Essaie avec Chrome ou Safari \xE0 jour.":"Le chargement a \xE9chou\xE9. V\xE9rifie ta connexion et recharge la page.",at("#bar").style.display="none"})});export default AM();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

var Un=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var V0=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function kr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function ln(n,e,t){return Math.max(e,Math.min(t,n))}function Ag(n,e){return(n%e+e)%e}function Tl(n,e,t){return(1-t)*n+t*e}function oo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Sp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rg(){let n=bo("canvas");return n.style.display="block",n}function mo(n){n in ad||(ad[n]=!0,console.warn(n))}function Cg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Pg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ig(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Rl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Pl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ns.fromArray(n,r);let a=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),c=e.dot(Ns),l=t.dot(Ns),h=i.dot(Ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Gl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Vg(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Gg(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ln(n,-65504,65504),Zi.floatView[0]=n;let e=Zi.uint32View[0],t=e>>23&511;return Zi.baseTable[t]+((e&8388607)>>Zi.shiftTable[t])}function Wg(n){let e=n>>10;return Zi.uint32View[0]=Zi.mantissaTable[Zi.offsetTable[e]+(n&1023)]+Zi.exponentTable[e],Zi.floatView[0]}function qg(n,e,t,i,s,r,o,a){let c;if(e.side===Mn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Ms,a),c===null)return null;Da.copy(a),Da.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Da);return l<t.near||l>t.far?null:{distance:l,point:Da.clone(),object:n}}function Ua(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Ca),n.getVertexPosition(c,Pa),n.getVertexPosition(l,Ia);let h=qg(n,e,t,i,Ca,Pa,Ia,Ed);if(h){let u=new D;Vs.getBarycoord(Ed,Ca,Pa,Ia,u),s&&(h.uv=Vs.getInterpolatedAttribute(s,a,c,l,u,new _e)),r&&(h.uv1=Vs.getInterpolatedAttribute(r,a,c,l,u,new _e)),o&&(h.normal=Vs.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};Vs.getNormal(Ca,Pa,Ia,f.normal),h.face=f,h.barycoord=u}return h}function Ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=Ur(n[t]);for(let s in i)e[s]=i[s]}return e}function Yg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Tp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}function Ap(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Qg(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function Uv(n,e,t,i,s,r,o){let a=new Ze(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,v=p(y);v===null?m(a,c):v&&v.isColor&&(m(v,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,_){let v=p(_);v&&(v.isCubeTexture||v.mapping===wc)?(h===void 0&&(h=new ot(new St(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Ur(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Os.copy(_.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(Os)),h.material.toneMapped=ht.getTransfer(v.colorSpace)!==Tt,(u!==v||f!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ot(new An(2,2),new en({name:"BackgroundMaterial",uniforms:Ur(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ht.getTransfer(v.colorSpace)!==Tt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,_){y.getRGB(Fa,Tp(n)),i.buffers.color.setClear(Fa.r,Fa.g,Fa.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:x,addToRenderList:g}}function Nv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,A,L,N,z){let B=!1,F=u(N,L,A);r!==F&&(r=F,l(r.object)),B=d(b,N,L,z),B&&p(b,N,L,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(b,A,L,N),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,A,L){let N=L.wireframe===!0,z=i[b.id];z===void 0&&(z={},i[b.id]=z);let B=z[A.id];B===void 0&&(B={},z[A.id]=B);let F=B[N];return F===void 0&&(F=f(c()),B[N]=F),F}function f(b){let A=[],L=[],N=[];for(let z=0;z<t;z++)A[z]=0,L[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:N,object:b,attributes:{},index:null}}function d(b,A,L,N){let z=r.attributes,B=A.attributes,F=0,J=L.getAttributes();for(let k in J)if(J[k].location>=0){let de=z[k],ve=B[k];if(ve===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor)),de===void 0||de.attribute!==ve||ve&&de.data!==ve.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function p(b,A,L,N){let z={},B=A.attributes,F=0,J=L.getAttributes();for(let k in J)if(J[k].location>=0){let de=B[k];de===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(de=b.instanceColor));let ve={};ve.attribute=de,de&&de.data&&(ve.data=de.data),z[k]=ve,F++}r.attributes=z,r.attributesNum=F,r.index=N}function x(){let b=r.newAttributes;for(let A=0,L=b.length;A<L;A++)b[A]=0}function g(b){m(b,0)}function m(b,A){let L=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;L[b]=1,N[b]===0&&(n.enableVertexAttribArray(b),N[b]=1),z[b]!==A&&(n.vertexAttribDivisor(b,A),z[b]=A)}function y(){let b=r.newAttributes,A=r.enabledAttributes;for(let L=0,N=A.length;L<N;L++)A[L]!==b[L]&&(n.disableVertexAttribArray(L),A[L]=0)}function _(b,A,L,N,z,B,F){F===!0?n.vertexAttribIPointer(b,A,L,z,B):n.vertexAttribPointer(b,A,L,N,z,B)}function v(b,A,L,N){x();let z=N.attributes,B=L.getAttributes(),F=A.defaultAttributeValues;for(let J in B){let k=B[J];if(k.location>=0){let re=z[J];if(re===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),re!==void 0){let de=re.normalized,ve=re.itemSize,we=e.get(re);if(we===void 0)continue;let De=we.buffer,$=we.type,ue=we.bytesPerElement,Se=$===n.INT||$===n.UNSIGNED_INT||re.gpuType===Ch;if(re.isInterleavedBufferAttribute){let ge=re.data,Re=ge.stride,Ue=re.offset;if(ge.isInstancedInterleavedBuffer){for(let ae=0;ae<k.locationSize;ae++)m(k.location+ae,ge.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ae=0;ae<k.locationSize;ae++)g(k.location+ae);n.bindBuffer(n.ARRAY_BUFFER,De);for(let ae=0;ae<k.locationSize;ae++)_(k.location+ae,ve/k.locationSize,$,de,Re*ue,(Ue+ve/k.locationSize*ae)*ue,Se)}else{if(re.isInstancedBufferAttribute){for(let ge=0;ge<k.locationSize;ge++)m(k.location+ge,re.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ge=0;ge<k.locationSize;ge++)g(k.location+ge);n.bindBuffer(n.ARRAY_BUFFER,De);for(let ge=0;ge<k.locationSize;ge++)_(k.location+ge,ve/k.locationSize,$,de,ve*ue,ve/k.locationSize*ge*ue,Se)}}else if(F!==void 0){let de=F[J];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(k.location,de);break;case 3:n.vertexAttrib3fv(k.location,de);break;case 4:n.vertexAttrib4fv(k.location,de);break;default:n.vertexAttrib1fv(k.location,de)}}}}y()}function w(){I();for(let b in i){let A=i[b];for(let L in A){let N=A[L];for(let z in N)h(N[z].object),delete N[z];delete A[L]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let A=i[b.id];for(let L in A){let N=A[L];for(let z in N)h(N[z].object),delete N[z];delete A[L]}delete i[b.id]}function T(b){for(let A in i){let L=i[A];if(L[b.id]===void 0)continue;let N=L[b.id];for(let z in N)h(N[z].object),delete N[z];delete L[b.id]}}function I(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Fv(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function zv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Gn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let I=T===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==pi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ii&&!I)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:w,maxSamples:S}}function Ov(n){let e=this,t=null,i=0,s=!1,r=!1,o=new di,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:i,_=y*4,v=m.clippingState||null;c.value=v,v=h(p,f,_,d);for(let w=0;w!==_;++w)v[w]=t[w];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Bv(n){let e=new WeakMap;function t(o,a){return a===du?o.mapping=Cr:a===pu&&(o.mapping=Pr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===du||a===pu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $u(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}function Hv(n){let e=[],t=[],i=[],s=n,r=n-br+1+Ad.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-br?c=Ad[o-n+br-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*d),_=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,I=S>2?0:-1,M=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];y.set(M,x*p*S),_.set(f,g*p*S);let b=[S,S,S,S,S,S];v.set(b,m*p*S)}let w=new ut;w.setAttribute("position",new At(y,x)),w.setAttribute("uv",new At(_,g)),w.setAttribute("faceIndex",new At(v,m)),e.push(w),s>br&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Pd(n,e,t){let i=new Tn(n,e,t);return i.texture.mapping=wc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function za(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function kv(n,e,t){let i=new Float32Array(Gs),s=new D(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zh(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Id(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zh(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Ld(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_s,depthTest:!1,depthWrite:!1})}function zh(){return`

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
	`}function Vv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===du||c===pu,h=c===Cr||c===Pr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Nr(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Nr(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Gv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&mo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Wv(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);for(let p in f.morphAttributes){let x=f.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)e.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let x=d[p];for(let g=0,m=x.length;g<m;g++)e.update(x[g],n.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let w=y[_+0],S=y[_+1],T=y[_+2];f.push(w,S,S,T,T,w)}}else if(p!==void 0){let y=p.array;x=p.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let w=_+0,S=_+1,T=_+2;f.push(w,S,S,T,T,w)}}else return;let g=new(Sp(f)?sc:ic)(f,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Xv(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),t.update(d,i,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,i,1)}function u(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*x[y];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Yv(n,e,t){let i=new WeakMap,s=new dt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let M=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*w*4*u),T=new Dr(S,v,w,u);T.type=Ii,T.needsUpdate=!0;let I=_*4;for(let b=0;b<u;b++){let A=g[b],L=m[b],N=y[b],z=v*w*4*b;for(let B=0;B<A.count;B++){let F=B*I;d===!0&&(s.fromBufferAttribute(A,B),S[z+F+0]=s.x,S[z+F+1]=s.y,S[z+F+2]=s.z,S[z+F+3]=0),p===!0&&(s.fromBufferAttribute(L,B),S[z+F+4]=s.x,S[z+F+5]=s.y,S[z+F+6]=s.z,S[z+F+7]=0),x===!0&&(s.fromBufferAttribute(N,B),S[z+F+8]=s.x,S[z+F+9]=s.y,S[z+F+10]=s.z,S[z+F+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new _e(v,w)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function $v(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}function Vr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ac(n,e){let t=Nd[e];t===void 0&&(t=new Int32Array(e),Nd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Zv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function Kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function Qv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;Od.set(i),n.uniformMatrix2fv(this.addr,!1,Od),nn(t,i)}}function e_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;zd.set(i),n.uniformMatrix3fv(this.addr,!1,zd),nn(t,i)}}function t_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;Fd.set(i),n.uniformMatrix4fv(this.addr,!1,Fd),nn(t,i)}}function n_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function s_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function o_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function a_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function c_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function u_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Dd.compareFunction=bp,r=Dd):r=Rp,t.setTexture2D(e||r,s)}function h_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Pp,s)}function f_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ip,s)}function d_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Cp,s)}function p_(n){switch(n){case 5126:return Zv;case 35664:return Jv;case 35665:return Kv;case 35666:return jv;case 35674:return Qv;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return c_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}function m_(n,e){n.uniform1fv(this.addr,e)}function g_(n,e){let t=Vr(e,this.size,2);n.uniform2fv(this.addr,t)}function x_(n,e){let t=Vr(e,this.size,3);n.uniform3fv(this.addr,t)}function v_(n,e){let t=Vr(e,this.size,4);n.uniform4fv(this.addr,t)}function __(n,e){let t=Vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function y_(n,e){let t=Vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function M_(n,e){let t=Vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function b_(n,e){n.uniform1iv(this.addr,e)}function S_(n,e){n.uniform2iv(this.addr,e)}function E_(n,e){n.uniform3iv(this.addr,e)}function w_(n,e){n.uniform4iv(this.addr,e)}function T_(n,e){n.uniform1uiv(this.addr,e)}function A_(n,e){n.uniform2uiv(this.addr,e)}function R_(n,e){n.uniform3uiv(this.addr,e)}function C_(n,e){n.uniform4uiv(this.addr,e)}function P_(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Rp,r[o])}function I_(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Pp,r[o])}function L_(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ip,r[o])}function D_(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cp,r[o])}function U_(n){switch(n){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return v_;case 35674:return __;case 35675:return y_;case 35676:return M_;case 5124:case 35670:return b_;case 35667:case 35671:return S_;case 35668:case 35672:return E_;case 35669:case 35673:return w_;case 5125:return T_;case 36294:return A_;case 36295:return R_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}function Bd(n,e){n.seq.push(e),n.map[e.id]=e}function N_(n,e,t){let i=n.name,s=i.length;for(jl.lastIndex=0;;){let r=jl.exec(i),o=jl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Bd(t,l===void 0?new Zu(a,n,e):new Ju(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Ku(a),Bd(t,u)),t=u}}}function Hd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function O_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function B_(n){ht._getMatrix(kd,ht.workingColorSpace,n);let e=`mat3( ${kd.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case Tc:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+O_(n.getShaderSource(e),o)}else return s}function H_(n,e){let t=B_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function k_(n,e){let t;switch(e){case hg:t="Linear";break;case fg:t="Reinhard";break;case dg:t="Cineon";break;case Rh:t="ACESFilmic";break;case mg:t="AgX";break;case gg:t="Neutral";break;case pg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function V_(){ht.getLuminanceCoefficients(Oa);let n=Oa.x.toFixed(4),e=Oa.y.toFixed(4),t=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function W_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function X_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function go(n){return n!==""}function Gd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function ju(n){return n.replace(q_,$_)}function $_(n,e){let t=at[e];if(t===void 0){let i=Y_.get(e);if(i!==void 0)t=at[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ju(t)}function Xd(n){return n.replace(Z_,J_)}function J_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function K_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===No?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Th?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===$i&&(e="SHADOWMAP_TYPE_VSM"),e}function j_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cr:case Pr:e="ENVMAP_TYPE_CUBE";break;case wc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Pr&&(e="ENVMAP_MODE_REFRACTION"),e}function ey(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ah:e="ENVMAP_BLENDING_MULTIPLY";break;case lg:e="ENVMAP_BLENDING_MIX";break;case ug:e="ENVMAP_BLENDING_ADD";break}return e}function ty(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ny(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=K_(t),l=j_(t),h=Q_(t),u=ey(t),f=ty(t),d=G_(t),p=W_(r),x=s.createProgram(),g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(go).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(go).join(`
`),m.length>0&&(m+=`
`)):(g=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),m=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ys?"#define TONE_MAPPING":"",t.toneMapping!==ys?at.tonemapping_pars_fragment:"",t.toneMapping!==ys?k_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,H_("linearToOutputTexel",t.outputColorSpace),V_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(go).join(`
`)),o=ju(o),o=Gd(o,t),o=Wd(o,t),a=ju(a),a=Gd(a,t),a=Wd(a,t),o=Xd(o),a=Xd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+g+o,v=y+m+a,w=Hd(s,s.VERTEX_SHADER,_),S=Hd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,w),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(w).trim(),z=s.getShaderInfoLog(S).trim(),B=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,S);else{let J=Vd(s,w,"vertex"),k=Vd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+J+`
`+k)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||z==="")&&(F=!1);F&&(A.diagnostics={runnable:B,programLog:L,vertexShader:{log:N,prefix:g},fragmentShader:{log:z,prefix:m}})}s.deleteShader(w),s.deleteShader(S),I=new Ar(s,x),M=X_(s,x)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,F_)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}function sy(n,e,t,i,s,r,o){let a=new nc,c=new Qu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,b,A,L,N){let z=L.fog,B=N.geometry,F=M.isMeshStandardMaterial?L.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||F),k=J&&J.mapping===wc?J.image.height:null,re=p[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let de=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ve=de!==void 0?de.length:0,we=0;B.morphAttributes.position!==void 0&&(we=1),B.morphAttributes.normal!==void 0&&(we=2),B.morphAttributes.color!==void 0&&(we=3);let De,$,ue,Se;if(re){let bt=Pi[re];De=bt.vertexShader,$=bt.fragmentShader}else De=M.vertexShader,$=M.fragmentShader,c.update(M),ue=c.getVertexShaderID(M),Se=c.getFragmentShaderID(M);let ge=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),Ue=N.isInstancedMesh===!0,ae=N.isBatchedMesh===!0,me=!!M.map,X=!!M.matcap,ee=!!J,C=!!M.aoMap,he=!!M.lightMap,Y=!!M.bumpMap,j=!!M.normalMap,oe=!!M.displacementMap,Ae=!!M.emissiveMap,Me=!!M.metalnessMap,P=!!M.roughnessMap,E=M.anisotropy>0,W=M.clearcoat>0,te=M.dispersion>0,le=M.iridescence>0,H=M.sheen>0,ie=M.transmission>0,ce=E&&!!M.anisotropyMap,ye=W&&!!M.clearcoatMap,Ye=W&&!!M.clearcoatNormalMap,xe=W&&!!M.clearcoatRoughnessMap,Ee=le&&!!M.iridescenceMap,Ne=le&&!!M.iridescenceThicknessMap,ze=H&&!!M.sheenColorMap,Ie=H&&!!M.sheenRoughnessMap,nt=!!M.specularMap,Ke=!!M.specularColorMap,wt=!!M.specularIntensityMap,U=ie&&!!M.transmissionMap,pe=ie&&!!M.thicknessMap,q=!!M.gradientMap,fe=!!M.alphaMap,be=M.alphaTest>0,Ce=!!M.alphaHash,it=!!M.extensions,Ht=ys;M.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Ht=n.toneMapping);let vn={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:De,fragmentShader:$,defines:M.defines,customVertexShaderID:ue,customFragmentShaderID:Se,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ae,batchingColor:ae&&N._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&N.instanceColor!==null,instancingMorph:Ue&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ge===null?n.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Hr,alphaToCoverage:!!M.alphaToCoverage,map:me,matcap:X,envMap:ee,envMapMode:ee&&J.mapping,envMapCubeUVHeight:k,aoMap:C,lightMap:he,bumpMap:Y,normalMap:j,displacementMap:f&&oe,emissiveMap:Ae,normalMapObjectSpace:j&&M.normalMapType===_g,normalMapTangentSpace:j&&M.normalMapType===Fh,metalnessMap:Me,roughnessMap:P,anisotropy:E,anisotropyMap:ce,clearcoat:W,clearcoatMap:ye,clearcoatNormalMap:Ye,clearcoatRoughnessMap:xe,dispersion:te,iridescence:le,iridescenceMap:Ee,iridescenceThicknessMap:Ne,sheen:H,sheenColorMap:ze,sheenRoughnessMap:Ie,specularMap:nt,specularColorMap:Ke,specularIntensityMap:wt,transmission:ie,transmissionMap:U,thicknessMap:pe,gradientMap:q,opaque:M.transparent===!1&&M.blending===Er&&M.alphaToCoverage===!1,alphaMap:fe,alphaTest:be,alphaHash:Ce,combine:M.combine,mapUv:me&&x(M.map.channel),aoMapUv:C&&x(M.aoMap.channel),lightMapUv:he&&x(M.lightMap.channel),bumpMapUv:Y&&x(M.bumpMap.channel),normalMapUv:j&&x(M.normalMap.channel),displacementMapUv:oe&&x(M.displacementMap.channel),emissiveMapUv:Ae&&x(M.emissiveMap.channel),metalnessMapUv:Me&&x(M.metalnessMap.channel),roughnessMapUv:P&&x(M.roughnessMap.channel),anisotropyMapUv:ce&&x(M.anisotropyMap.channel),clearcoatMapUv:ye&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&x(M.sheenRoughnessMap.channel),specularMapUv:nt&&x(M.specularMap.channel),specularColorMapUv:Ke&&x(M.specularColorMap.channel),specularIntensityMapUv:wt&&x(M.specularIntensityMap.channel),transmissionMapUv:U&&x(M.transmissionMap.channel),thicknessMapUv:pe&&x(M.thicknessMap.channel),alphaMapUv:fe&&x(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(j||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(me||fe),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:we,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ht,decodeVideoTexture:me&&M.map.isVideoTexture===!0&&ht.getTransfer(M.map.colorSpace)===Tt,decodeVideoTextureEmissive:Ae&&M.emissiveMap.isVideoTexture===!0&&ht.getTransfer(M.emissiveMap.colorSpace)===Tt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Qt,flipSided:M.side===Mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:it&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&M.extensions.multiDraw===!0||ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return vn.vertexUv1s=l.has(1),vn.vertexUv2s=l.has(2),vn.vertexUv3s=l.has(3),l.clear(),vn}function m(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)b.push(A),b.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let b=p[M.type],A;if(b){let L=Pi[b];A=$g.clone(L.uniforms)}else A=M.uniforms;return A}function w(M,b){let A;for(let L=0,N=h.length;L<N;L++){let z=h[L];if(z.cacheKey===b){A=z,++A.usedTimes;break}}return A===void 0&&(A=new ny(n,b,M,r),h.push(A)),A}function S(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:I}}function ry(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function oy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Yd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $d(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,p,x,g){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,f){t.length>1&&t.sort(u||oy),i.length>1&&i.sort(f||Yd),s.length>1&&s.sort(f||Yd)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ay(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new $d,n.set(i,[o])):s>=r.length?(o=new $d,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function cy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ze};break;case"SpotLight":t={position:new D,direction:new D,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function ly(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function hy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function fy(n){let e=new cy,t=ly(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new Je,o=new Je;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,y=0,_=0,v=0,w=0,S=0,T=0;l.sort(hy);for(let M=0,b=l.length;M<b;M++){let A=l[M],L=A.color,N=A.intensity,z=A.distance,B=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=L.r*N,u+=L.g*N,f+=L.b*N;else if(A.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(A.sh.coefficients[F],N);T++}else if(A.isDirectionalLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let J=A.shadow,k=t.get(A);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=A.shadow.matrix,y++}i.directional[d]=F,d++}else if(A.isSpotLight){let F=e.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(L).multiplyScalar(N),F.distance=z,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,i.spot[x]=F;let J=A.shadow;if(A.map&&(i.spotLightMap[w]=A.map,w++,J.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[x]=J.matrix,A.castShadow){let k=t.get(A);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=B,v++}x++}else if(A.isRectAreaLight){let F=e.get(A);F.color.copy(L).multiplyScalar(N),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=F,g++}else if(A.isPointLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let J=A.shadow,k=t.get(A);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,k.shadowCameraNear=J.camera.near,k.shadowCameraFar=J.camera.far,i.pointShadow[p]=k,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=A.shadow.matrix,_++}i.point[p]=F,p++}else if(A.isHemisphereLight){let F=e.get(A);F.skyColor.copy(A.color).multiplyScalar(N),F.groundColor.copy(A.groundColor).multiplyScalar(N),i.hemi[m]=F,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==d||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==y||I.numPointShadows!==_||I.numSpotShadows!==v||I.numSpotMaps!==w||I.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+w-S,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,I.directionalLength=d,I.pointLength=p,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=y,I.numPointShadows=_,I.numSpotShadows=v,I.numSpotMaps=w,I.numLightProbes=T,i.version=uy++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let _=l[m];if(_.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(_.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function Zd(n){let e=new fy(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function dy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Zd(n),e.set(s,[a])):r>=o.length?(a=new Zd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function gy(n,e,t){let i=new Eo,s=new _e,r=new _e,o=new dt,a=new wo({depthPacking:Nh}),c=new th,l={},h=t.maxTextureSize,u={[Ms]:Mn,[Mn]:Ms,[Qt]:Qt},f=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:py,fragmentShader:my}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ut;p.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ot(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=No;let m=this.type;this.render=function(S,T,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),L=n.state;L.setBlending(_s),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=m!==$i&&this.type===$i,z=m===$i&&this.type!==$i;for(let B=0,F=S.length;B<F;B++){let J=S[B],k=J.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let re=k.getFrameExtents();if(s.multiply(re),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,k.mapSize.y=r.y)),k.map===null||N===!0||z===!0){let ve=this.type!==$i?{minFilter:Wn,magFilter:Wn}:{};k.map!==null&&k.map.dispose(),k.map=new Tn(s.x,s.y,ve),k.map.texture.name=J.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let de=k.getViewportCount();for(let ve=0;ve<de;ve++){let we=k.getViewport(ve);o.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),L.viewport(o),k.updateMatrices(J,ve),i=k.getFrustum(),v(T,I,k.camera,J,this.type)}k.isPointLightShadow!==!0&&this.type===$i&&y(k,I),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(M,b,A)};function y(S,T){let I=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Tn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,I,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,I,d,x,null)}function _(S,T,I,M){let b=null,A=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)b=A;else if(b=I.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let L=b.uuid,N=T.uuid,z=l[L];z===void 0&&(z={},l[L]=z);let B=z[N];B===void 0&&(B=b.clone(),z[N]=B,T.addEventListener("dispose",w)),b=B}if(b.visible=T.visible,b.wireframe=T.wireframe,M===$i?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=n.properties.get(b);L.light=I}return b}function v(S,T,I,M,b){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===$i)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let N=e.update(S),z=S.material;if(Array.isArray(z)){let B=N.groups;for(let F=0,J=B.length;F<J;F++){let k=B[F],re=z[k.materialIndex];if(re&&re.visible){let de=_(S,re,M,b);S.onBeforeShadow(n,S,T,I,N,de,k),n.renderBufferDirect(I,null,N,de,S,k),S.onAfterShadow(n,S,T,I,N,de,k)}}}else if(z.visible){let B=_(S,z,M,b);S.onBeforeShadow(n,S,T,I,N,B,null),n.renderBufferDirect(I,null,N,B,S,null),S.onAfterShadow(n,S,T,I,N,B,null)}}let L=S.children;for(let N=0,z=L.length;N<z;N++)v(L[N],T,I,M,b)}function w(S){S.target.removeEventListener("dispose",w);for(let I in l){let M=l[I],b=S.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function vy(n,e){function t(){let U=!1,pe=new dt,q=null,fe=new dt(0,0,0,0);return{setMask:function(be){q!==be&&!U&&(n.colorMask(be,be,be,be),q=be)},setLocked:function(be){U=be},setClear:function(be,Ce,it,Ht,vn){vn===!0&&(be*=Ht,Ce*=Ht,it*=Ht),pe.set(be,Ce,it,Ht),fe.equals(pe)===!1&&(n.clearColor(be,Ce,it,Ht),fe.copy(pe))},reset:function(){U=!1,q=null,fe.set(-1,0,0,0)}}}function i(){let U=!1,pe=!1,q=null,fe=null,be=null;return{setReversed:function(Ce){if(pe!==Ce){let it=e.get("EXT_clip_control");pe?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT);let Ht=be;be=null,this.setClear(Ht)}pe=Ce},getReversed:function(){return pe},setTest:function(Ce){Ce?ge(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(Ce){q!==Ce&&!U&&(n.depthMask(Ce),q=Ce)},setFunc:function(Ce){if(pe&&(Ce=xy[Ce]),fe!==Ce){switch(Ce){case ou:n.depthFunc(n.NEVER);break;case au:n.depthFunc(n.ALWAYS);break;case cu:n.depthFunc(n.LESS);break;case Rr:n.depthFunc(n.LEQUAL);break;case lu:n.depthFunc(n.EQUAL);break;case uu:n.depthFunc(n.GEQUAL);break;case hu:n.depthFunc(n.GREATER);break;case fu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Ce}},setLocked:function(Ce){U=Ce},setClear:function(Ce){be!==Ce&&(pe&&(Ce=1-Ce),n.clearDepth(Ce),be=Ce)},reset:function(){U=!1,q=null,fe=null,be=null,pe=!1}}}function s(){let U=!1,pe=null,q=null,fe=null,be=null,Ce=null,it=null,Ht=null,vn=null;return{setTest:function(bt){U||(bt?ge(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(bt){pe!==bt&&!U&&(n.stencilMask(bt),pe=bt)},setFunc:function(bt,ci,ki){(q!==bt||fe!==ci||be!==ki)&&(n.stencilFunc(bt,ci,ki),q=bt,fe=ci,be=ki)},setOp:function(bt,ci,ki){(Ce!==bt||it!==ci||Ht!==ki)&&(n.stencilOp(bt,ci,ki),Ce=bt,it=ci,Ht=ki)},setLocked:function(bt){U=bt},setClear:function(bt){vn!==bt&&(n.clearStencil(bt),vn=bt)},reset:function(){U=!1,pe=null,q=null,fe=null,be=null,Ce=null,it=null,Ht=null,vn=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,w=null,S=null,T=new Ze(0,0,0),I=0,M=!1,b=null,A=null,L=null,N=null,z=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,J=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=J>=1):k.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=J>=2);let re=null,de={},ve=n.getParameter(n.SCISSOR_BOX),we=n.getParameter(n.VIEWPORT),De=new dt().fromArray(ve),$=new dt().fromArray(we);function ue(U,pe,q,fe){let be=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(U,Ce),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let it=0;it<q;it++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(pe+it,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return Ce}let Se={};Se[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),Se[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Se[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(n.DEPTH_TEST),o.setFunc(Rr),Y(!1),j(jf),ge(n.CULL_FACE),C(_s);function ge(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Re(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ue(U,pe){return u[U]!==pe?(n.bindFramebuffer(U,pe),u[U]=pe,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pe),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function ae(U,pe){let q=d,fe=!1;if(U){q=f.get(pe),q===void 0&&(q=[],f.set(pe,q));let be=U.textures;if(q.length!==be.length||q[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,it=be.length;Ce<it;Ce++)q[Ce]=n.COLOR_ATTACHMENT0+Ce;q.length=be.length,fe=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,fe=!0);fe&&n.drawBuffers(q)}function me(U){return p!==U?(n.useProgram(U),p=U,!0):!1}let X={[ks]:n.FUNC_ADD,[q0]:n.FUNC_SUBTRACT,[Y0]:n.FUNC_REVERSE_SUBTRACT};X[$0]=n.MIN,X[Z0]=n.MAX;let ee={[J0]:n.ZERO,[K0]:n.ONE,[j0]:n.SRC_COLOR,[su]:n.SRC_ALPHA,[sg]:n.SRC_ALPHA_SATURATE,[ng]:n.DST_COLOR,[eg]:n.DST_ALPHA,[Q0]:n.ONE_MINUS_SRC_COLOR,[ru]:n.ONE_MINUS_SRC_ALPHA,[ig]:n.ONE_MINUS_DST_COLOR,[tg]:n.ONE_MINUS_DST_ALPHA,[rg]:n.CONSTANT_COLOR,[og]:n.ONE_MINUS_CONSTANT_COLOR,[ag]:n.CONSTANT_ALPHA,[cg]:n.ONE_MINUS_CONSTANT_ALPHA};function C(U,pe,q,fe,be,Ce,it,Ht,vn,bt){if(U===_s){x===!0&&(Re(n.BLEND),x=!1);return}if(x===!1&&(ge(n.BLEND),x=!0),U!==X0){if(U!==g||bt!==M){if((m!==ks||v!==ks)&&(n.blendEquation(n.FUNC_ADD),m=ks,v=ks),bt)switch(U){case Er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yo:n.blendFunc(n.ONE,n.ONE);break;case Qf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ed:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Qf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ed:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,_=null,w=null,S=null,T.set(0,0,0),I=0,g=U,M=bt}return}be=be||pe,Ce=Ce||q,it=it||fe,(pe!==m||be!==v)&&(n.blendEquationSeparate(X[pe],X[be]),m=pe,v=be),(q!==y||fe!==_||Ce!==w||it!==S)&&(n.blendFuncSeparate(ee[q],ee[fe],ee[Ce],ee[it]),y=q,_=fe,w=Ce,S=it),(Ht.equals(T)===!1||vn!==I)&&(n.blendColor(Ht.r,Ht.g,Ht.b,vn),T.copy(Ht),I=vn),g=U,M=!1}function he(U,pe){U.side===Qt?Re(n.CULL_FACE):ge(n.CULL_FACE);let q=U.side===Mn;pe&&(q=!q),Y(q),U.blending===Er&&U.transparent===!1?C(_s):C(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let fe=U.stencilWrite;a.setTest(fe),fe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ae(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function j(U){U!==G0?(ge(n.CULL_FACE),U!==A&&(U===jf?n.cullFace(n.BACK):U===W0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),A=U}function oe(U){U!==L&&(F&&n.lineWidth(U),L=U)}function Ae(U,pe,q){U?(ge(n.POLYGON_OFFSET_FILL),(N!==pe||z!==q)&&(n.polygonOffset(pe,q),N=pe,z=q)):Re(n.POLYGON_OFFSET_FILL)}function Me(U){U?ge(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function P(U){U===void 0&&(U=n.TEXTURE0+B-1),re!==U&&(n.activeTexture(U),re=U)}function E(U,pe,q){q===void 0&&(re===null?q=n.TEXTURE0+B-1:q=re);let fe=de[q];fe===void 0&&(fe={type:void 0,texture:void 0},de[q]=fe),(fe.type!==U||fe.texture!==pe)&&(re!==q&&(n.activeTexture(q),re=q),n.bindTexture(U,pe||Se[U]),fe.type=U,fe.texture=pe)}function W(){let U=de[re];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function te(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ye(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ze(U){De.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),De.copy(U))}function Ie(U){$.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function nt(U,pe){let q=l.get(pe);q===void 0&&(q=new WeakMap,l.set(pe,q));let fe=q.get(U);fe===void 0&&(fe=n.getUniformBlockIndex(pe,U.name),q.set(U,fe))}function Ke(U,pe){let fe=l.get(pe).get(U);c.get(pe)!==fe&&(n.uniformBlockBinding(pe,fe,U.__bindingPointIndex),c.set(pe,fe))}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},re=null,de={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,w=null,S=null,T=new Ze(0,0,0),I=0,M=!1,b=null,A=null,L=null,N=null,z=null,De.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:Re,bindFramebuffer:Ue,drawBuffers:ae,useProgram:me,setBlending:C,setMaterial:he,setFlipSided:Y,setCullFace:j,setLineWidth:oe,setPolygonOffset:Ae,setScissorTest:Me,activeTexture:P,bindTexture:E,unbindTexture:W,compressedTexImage2D:te,compressedTexImage3D:le,texImage2D:Ee,texImage3D:Ne,updateUBOMapping:nt,uniformBlockBinding:Ke,texStorage2D:Ye,texStorage3D:xe,texSubImage2D:H,texSubImage3D:ie,compressedTexSubImage2D:ce,compressedTexSubImage3D:ye,scissor:ze,viewport:Ie,reset:wt}}function Jd(n,e,t,i){let s=_y(i);switch(t){case gp:return n*e;case vp:return n*e;case _p:return n*e*2;case Js:return n*e/s.components*s.byteLength;case Lh:return n*e/s.components*s.byteLength;case yp:return n*e*2/s.components*s.byteLength;case Dh:return n*e*2/s.components*s.byteLength;case xp:return n*e*3/s.components*s.byteLength;case Gn:return n*e*4/s.components*s.byteLength;case Uh:return n*e*4/s.components*s.byteLength;case $a:case Za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ja:case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xu:case _u:return Math.max(n,16)*Math.max(e,8)/4;case gu:case vu:return Math.max(n,8)*Math.max(e,8)/2;case yu:case Mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Tu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Au:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Du:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Uu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Nu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ja:case zu:case Ou:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Mp:case Bu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Hu:case ku:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _y(n){switch(n){case pi:case dp:return{byteLength:1,components:1};case Mo:case pp:case Yn:return{byteLength:2,components:1};case Ph:case Ih:return{byteLength:2,components:4};case Qi:case Ch:case Ii:return{byteLength:4,components:1};case mp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function yy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,E){return d?new OffscreenCanvas(P,E):bo("canvas")}function x(P,E,W){let te=1,le=Me(P);if((le.width>W||le.height>W)&&(te=W/Math.max(le.width,le.height)),te<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let H=Math.floor(te*le.width),ie=Math.floor(te*le.height);u===void 0&&(u=p(H,ie));let ce=E?p(H,ie):u;return ce.width=H,ce.height=ie,ce.getContext("2d").drawImage(P,0,0,H,ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+H+"x"+ie+")."),ce}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(P,E,W,te,le=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let H=E;if(E===n.RED&&(W===n.FLOAT&&(H=n.R32F),W===n.HALF_FLOAT&&(H=n.R16F),W===n.UNSIGNED_BYTE&&(H=n.R8)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(H=n.R8UI),W===n.UNSIGNED_SHORT&&(H=n.R16UI),W===n.UNSIGNED_INT&&(H=n.R32UI),W===n.BYTE&&(H=n.R8I),W===n.SHORT&&(H=n.R16I),W===n.INT&&(H=n.R32I)),E===n.RG&&(W===n.FLOAT&&(H=n.RG32F),W===n.HALF_FLOAT&&(H=n.RG16F),W===n.UNSIGNED_BYTE&&(H=n.RG8)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(H=n.RG8UI),W===n.UNSIGNED_SHORT&&(H=n.RG16UI),W===n.UNSIGNED_INT&&(H=n.RG32UI),W===n.BYTE&&(H=n.RG8I),W===n.SHORT&&(H=n.RG16I),W===n.INT&&(H=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(H=n.RGB8UI),W===n.UNSIGNED_SHORT&&(H=n.RGB16UI),W===n.UNSIGNED_INT&&(H=n.RGB32UI),W===n.BYTE&&(H=n.RGB8I),W===n.SHORT&&(H=n.RGB16I),W===n.INT&&(H=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),W===n.UNSIGNED_INT&&(H=n.RGBA32UI),W===n.BYTE&&(H=n.RGBA8I),W===n.SHORT&&(H=n.RGBA16I),W===n.INT&&(H=n.RGBA32I)),E===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),E===n.RGBA){let ie=le?Tc:ht.getTransfer(te);W===n.FLOAT&&(H=n.RGBA32F),W===n.HALF_FLOAT&&(H=n.RGBA16F),W===n.UNSIGNED_BYTE&&(H=ie===Tt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function v(P,E){let W;return P?E===null||E===Qi||E===Ir?W=n.DEPTH24_STENCIL8:E===Ii?W=n.DEPTH32F_STENCIL8:E===Mo&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Qi||E===Ir?W=n.DEPTH_COMPONENT24:E===Ii?W=n.DEPTH_COMPONENT32F:E===Mo&&(W=n.DEPTH_COMPONENT16),W}function w(P,E){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Wn&&P.minFilter!==kt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function S(P){let E=P.target;E.removeEventListener("dispose",S),I(E),E.isVideoTexture&&h.delete(E)}function T(P){let E=P.target;E.removeEventListener("dispose",T),b(E)}function I(P){let E=i.get(P);if(E.__webglInit===void 0)return;let W=P.source,te=f.get(W);if(te){let le=te[E.__cacheKey];le.usedTimes--,le.usedTimes===0&&M(P),Object.keys(te).length===0&&f.delete(W)}i.remove(P)}function M(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let W=P.source,te=f.get(W);delete te[E.__cacheKey],o.memory.textures--}function b(P){let E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let le=0;le<E.__webglFramebuffer[te].length;le++)n.deleteFramebuffer(E.__webglFramebuffer[te][le]);else n.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)n.deleteFramebuffer(E.__webglFramebuffer[te]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let W=P.textures;for(let te=0,le=W.length;te<le;te++){let H=i.get(W[te]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(W[te])}i.remove(P)}let A=0;function L(){A=0}function N(){let P=A;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),A+=1,P}function z(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function B(P,E){let W=i.get(P);if(P.isVideoTexture&&oe(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){let te=P.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(W,P,E);return}}t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function F(P,E){let W=i.get(P);if(P.version>0&&W.__version!==P.version){$(W,P,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function J(P,E){let W=i.get(P);if(P.version>0&&W.__version!==P.version){$(W,P,E);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function k(P,E){let W=i.get(P);if(P.version>0&&W.__version!==P.version){ue(W,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}let re={[bs]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[mu]:n.MIRRORED_REPEAT},de={[Wn]:n.NEAREST,[xg]:n.NEAREST_MIPMAP_NEAREST,[va]:n.NEAREST_MIPMAP_LINEAR,[kt]:n.LINEAR,[Sl]:n.LINEAR_MIPMAP_NEAREST,[Fn]:n.LINEAR_MIPMAP_LINEAR},ve={[yg]:n.NEVER,[Tg]:n.ALWAYS,[Mg]:n.LESS,[bp]:n.LEQUAL,[bg]:n.EQUAL,[wg]:n.GEQUAL,[Sg]:n.GREATER,[Eg]:n.NOTEQUAL};function we(P,E){if(E.type===Ii&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===kt||E.magFilter===Sl||E.magFilter===va||E.magFilter===Fn||E.minFilter===kt||E.minFilter===Sl||E.minFilter===va||E.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,re[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,re[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,re[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,de[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,de[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ve[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Wn||E.minFilter!==va&&E.minFilter!==Fn||E.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function De(P,E){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",S));let te=E.source,le=f.get(te);le===void 0&&(le={},f.set(te,le));let H=z(E);if(H!==P.__cacheKey){le[H]===void 0&&(le[H]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),le[H].usedTimes++;let ie=le[P.__cacheKey];ie!==void 0&&(le[P.__cacheKey].usedTimes--,ie.usedTimes===0&&M(E)),P.__cacheKey=H,P.__webglTexture=le[H].texture}return W}function $(P,E,W){let te=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=n.TEXTURE_3D);let le=De(P,E),H=E.source;t.bindTexture(te,P.__webglTexture,n.TEXTURE0+W);let ie=i.get(H);if(H.version!==ie.__version||le===!0){t.activeTexture(n.TEXTURE0+W);let ce=ht.getPrimaries(ht.workingColorSpace),ye=E.colorSpace===vs?null:ht.getPrimaries(E.colorSpace),Ye=E.colorSpace===vs||ce===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let xe=x(E.image,!1,s.maxTextureSize);xe=Ae(E,xe);let Ee=r.convert(E.format,E.colorSpace),Ne=r.convert(E.type),ze=_(E.internalFormat,Ee,Ne,E.colorSpace,E.isVideoTexture);we(te,E);let Ie,nt=E.mipmaps,Ke=E.isVideoTexture!==!0,wt=ie.__version===void 0||le===!0,U=H.dataReady,pe=w(E,xe);if(E.isDepthTexture)ze=v(E.format===Lr,E.type),wt&&(Ke?t.texStorage2D(n.TEXTURE_2D,1,ze,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,ze,xe.width,xe.height,0,Ee,Ne,null));else if(E.isDataTexture)if(nt.length>0){Ke&&wt&&t.texStorage2D(n.TEXTURE_2D,pe,ze,nt[0].width,nt[0].height);for(let q=0,fe=nt.length;q<fe;q++)Ie=nt[q],Ke?U&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Ie.width,Ie.height,Ee,Ne,Ie.data):t.texImage2D(n.TEXTURE_2D,q,ze,Ie.width,Ie.height,0,Ee,Ne,Ie.data);E.generateMipmaps=!1}else Ke?(wt&&t.texStorage2D(n.TEXTURE_2D,pe,ze,xe.width,xe.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe.width,xe.height,Ee,Ne,xe.data)):t.texImage2D(n.TEXTURE_2D,0,ze,xe.width,xe.height,0,Ee,Ne,xe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ke&&wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ze,nt[0].width,nt[0].height,xe.depth);for(let q=0,fe=nt.length;q<fe;q++)if(Ie=nt[q],E.format!==Gn)if(Ee!==null)if(Ke){if(U)if(E.layerUpdates.size>0){let be=Jd(Ie.width,Ie.height,E.format,E.type);for(let Ce of E.layerUpdates){let it=Ie.data.subarray(Ce*be/Ie.data.BYTES_PER_ELEMENT,(Ce+1)*be/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,Ce,Ie.width,Ie.height,1,Ee,it)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Ie.width,Ie.height,xe.depth,Ee,Ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,ze,Ie.width,Ie.height,xe.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Ie.width,Ie.height,xe.depth,Ee,Ne,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,ze,Ie.width,Ie.height,xe.depth,0,Ee,Ne,Ie.data)}else{Ke&&wt&&t.texStorage2D(n.TEXTURE_2D,pe,ze,nt[0].width,nt[0].height);for(let q=0,fe=nt.length;q<fe;q++)Ie=nt[q],E.format!==Gn?Ee!==null?Ke?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,Ie.width,Ie.height,Ee,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,q,ze,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?U&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Ie.width,Ie.height,Ee,Ne,Ie.data):t.texImage2D(n.TEXTURE_2D,q,ze,Ie.width,Ie.height,0,Ee,Ne,Ie.data)}else if(E.isDataArrayTexture)if(Ke){if(wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ze,xe.width,xe.height,xe.depth),U)if(E.layerUpdates.size>0){let q=Jd(xe.width,xe.height,E.format,E.type);for(let fe of E.layerUpdates){let be=xe.data.subarray(fe*q/xe.data.BYTES_PER_ELEMENT,(fe+1)*q/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,xe.width,xe.height,1,Ee,Ne,be)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ee,Ne,xe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,xe.width,xe.height,xe.depth,0,Ee,Ne,xe.data);else if(E.isData3DTexture)Ke?(wt&&t.texStorage3D(n.TEXTURE_3D,pe,ze,xe.width,xe.height,xe.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ee,Ne,xe.data)):t.texImage3D(n.TEXTURE_3D,0,ze,xe.width,xe.height,xe.depth,0,Ee,Ne,xe.data);else if(E.isFramebufferTexture){if(wt)if(Ke)t.texStorage2D(n.TEXTURE_2D,pe,ze,xe.width,xe.height);else{let q=xe.width,fe=xe.height;for(let be=0;be<pe;be++)t.texImage2D(n.TEXTURE_2D,be,ze,q,fe,0,Ee,Ne,null),q>>=1,fe>>=1}}else if(nt.length>0){if(Ke&&wt){let q=Me(nt[0]);t.texStorage2D(n.TEXTURE_2D,pe,ze,q.width,q.height)}for(let q=0,fe=nt.length;q<fe;q++)Ie=nt[q],Ke?U&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Ee,Ne,Ie):t.texImage2D(n.TEXTURE_2D,q,ze,Ee,Ne,Ie);E.generateMipmaps=!1}else if(Ke){if(wt){let q=Me(xe);t.texStorage2D(n.TEXTURE_2D,pe,ze,q.width,q.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Ne,xe)}else t.texImage2D(n.TEXTURE_2D,0,ze,Ee,Ne,xe);g(E)&&m(te),ie.__version=H.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ue(P,E,W){if(E.image.length!==6)return;let te=De(P,E),le=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+W);let H=i.get(le);if(le.version!==H.__version||te===!0){t.activeTexture(n.TEXTURE0+W);let ie=ht.getPrimaries(ht.workingColorSpace),ce=E.colorSpace===vs?null:ht.getPrimaries(E.colorSpace),ye=E.colorSpace===vs||ie===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Ye=E.isCompressedTexture||E.image[0].isCompressedTexture,xe=E.image[0]&&E.image[0].isDataTexture,Ee=[];for(let fe=0;fe<6;fe++)!Ye&&!xe?Ee[fe]=x(E.image[fe],!0,s.maxCubemapSize):Ee[fe]=xe?E.image[fe].image:E.image[fe],Ee[fe]=Ae(E,Ee[fe]);let Ne=Ee[0],ze=r.convert(E.format,E.colorSpace),Ie=r.convert(E.type),nt=_(E.internalFormat,ze,Ie,E.colorSpace),Ke=E.isVideoTexture!==!0,wt=H.__version===void 0||te===!0,U=le.dataReady,pe=w(E,Ne);we(n.TEXTURE_CUBE_MAP,E);let q;if(Ye){Ke&&wt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,nt,Ne.width,Ne.height);for(let fe=0;fe<6;fe++){q=Ee[fe].mipmaps;for(let be=0;be<q.length;be++){let Ce=q[be];E.format!==Gn?ze!==null?Ke?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be,0,0,Ce.width,Ce.height,ze,Ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be,nt,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be,0,0,Ce.width,Ce.height,ze,Ie,Ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be,nt,Ce.width,Ce.height,0,ze,Ie,Ce.data)}}}else{if(q=E.mipmaps,Ke&&wt){q.length>0&&pe++;let fe=Me(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,nt,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(xe){Ke?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ee[fe].width,Ee[fe].height,ze,Ie,Ee[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,nt,Ee[fe].width,Ee[fe].height,0,ze,Ie,Ee[fe].data);for(let be=0;be<q.length;be++){let it=q[be].image[fe].image;Ke?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be+1,0,0,it.width,it.height,ze,Ie,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be+1,nt,it.width,it.height,0,ze,Ie,it.data)}}else{Ke?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ze,Ie,Ee[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,nt,ze,Ie,Ee[fe]);for(let be=0;be<q.length;be++){let Ce=q[be];Ke?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be+1,0,0,ze,Ie,Ce.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be+1,nt,ze,Ie,Ce.image[fe])}}}g(E)&&m(n.TEXTURE_CUBE_MAP),H.__version=le.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Se(P,E,W,te,le,H){let ie=r.convert(W.format,W.colorSpace),ce=r.convert(W.type),ye=_(W.internalFormat,ie,ce,W.colorSpace),Ye=i.get(E),xe=i.get(W);if(xe.__renderTarget=E,!Ye.__hasExternalTextures){let Ee=Math.max(1,E.width>>H),Ne=Math.max(1,E.height>>H);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,H,ye,Ee,Ne,E.depth,0,ie,ce,null):t.texImage2D(le,H,ye,Ee,Ne,0,ie,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),j(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,le,xe.__webglTexture,0,Y(E)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,le,xe.__webglTexture,H),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(P,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let te=E.depthTexture,le=te&&te.isDepthTexture?te.type:null,H=v(E.stencilBuffer,le),ie=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=Y(E);j(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,H,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,H,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,H,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,P)}else{let te=E.textures;for(let le=0;le<te.length;le++){let H=te[le],ie=r.convert(H.format,H.colorSpace),ce=r.convert(H.type),ye=_(H.internalFormat,ie,ce,H.colorSpace),Ye=Y(E);W&&j(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,ye,E.width,E.height):j(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye,ye,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ye,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=i.get(E.depthTexture);te.__renderTarget=E,(!te.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);let le=te.__webglTexture,H=Y(E);if(E.depthTexture.format===wr)j(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(E.depthTexture.format===Lr)j(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Ue(P){let E=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let te=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){let le=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",le)};te.addEventListener("dispose",le),E.__depthDisposeCallback=le}E.__boundDepthTexture=te}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Re(E.__webglFramebuffer,P)}else if(W){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=n.createRenderbuffer(),ge(E.__webglDepthbuffer[te],P,!1);else{let le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=E.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,H)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ge(E.__webglDepthbuffer,P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(P,E,W){let te=i.get(P);E!==void 0&&Se(te.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ue(P)}function me(P){let E=P.texture,W=i.get(P),te=i.get(E);P.addEventListener("dispose",T);let le=P.textures,H=P.isWebGLCubeRenderTarget===!0,ie=le.length>1;if(ie||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=E.version,o.memory.textures++),H){W.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[ce]=[];for(let ye=0;ye<E.mipmaps.length;ye++)W.__webglFramebuffer[ce][ye]=n.createFramebuffer()}else W.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let ce=0;ce<E.mipmaps.length;ce++)W.__webglFramebuffer[ce]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ie)for(let ce=0,ye=le.length;ce<ye;ce++){let Ye=i.get(le[ce]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&j(P)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ce=0;ce<le.length;ce++){let ye=le[ce];W.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ce]);let Ye=r.convert(ye.format,ye.colorSpace),xe=r.convert(ye.type),Ee=_(ye.internalFormat,Ye,xe,ye.colorSpace,P.isXRRenderTarget===!0),Ne=Y(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,Ee,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,W.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),we(n.TEXTURE_CUBE_MAP,E);for(let ce=0;ce<6;ce++)if(E.mipmaps&&E.mipmaps.length>0)for(let ye=0;ye<E.mipmaps.length;ye++)Se(W.__webglFramebuffer[ce][ye],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ye);else Se(W.__webglFramebuffer[ce],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(E)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){for(let ce=0,ye=le.length;ce<ye;ce++){let Ye=le[ce],xe=i.get(Ye);t.bindTexture(n.TEXTURE_2D,xe.__webglTexture),we(n.TEXTURE_2D,Ye),Se(W.__webglFramebuffer,P,Ye,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,0),g(Ye)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,te.__webglTexture),we(ce,E),E.mipmaps&&E.mipmaps.length>0)for(let ye=0;ye<E.mipmaps.length;ye++)Se(W.__webglFramebuffer[ye],P,E,n.COLOR_ATTACHMENT0,ce,ye);else Se(W.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,ce,0);g(E)&&m(ce),t.unbindTexture()}P.depthBuffer&&Ue(P)}function X(P){let E=P.textures;for(let W=0,te=E.length;W<te;W++){let le=E[W];if(g(le)){let H=y(P),ie=i.get(le).__webglTexture;t.bindTexture(H,ie),m(H),t.unbindTexture()}}}let ee=[],C=[];function he(P){if(P.samples>0){if(j(P)===!1){let E=P.textures,W=P.width,te=P.height,le=n.COLOR_BUFFER_BIT,H=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=i.get(P),ce=E.length>1;if(ce)for(let ye=0;ye<E.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let ye=0;ye<E.length;ye++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ie.__webglColorRenderbuffer[ye]);let Ye=i.get(E[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ye,0)}n.blitFramebuffer(0,0,W,te,0,0,W,te,le,n.NEAREST),c===!0&&(ee.length=0,C.length=0,ee.push(n.COLOR_ATTACHMENT0+ye),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ee.push(H),C.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let ye=0;ye<E.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,ie.__webglColorRenderbuffer[ye]);let Ye=i.get(E[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,Ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Y(P){return Math.min(s.maxSamples,P.samples)}function j(P){let E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function oe(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Ae(P,E){let W=P.colorSpace,te=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Hr&&W!==vs&&(ht.getTransfer(W)===Tt?(te!==Gn||le!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function Me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=B,this.setTexture2DArray=F,this.setTexture3D=J,this.setTextureCube=k,this.rebindTextures=ae,this.setupRenderTarget=me,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=j}function My(n,e){function t(i,s=vs){let r,o=ht.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===Ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ih)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===dp)return n.BYTE;if(i===pp)return n.SHORT;if(i===Mo)return n.UNSIGNED_SHORT;if(i===Ch)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===Yn)return n.HALF_FLOAT;if(i===gp)return n.ALPHA;if(i===xp)return n.RGB;if(i===Gn)return n.RGBA;if(i===vp)return n.LUMINANCE;if(i===_p)return n.LUMINANCE_ALPHA;if(i===wr)return n.DEPTH_COMPONENT;if(i===Lr)return n.DEPTH_STENCIL;if(i===Js)return n.RED;if(i===Lh)return n.RED_INTEGER;if(i===yp)return n.RG;if(i===Dh)return n.RG_INTEGER;if(i===Uh)return n.RGBA_INTEGER;if(i===$a||i===Za||i===Ja||i===Ka)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gu||i===xu||i===vu||i===_u)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_u)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yu||i===Mu||i===bu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yu||i===Mu)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bu)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Su||i===Eu||i===wu||i===Tu||i===Au||i===Ru||i===Cu||i===Pu||i===Iu||i===Lu||i===Du||i===Uu||i===Nu||i===Fu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Su)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eu)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wu)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tu)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Au)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ru)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cu)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pu)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Iu)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lu)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Du)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uu)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nu)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fu)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ja||i===zu||i===Ou)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ja)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ou)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mp||i===Bu||i===Hu||i===ku)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ku)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function Ty(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Tp(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,Bs.copy(v),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),g.envMapRotation.value.setFromMatrix4(wy.makeRotationFromEuler(Bs)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ay(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let v=_.program;i.uniformBlockBinding(y,v)}function l(y,_){let v=s[y.id];v===void 0&&(p(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",g));let w=_.program;i.updateUBOMapping(y,w);let S=e.render.frame;r[y.id]!==S&&(f(y),r[y.id]=S)}function h(y){let _=u();y.__bindingPointIndex=_;let v=n.createBuffer(),w=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],v=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,T=v.length;S<T;S++){let I=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,b=I.length;M<b;M++){let A=I[M];if(d(A,S,M,w)===!0){let L=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],z=0;for(let B=0;B<N.length;B++){let F=N[B],J=x(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,L+z,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,_,v,w){let S=y.value,T=_+"_"+v;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{let I=w[T];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return w[T]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function p(y){let _=y.uniforms,v=0,w=16;for(let T=0,I=_.length;T<I;T++){let M=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,A=M.length;b<A;b++){let L=M[b],N=Array.isArray(L.value)?L.value:[L.value];for(let z=0,B=N.length;z<B;z++){let F=N[z],J=x(F),k=v%w,re=k%J.boundary,de=k+re;v+=re,de!==0&&w-de<J.storage&&(v+=w-de),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=J.storage}}}let S=v%w;return S>0&&(v+=w-S),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}function ka(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(lc.fromBufferAttribute(o,s),uc.fromBufferAttribute(o,r),t.distanceSqToSegment(lc,uc,Ql,ep)>i)return;Ql.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ql);if(!(c<e.near||c>e.far))return{distance:c,point:ep.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}function sp(n,e,t,i,s,r,o){let a=ah.distanceSqToPoint(n);if(a<t){let c=new D;ah.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Oh(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}function rp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Cy(n,e){let t=1-n;return t*t*e}function Py(n,e){return 2*(1-n)*n*e}function Iy(n,e){return n*n*e}function vo(n,e,t,i){return Cy(n,e)+Py(n,t)+Iy(n,i)}function Ly(n,e){let t=1-n;return t*t*t*e}function Dy(n,e){let t=1-n;return 3*t*t*n*e}function Uy(n,e){return 3*(1-n)*n*n*e}function Ny(n,e){return n*n*n*e}function _o(n,e,t,i,s){return Ly(n,e)+Dy(n,t)+Uy(n,i)+Ny(n,s)}function Lp(n,e,t,i,s){let r,o;if(s===jy(n,e,t,i)>0)for(r=e;r<t;r+=i)o=op(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=op(r,n[r],n[r+1],o);return o&&Rc(o,o.next)&&(Lo(o),o=o.next),o}function Ys(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Rc(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Lo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Po(n,e,t,i,s,r,o){if(!n)return;!o&&r&&qy(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Oy(n,i,s,r):zy(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Lo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=By(Ys(n),e,t),Po(n,e,t,i,s,r,2)):o===2&&Hy(n,e,t,i,s,r):Po(Ys(n),e,t,i,s,r,1);break}}}function zy(n){let e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Sr(s,a,r,c,o,l,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Oy(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,p=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,m=fh(d,p,e,t,i),y=fh(x,g,e,t,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Sr(a,h,c,u,l,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Sr(a,h,c,u,l,f,v.x,v.y)&&Nt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Sr(a,h,c,u,l,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Sr(a,h,c,u,l,f,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function By(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Rc(s,r)&&Dp(s,i,i.next,r)&&Io(s,r)&&Io(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Lo(i),Lo(i.next),i=n=r),i=i.next}while(i!==n);return Ys(i)}function Hy(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zy(o,a)){let c=Up(o,a);o=Ys(o,o.next),c=Ys(c,c.next),Po(o,e,t,i,s,r,0),Po(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ky(n,e,t,i){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=Lp(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push($y(l));for(s.sort(Vy),r=0;r<s.length;r++)t=Gy(s[r],t);return t}function Vy(n,e){return n.x-e.x}function Gy(n,e){let t=Wy(n,e);if(!t)return e;let i=Up(t,n);return Ys(i,i.next),Ys(t,t.next)}function Wy(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Sr(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Io(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Xy(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Xy(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function qy(n,e,t,i){let s=n;do s.z===0&&(s.z=fh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Yy(s)}function Yy(n){let e,t,i,s,r,o,a,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(o>1);return n}function fh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function $y(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Sr(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Zy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Jy(n,e)&&(Io(n,e)&&Io(e,n)&&Ky(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||Rc(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Rc(n,e){return n.x===e.x&&n.y===e.y}function Dp(n,e,t,i){let s=qa(Nt(n,e,t)),r=qa(Nt(n,e,i)),o=qa(Nt(t,i,n)),a=qa(Nt(t,i,e));return!!(s!==r&&o!==a||s===0&&Xa(n,t,e)||r===0&&Xa(n,i,e)||o===0&&Xa(t,n,i)||a===0&&Xa(t,e,i))}function Xa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function qa(n){return n>0?1:n<0?-1:0}function Jy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Dp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Io(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function Ky(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Up(n,e){let t=new dh(n.i,n.x,n.y),i=new dh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function op(n,e,t,i){let s=new dh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Lo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function dh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jy(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function ap(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function cp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function eM(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Ya(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function tM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var G0,jf,W0,No,Th,$i,Ms,Mn,Qt,_s,Er,yo,Qf,ed,X0,ks,q0,Y0,$0,Z0,J0,K0,j0,Q0,su,ru,eg,tg,ng,ig,sg,rg,og,ag,cg,ou,au,cu,Rr,lu,uu,hu,fu,Ah,lg,ug,ys,hg,fg,dg,Rh,pg,mg,gg,fp,Cr,Pr,du,pu,wc,bs,Ji,mu,Wn,xg,va,kt,Sl,Fn,pi,dp,pp,Mo,Ch,Qi,Ii,Yn,Ph,Ih,Ir,mp,gp,xp,Gn,vp,_p,wr,Lr,Js,Lh,yp,Dh,Uh,$a,Za,Ja,Ka,gu,xu,vu,_u,yu,Mu,bu,Su,Eu,wu,Tu,Au,Ru,Cu,Pu,Iu,Lu,Du,Uu,Nu,Fu,ja,zu,Ou,Mp,Bu,Hu,ku,Qa,Vu,El,td,nd,id,vg,Nh,Fh,_g,vs,yt,Hr,Tc,Tt,ar,sd,yg,Mg,bg,bp,Sg,Eg,wg,Tg,rd,od,Ki,ec,Ss,_n,wl,Gu,_e,rt,Al,ad,ht,cd,ld,ud,hd,fd,cr,Wu,Lg,tc,Dg,pn,dt,Xu,Tn,Dr,qu,$t,D,Cl,dd,mi,Gi,ui,_a,lr,ur,hr,fs,ds,Us,ao,ya,Ma,Ns,Ug,co,Il,gi,Wi,Ll,ba,ps,Dl,Sa,Ul,So,Je,fr,hi,Ng,Fg,ms,Ea,kn,pd,md,Xt,nc,zg,gd,dr,Xi,wa,lo,Og,Bg,xd,vd,_d,yd,Hg,pr,Nl,mn,fi,qi,Fl,Yi,mr,gr,Md,zl,Ol,Bl,Hl,kl,Vl,Vs,Ep,gs,Ta,Ze,yn,kg,Di,xi,Zi,wp,Yt,Aa,At,ic,sc,He,Xg,Qn,Wl,xr,Vn,uo,cn,ut,bd,Fs,Ra,Sd,Ca,Pa,Ia,Xl,La,Ed,Da,ot,St,$g,Zg,Jg,en,rc,xs,wd,Td,dn,vr,_r,Yu,oc,$u,ql,Kg,jg,di,zs,Na,Eo,An,ex,tx,nx,ix,sx,rx,ox,ax,cx,lx,ux,hx,fx,dx,px,mx,gx,xx,vx,_x,yx,Mx,bx,Sx,Ex,wx,Tx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Ux,Nx,Fx,zx,Ox,Bx,Hx,kx,Vx,Gx,Wx,Xx,qx,Yx,$x,Zx,Jx,Kx,jx,Qx,e1,t1,n1,i1,s1,r1,o1,a1,c1,l1,u1,h1,f1,d1,p1,m1,g1,x1,v1,_1,y1,M1,b1,S1,E1,w1,T1,A1,R1,C1,P1,I1,L1,D1,U1,N1,F1,z1,O1,B1,H1,k1,V1,G1,W1,X1,q1,Y1,$1,Z1,J1,K1,j1,Q1,ev,tv,nv,iv,sv,rv,ov,av,cv,lv,uv,hv,fv,dv,pv,mv,gv,xv,vv,_v,yv,Mv,bv,Sv,Ev,wv,Tv,Av,Rv,Cv,Pv,Iv,Lv,at,Pe,Pi,Fa,Os,Dv,Es,br,Ad,Gs,Yl,Rd,$l,Zl,Jl,Kl,Hs,yr,Cd,Nr,Fr,Rp,Dd,Cp,Pp,Ip,Ud,Nd,Fd,zd,Od,Zu,Ju,Ku,jl,Ar,F_,z_,kd,Oa,q_,Y_,Z_,iy,Qu,eh,uy,wo,th,py,my,xy,nh,ei,by,xo,Sy,Ey,ih,sh,Bs,wy,ac,cc,ws,Xn,vi,Mr,Kd,Ba,jd,Ry,ho,fo,_i,To,lc,uc,Qd,po,Ha,Ql,ep,rh,tp,np,zr,oh,ip,ah,Va,Ga,Ao,yi,ti,Ro,ch,Wa,eu,tu,nu,Co,hc,lh,fc,uh,dc,pc,mc,gc,hh,Ws,Xs,ni,Zt,qs,xc,zn,Fy,Li,qn,Qy,sn,vc,On,Mi,_c,Do,Ui,Or,ph,mh,gh,bi,$s,xh,vh,_h,yc,Zs,yh,lp,Mh,nM,Uo,bh,Mc,bc,Sc,iu,up,hp,Sh,Eh,Ec,Br,Bh,iM,Hh,sM,rM,oM,aM,cM,lM,uM,wh,Ut,k2,Si=Un(()=>{G0=0,jf=1,W0=2,No=1,Th=2,$i=3,Ms=0,Mn=1,Qt=2,_s=0,Er=1,yo=2,Qf=3,ed=4,X0=5,ks=100,q0=101,Y0=102,$0=103,Z0=104,J0=200,K0=201,j0=202,Q0=203,su=204,ru=205,eg=206,tg=207,ng=208,ig=209,sg=210,rg=211,og=212,ag=213,cg=214,ou=0,au=1,cu=2,Rr=3,lu=4,uu=5,hu=6,fu=7,Ah=0,lg=1,ug=2,ys=0,hg=1,fg=2,dg=3,Rh=4,pg=5,mg=6,gg=7,fp=300,Cr=301,Pr=302,du=303,pu=304,wc=306,bs=1e3,Ji=1001,mu=1002,Wn=1003,xg=1004,va=1005,kt=1006,Sl=1007,Fn=1008,pi=1009,dp=1010,pp=1011,Mo=1012,Ch=1013,Qi=1014,Ii=1015,Yn=1016,Ph=1017,Ih=1018,Ir=1020,mp=35902,gp=1021,xp=1022,Gn=1023,vp=1024,_p=1025,wr=1026,Lr=1027,Js=1028,Lh=1029,yp=1030,Dh=1031,Uh=1033,$a=33776,Za=33777,Ja=33778,Ka=33779,gu=35840,xu=35841,vu=35842,_u=35843,yu=36196,Mu=37492,bu=37496,Su=37808,Eu=37809,wu=37810,Tu=37811,Au=37812,Ru=37813,Cu=37814,Pu=37815,Iu=37816,Lu=37817,Du=37818,Uu=37819,Nu=37820,Fu=37821,ja=36492,zu=36494,Ou=36495,Mp=36283,Bu=36284,Hu=36285,ku=36286,Qa=2300,Vu=2301,El=2302,td=2400,nd=2401,id=2402,vg=3200,Nh=3201,Fh=0,_g=1,vs="",yt="srgb",Hr="srgb-linear",Tc="linear",Tt="srgb",ar=7680,sd=519,yg=512,Mg=513,bg=514,bp=515,Sg=516,Eg=517,wg=518,Tg=519,rd=35044,od="300 es",Ki=2e3,ec=2001,Ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wl=Math.PI/180,Gu=180/Math.PI;_e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],v=s[7],w=s[2],S=s[5],T=s[8];return r[0]=o*x+a*y+c*w,r[3]=o*g+a*_+c*S,r[6]=o*m+a*v+c*T,r[1]=l*x+h*y+u*w,r[4]=l*g+h*_+u*S,r[7]=l*m+h*v+u*T,r[2]=f*x+d*y+p*w,r[5]=f*g+d*_+p*S,r[8]=f*m+d*v+p*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*l-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Al.makeScale(e,t)),this}rotate(e){return this.premultiply(Al.makeRotation(-e)),this}translate(e,t){return this.premultiply(Al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Al=new rt;ad={};ht={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Tt&&(n.r=ji(n.r),n.g=ji(n.g),n.b=ji(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Tt&&(n.r=Tr(n.r),n.g=Tr(n.g),n.b=Tr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===vs?Tc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};cd=[.64,.33,.3,.6,.15,.06],ld=[.2126,.7152,.0722],ud=[.3127,.329],hd=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ht.define({[Hr]:{primaries:cd,whitePoint:ud,transfer:Tc,toXYZ:hd,fromXYZ:fd,luminanceCoefficients:ld,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:cd,whitePoint:ud,transfer:Tt,toXYZ:hd,fromXYZ:fd,luminanceCoefficients:ld,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}});Wu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cr===void 0&&(cr=bo("canvas")),cr.width=e.width,cr.height=e.height;let i=cr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=cr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ji(t[i]/255)*255):t[i]=ji(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lg=0,tc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=kr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rl(s[o].image)):r.push(Rl(s[o]))}else r=Rl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};Dg=0,pn=class n extends Ss{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ji,s=Ji,r=kt,o=Fn,a=Gn,c=pi,l=n.DEFAULT_ANISOTROPY,h=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=kr(),this.name="",this.source=new tc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bs:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case mu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bs:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case mu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=fp;pn.DEFAULT_ANISOTROPY=1;dt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(d+1)/2,w=(m+1)/2,S=(h+f)/4,T=(u+x)/4,I=(p+g)/4;return _>v&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=T/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=I/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=T/r,s=I/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xu=class extends Ss{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new pn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new tc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Xu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Dr=class extends pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},qu=class extends pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$t=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==p){let g=1-a,m=c*f+l*d+h*p+u*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let w=Math.sqrt(_),S=Math.atan2(w,m*y);g=Math.sin(g*S)/w,a=Math.sin(a*S)/w}let v=a*y;if(c=c*g+f*v,l=l*g+d*v,h=h*g+p*v,u=u*g+x*v,g===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new D,dd=new $t,mi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_a.copy(i.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),ya.subVectors(this.max,ao),lr.subVectors(e.a,ao),ur.subVectors(e.b,ao),hr.subVectors(e.c,ao),fs.subVectors(ur,lr),ds.subVectors(hr,ur),Us.subVectors(lr,hr);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Us.z,Us.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Us.z,0,-Us.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Us.y,Us.x,0];return!Pl(t,lr,ur,hr,ya)||(t=[1,0,0,0,1,0,0,0,1],!Pl(t,lr,ur,hr,ya))?!1:(Ma.crossVectors(fs,ds),t=[Ma.x,Ma.y,Ma.z],Pl(t,lr,ur,hr,ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Gi=[new D,new D,new D,new D,new D,new D,new D,new D],ui=new D,_a=new mi,lr=new D,ur=new D,hr=new D,fs=new D,ds=new D,Us=new D,ao=new D,ya=new D,Ma=new D,Ns=new D;Ug=new mi,co=new D,Il=new D,gi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ug.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(co,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(Il)),this.expandByPoint(co.copy(e.center).sub(Il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wi=new D,Ll=new D,ba=new D,ps=new D,Dl=new D,Sa=new D,Ul=new D,So=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ll.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),ps.copy(this.origin).sub(Ll);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ba),a=ps.dot(this.direction),c=-ps.dot(ba),l=ps.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ll).addScaledVector(ba,f),d}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);let i=Wi.dot(this.direction),s=Wi.dot(Wi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,i,s,r){Dl.subVectors(t,e),Sa.subVectors(i,e),Ul.crossVectors(Dl,Sa);let o=this.direction.dot(Ul),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ps.subVectors(this.origin,e);let c=a*this.direction.dot(Sa.crossVectors(ps,Sa));if(c<0)return null;let l=a*this.direction.dot(Dl.cross(ps));if(l<0||c+l>o)return null;let h=-a*ps.dot(Ul);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,f,d,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,d,p,x,g)}set(e,t,i,s,r,o,a,c,l,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),o=1/fr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,p=l*h,x=l*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,p=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ng,e,Fg)}lookAt(e,t,i){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),ms.crossVectors(i,kn),ms.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),ms.crossVectors(i,kn)),ms.normalize(),Ea.crossVectors(kn,ms),s[0]=ms.x,s[4]=Ea.x,s[8]=kn.x,s[1]=ms.y,s[5]=Ea.y,s[9]=kn.y,s[2]=ms.z,s[6]=Ea.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],_=i[7],v=i[11],w=i[15],S=s[0],T=s[4],I=s[8],M=s[12],b=s[1],A=s[5],L=s[9],N=s[13],z=s[2],B=s[6],F=s[10],J=s[14],k=s[3],re=s[7],de=s[11],ve=s[15];return r[0]=o*S+a*b+c*z+l*k,r[4]=o*T+a*A+c*B+l*re,r[8]=o*I+a*L+c*F+l*de,r[12]=o*M+a*N+c*J+l*ve,r[1]=h*S+u*b+f*z+d*k,r[5]=h*T+u*A+f*B+d*re,r[9]=h*I+u*L+f*F+d*de,r[13]=h*M+u*N+f*J+d*ve,r[2]=p*S+x*b+g*z+m*k,r[6]=p*T+x*A+g*B+m*re,r[10]=p*I+x*L+g*F+m*de,r[14]=p*M+x*N+g*J+m*ve,r[3]=y*S+_*b+v*z+w*k,r[7]=y*T+_*A+v*B+w*re,r[11]=y*I+_*L+v*F+w*de,r[15]=y*M+_*N+v*J+w*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+m*(-s*a*h-t*c*u+t*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],y=u*g*l-x*f*l+x*c*d-a*g*d-u*c*m+a*f*m,_=p*f*l-h*g*l-p*c*d+o*g*d+h*c*m-o*f*m,v=h*x*l-p*u*l+p*a*d-o*x*d-h*a*m+o*u*m,w=p*u*c-h*x*c-p*a*f+o*x*f+h*a*g-o*u*g,S=t*y+i*_+s*v+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=y*T,e[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*m-i*f*m)*T,e[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*m+i*c*m)*T,e[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*T,e[4]=_*T,e[5]=(h*g*r-p*f*r+p*s*d-t*g*d-h*s*m+t*f*m)*T,e[6]=(p*c*r-o*g*r-p*s*l+t*g*l+o*s*m-t*c*m)*T,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*T,e[8]=v*T,e[9]=(p*u*r-h*x*r-p*i*d+t*x*d+h*i*m-t*u*m)*T,e[10]=(o*x*r-p*a*r+p*i*l-t*x*l-o*i*m+t*a*m)*T,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*d-t*a*d)*T,e[12]=w*T,e[13]=(h*x*s-p*u*s+p*i*f-t*x*f-h*i*g+t*u*g)*T,e[14]=(p*a*s-o*x*s-p*i*c+t*x*c+o*i*g-t*a*g)*T,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*f+t*a*f)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,y=c*l,_=c*h,v=c*u,w=i.x,S=i.y,T=i.z;return s[0]=(1-(x+m))*w,s[1]=(d+v)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+m))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(p+_)*T,s[9]=(g-y)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=fr.set(s[0],s[1],s[2]).length(),o=fr.set(s[4],s[5],s[6]).length(),a=fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],hi.copy(this);let l=1/r,h=1/o,u=1/a;return hi.elements[0]*=l,hi.elements[1]*=l,hi.elements[2]*=l,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,t.setFromRotationMatrix(hi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ki){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),d,p;if(a===Ki)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ec)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ki){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(o-r),f=(t+e)*l,d=(i+s)*h,p,x;if(a===Ki)p=(o+r)*u,x=-2*u;else if(a===ec)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},fr=new D,hi=new Je,Ng=new D(0,0,0),Fg=new D(1,1,1),ms=new D,Ea=new D,kn=new D,pd=new Je,md=new $t,Xt=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return md.setFromEuler(this),this.setFromQuaternion(md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xt.DEFAULT_ORDER="XYZ";nc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zg=0,gd=new D,dr=new $t,Xi=new Je,wa=new D,lo=new D,Og=new D,Bg=new $t,xd=new D(1,0,0),vd=new D(0,1,0),_d=new D(0,0,1),yd={type:"added"},Hg={type:"removed"},pr={type:"childadded",child:null},Nl={type:"childremoved",child:null},mn=class n extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Xt,i=new $t,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new rt}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.multiply(dr),this}rotateOnWorldAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.premultiply(dr),this}rotateX(e){return this.rotateOnAxis(xd,e)}rotateY(e){return this.rotateOnAxis(vd,e)}rotateZ(e){return this.rotateOnAxis(_d,e)}translateOnAxis(e,t){return gd.copy(e).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xd,e)}translateY(e){return this.translateOnAxis(vd,e)}translateZ(e){return this.translateOnAxis(_d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wa.copy(e):wa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(lo,wa,this.up):Xi.lookAt(wa,lo,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(Xi),this.quaternion.premultiply(dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yd),pr.child=e,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hg),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yd),pr.child=e,this.dispatchEvent(pr),pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,Og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};mn.DEFAULT_UP=new D(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;fi=new D,qi=new D,Fl=new D,Yi=new D,mr=new D,gr=new D,Md=new D,zl=new D,Ol=new D,Bl=new D,Hl=new dt,kl=new dt,Vl=new dt,Vs=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){fi.subVectors(s,t),qi.subVectors(i,t),Fl.subVectors(e,t);let o=fi.dot(fi),a=fi.dot(qi),c=fi.dot(Fl),l=qi.dot(qi),h=qi.dot(Fl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yi.x),c.addScaledVector(o,Yi.y),c.addScaledVector(a,Yi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Hl.setScalar(0),kl.setScalar(0),Vl.setScalar(0),Hl.fromBufferAttribute(e,t),kl.fromBufferAttribute(e,i),Vl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hl,r.x),o.addScaledVector(kl,r.y),o.addScaledVector(Vl,r.z),o}static isFrontFacing(e,t,i,s){return fi.subVectors(i,t),qi.subVectors(e,t),fi.cross(qi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),fi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;mr.subVectors(s,i),gr.subVectors(r,i),zl.subVectors(e,i);let c=mr.dot(zl),l=gr.dot(zl);if(c<=0&&l<=0)return t.copy(i);Ol.subVectors(e,s);let h=mr.dot(Ol),u=gr.dot(Ol);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(mr,o);Bl.subVectors(e,r);let d=mr.dot(Bl),p=gr.dot(Bl);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(i).addScaledVector(gr,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Md.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Md,a);let m=1/(g+x+f);return o=x*m,a=f*m,t.copy(i).addScaledVector(mr,o).addScaledVector(gr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},Ta={h:0,s:0,l:0};Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=Ag(e,1),t=ln(t,0,1),i=ln(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Gl(o,r,e+1/3),this.g=Gl(o,r,e),this.b=Gl(o,r,e-1/3)}return ht.toWorkingColorSpace(this,s),this}setStyle(e,t=yt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let i=Ep[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return ht.fromWorkingColorSpace(yn.copy(this),e),Math.round(ln(yn.r*255,0,255))*65536+Math.round(ln(yn.g*255,0,255))*256+Math.round(ln(yn.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(yn.copy(this),t);let i=yn.r,s=yn.g,r=yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=yt){ht.fromWorkingColorSpace(yn.copy(this),e);let t=yn.r,i=yn.g,s=yn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(Ta);let i=Tl(gs.h,Ta.h,t),s=Tl(gs.s,Ta.s,t),r=Tl(gs.l,Ta.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ze;Ze.NAMES=Ep;kg=0,Di=class extends Ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=kr(),this.name="",this.blending=Er,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=su,this.blendDst=ru,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(i.blending=this.blending),this.side!==Ms&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==su&&(i.blendSrc=this.blendSrc),this.blendDst!==ru&&(i.blendDst=this.blendDst),this.blendEquation!==ks&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xi=class extends Di{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zi=Vg();wp={toHalfFloat:Gg,fromHalfFloat:Wg},Yt=new D,Aa=new _e,At=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rd,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=oo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),i=Nn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),i=Nn(i,this.array),s=Nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),i=Nn(i,this.array),s=Nn(s,this.array),r=Nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rd&&(e.usage=this.usage),e}},ic=class extends At{constructor(e,t,i){super(new Uint16Array(e),t,i)}},sc=class extends At{constructor(e,t,i){super(new Uint32Array(e),t,i)}},He=class extends At{constructor(e,t,i){super(new Float32Array(e),t,i)}},Xg=0,Qn=new Je,Wl=new mn,xr=new D,Vn=new mi,uo=new mi,cn=new D,ut=class n extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sp(e)?sc:ic)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,i){return Qn.makeTranslation(e,t,i),this.applyMatrix4(Qn),this}scale(e,t,i){return Qn.makeScale(e,t,i),this.applyMatrix4(Qn),this}lookAt(e){return Wl.lookAt(e),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Vn.min,uo.min),Vn.expandByPoint(cn),cn.addVectors(Vn.max,uo.max),Vn.expandByPoint(cn)):(Vn.expandByPoint(uo.min),Vn.expandByPoint(uo.max))}Vn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)cn.fromBufferAttribute(a,l),c&&(xr.fromBufferAttribute(e,l),cn.add(xr)),s=Math.max(s,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new D,c[I]=new D;let l=new D,h=new D,u=new D,f=new _e,d=new _e,p=new _e,x=new D,g=new D;function m(I,M,b){l.fromBufferAttribute(i,I),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(A),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(A),a[I].add(x),a[M].add(x),a[b].add(x),c[I].add(g),c[M].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,M=y.length;I<M;++I){let b=y[I],A=b.start,L=b.count;for(let N=A,z=A+L;N<z;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new D,v=new D,w=new D,S=new D;function T(I){w.fromBufferAttribute(s,I),S.copy(w);let M=a[I];_.copy(M),_.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(S,M);let A=v.dot(c[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,A)}for(let I=0,M=y.length;I<M;++I){let b=y[I],A=b.start,L=b.count;for(let N=A,z=A+L;N<z;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new At(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bd=new Je,Fs=new So,Ra=new gi,Sd=new D,Ca=new D,Pa=new D,Ia=new D,Xl=new D,La=new D,Ed=new D,Da=new D,ot=class extends mn{constructor(e=new ut,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){La.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Xl.fromBufferAttribute(u,e),o?La.addScaledVector(Xl,h):La.addScaledVector(Xl.sub(t),h))}t.add(La)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ra.copy(i.boundingSphere),Ra.applyMatrix4(r),Fs.copy(e.ray).recast(e.near),!(Ra.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(Ra,Sd)===null||Fs.origin.distanceToSquared(Sd)>(e.far-e.near)**2))&&(bd.copy(r).invert(),Fs.copy(e.ray).applyMatrix4(bd),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,w=_;v<w;v+=3){let S=a.getX(v),T=a.getX(v+1),I=a.getX(v+2);s=Ua(this,m,e,i,l,h,u,S,T,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=Ua(this,o,e,i,l,h,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,w=_;v<w;v+=3){let S=v,T=v+1,I=v+2;s=Ua(this,m,e,i,l,h,u,S,T,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=g,_=g+1,v=g+2;s=Ua(this,o,e,i,l,h,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};St=class n extends ut{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function p(x,g,m,y,_,v,w,S,T,I,M){let b=v/T,A=w/I,L=v/2,N=w/2,z=S/2,B=T+1,F=I+1,J=0,k=0,re=new D;for(let de=0;de<F;de++){let ve=de*A-N;for(let we=0;we<B;we++){let De=we*b-L;re[x]=De*y,re[g]=ve*_,re[m]=z,l.push(re.x,re.y,re.z),re[x]=0,re[g]=0,re[m]=S>0?1:-1,h.push(re.x,re.y,re.z),u.push(we/T),u.push(1-de/I),J+=1}}for(let de=0;de<I;de++)for(let ve=0;ve<T;ve++){let we=f+ve+B*de,De=f+ve+B*(de+1),$=f+(ve+1)+B*(de+1),ue=f+(ve+1)+B*de;c.push(we,De,ue),c.push(De,$,ue),k+=6}a.addGroup(d,k,M),d+=k,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};$g={clone:Ur,merge:wn},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Di{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=Jg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=Yg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},rc=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Ki}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xs=new D,wd=new _e,Td=new _e,dn=class extends rc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gu*2*Math.atan(Math.tan(wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,wd,Td),t.subVectors(Td,wd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vr=-90,_r=1,Yu=class extends mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(vr,_r,e,t);s.layers=this.layers,this.add(s);let r=new dn(vr,_r,e,t);r.layers=this.layers,this.add(r);let o=new dn(vr,_r,e,t);o.layers=this.layers,this.add(o);let a=new dn(vr,_r,e,t);a.layers=this.layers,this.add(a);let c=new dn(vr,_r,e,t);c.layers=this.layers,this.add(c);let l=new dn(vr,_r,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ec)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},oc=class extends pn{constructor(e,t,i,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Cr,super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$u=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new oc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new St(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:Ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:_s});r.uniforms.tEquirect.value=t;let o=new ot(s,r),a=t.minFilter;return t.minFilter===Fn&&(t.minFilter=kt),new Yu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},ql=new D,Kg=new D,jg=new rt,di=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ql.subVectors(i,t).cross(Kg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ql),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jg.getNormalMatrix(e),s=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zs=new gi,Na=new D,Eo=class{constructor(e=new di,t=new di,i=new di,s=new di,r=new di,o=new di){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ki){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],x=s[10],g=s[11],m=s[12],y=s[13],_=s[14],v=s[15];if(i[0].setComponents(c-r,f-l,g-d,v-m).normalize(),i[1].setComponents(c+r,f+l,g+d,v+m).normalize(),i[2].setComponents(c+o,f+h,g+p,v+y).normalize(),i[3].setComponents(c-o,f-h,g-p,v-y).normalize(),i[4].setComponents(c-a,f-u,g-x,v-_).normalize(),t===Ki)i[5].setComponents(c+a,f+u,g+x,v+_).normalize();else if(t===ec)i[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){return zs.center.set(0,0,0),zs.radius=.7071067811865476,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Na.x=s.normal.x>0?e.max.x:e.min.x,Na.y=s.normal.y>0?e.max.y:e.min.y,Na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};An=class n extends ut{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*f-o;for(let _=0;_<l;_++){let v=_*u-r;p.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let _=y+l*m,v=y+l*(m+1),w=y+1+l*(m+1),S=y+1+l*m;d.push(_,v,S),d.push(v,w,S)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tx=`#ifdef USE_ALPHAHASH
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
#endif`,nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ox=`#ifdef USE_AOMAP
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
#endif`,ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cx=`#ifdef USE_BATCHING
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
#endif`,lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dx=`#ifdef USE_IRIDESCENCE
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
#endif`,px=`#ifdef USE_BUMPMAP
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sx=`#define PI 3.141592653589793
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
} // validated`,Ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wx=`vec3 transformedNormal = objectNormal;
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
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Px="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kx=`#ifdef USE_GRADIENTMAP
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
}`,Vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kx=`PhysicalMaterial material;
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
#endif`,jx=`struct PhysicalMaterial {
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
}`,Qx=`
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
#endif`,e1=`#if defined( RE_IndirectDiffuse )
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
#endif`,t1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l1=`#if defined( USE_POINTS_UV )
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
#endif`,u1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m1=`#ifdef USE_MORPHTARGETS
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
#endif`,g1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b1=`#ifdef USE_NORMALMAP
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
#endif`,S1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O1=`float getShadowMask() {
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
}`,B1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H1=`#ifdef USE_SKINNING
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
#endif`,k1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V1=`#ifdef USE_SKINNING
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
#endif`,G1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y1=`#ifdef USE_TRANSMISSION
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
#endif`,$1=`#ifdef USE_TRANSMISSION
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ev=`uniform sampler2D t2D;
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`#include <common>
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
}`,ov=`#if DEPTH_PACKING == 3200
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
}`,av=`#define DISTANCE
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
}`,cv=`#define DISTANCE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`uniform float scale;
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
}`,fv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define LAMBERT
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
}`,xv=`#define MATCAP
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
}`,vv=`#define MATCAP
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
}`,_v=`#define NORMAL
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
}`,yv=`#define NORMAL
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
}`,Mv=`#define PHONG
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
}`,bv=`#define PHONG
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
}`,Sv=`#define STANDARD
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
}`,Ev=`#define STANDARD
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
}`,wv=`#define TOON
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
}`,Tv=`#define TOON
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
}`,Av=`uniform float size;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Pv=`uniform vec3 color;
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
}`,Iv=`uniform float rotation;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:ex,alphahash_pars_fragment:tx,alphamap_fragment:nx,alphamap_pars_fragment:ix,alphatest_fragment:sx,alphatest_pars_fragment:rx,aomap_fragment:ox,aomap_pars_fragment:ax,batching_pars_vertex:cx,batching_vertex:lx,begin_vertex:ux,beginnormal_vertex:hx,bsdfs:fx,iridescence_fragment:dx,bumpmap_pars_fragment:px,clipping_planes_fragment:mx,clipping_planes_pars_fragment:gx,clipping_planes_pars_vertex:xx,clipping_planes_vertex:vx,color_fragment:_x,color_pars_fragment:yx,color_pars_vertex:Mx,color_vertex:bx,common:Sx,cube_uv_reflection_fragment:Ex,defaultnormal_vertex:wx,displacementmap_pars_vertex:Tx,displacementmap_vertex:Ax,emissivemap_fragment:Rx,emissivemap_pars_fragment:Cx,colorspace_fragment:Px,colorspace_pars_fragment:Ix,envmap_fragment:Lx,envmap_common_pars_fragment:Dx,envmap_pars_fragment:Ux,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:qx,envmap_vertex:Fx,fog_vertex:zx,fog_pars_vertex:Ox,fog_fragment:Bx,fog_pars_fragment:Hx,gradientmap_pars_fragment:kx,lightmap_pars_fragment:Vx,lights_lambert_fragment:Gx,lights_lambert_pars_fragment:Wx,lights_pars_begin:Xx,lights_toon_fragment:Yx,lights_toon_pars_fragment:$x,lights_phong_fragment:Zx,lights_phong_pars_fragment:Jx,lights_physical_fragment:Kx,lights_physical_pars_fragment:jx,lights_fragment_begin:Qx,lights_fragment_maps:e1,lights_fragment_end:t1,logdepthbuf_fragment:n1,logdepthbuf_pars_fragment:i1,logdepthbuf_pars_vertex:s1,logdepthbuf_vertex:r1,map_fragment:o1,map_pars_fragment:a1,map_particle_fragment:c1,map_particle_pars_fragment:l1,metalnessmap_fragment:u1,metalnessmap_pars_fragment:h1,morphinstance_vertex:f1,morphcolor_vertex:d1,morphnormal_vertex:p1,morphtarget_pars_vertex:m1,morphtarget_vertex:g1,normal_fragment_begin:x1,normal_fragment_maps:v1,normal_pars_fragment:_1,normal_pars_vertex:y1,normal_vertex:M1,normalmap_pars_fragment:b1,clearcoat_normal_fragment_begin:S1,clearcoat_normal_fragment_maps:E1,clearcoat_pars_fragment:w1,iridescence_pars_fragment:T1,opaque_fragment:A1,packing:R1,premultiplied_alpha_fragment:C1,project_vertex:P1,dithering_fragment:I1,dithering_pars_fragment:L1,roughnessmap_fragment:D1,roughnessmap_pars_fragment:U1,shadowmap_pars_fragment:N1,shadowmap_pars_vertex:F1,shadowmap_vertex:z1,shadowmask_pars_fragment:O1,skinbase_vertex:B1,skinning_pars_vertex:H1,skinning_vertex:k1,skinnormal_vertex:V1,specularmap_fragment:G1,specularmap_pars_fragment:W1,tonemapping_fragment:X1,tonemapping_pars_fragment:q1,transmission_fragment:Y1,transmission_pars_fragment:$1,uv_pars_fragment:Z1,uv_pars_vertex:J1,uv_vertex:K1,worldpos_vertex:j1,background_vert:Q1,background_frag:ev,backgroundCube_vert:tv,backgroundCube_frag:nv,cube_vert:iv,cube_frag:sv,depth_vert:rv,depth_frag:ov,distanceRGBA_vert:av,distanceRGBA_frag:cv,equirect_vert:lv,equirect_frag:uv,linedashed_vert:hv,linedashed_frag:fv,meshbasic_vert:dv,meshbasic_frag:pv,meshlambert_vert:mv,meshlambert_frag:gv,meshmatcap_vert:xv,meshmatcap_frag:vv,meshnormal_vert:_v,meshnormal_frag:yv,meshphong_vert:Mv,meshphong_frag:bv,meshphysical_vert:Sv,meshphysical_frag:Ev,meshtoon_vert:wv,meshtoon_frag:Tv,points_vert:Av,points_frag:Rv,shadow_vert:Cv,shadow_frag:Pv,sprite_vert:Iv,sprite_frag:Lv},Pe={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Pi={basic:{uniforms:wn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:wn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:wn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:wn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:wn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:wn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:wn([Pe.points,Pe.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:wn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:wn([Pe.common,Pe.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:wn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:wn([Pe.sprite,Pe.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:wn([Pe.common,Pe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:wn([Pe.lights,Pe.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Pi.physical={uniforms:wn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};Fa={r:0,b:0,g:0},Os=new Xt,Dv=new Je;Es=class extends rc{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},br=4,Ad=[.125,.215,.35,.446,.526,.582],Gs=20,Yl=new Es,Rd=new Ze,$l=null,Zl=0,Jl=0,Kl=!1,Hs=(1+Math.sqrt(5))/2,yr=1/Hs,Cd=[new D(-Hs,yr,0),new D(Hs,yr,0),new D(-yr,0,Hs),new D(yr,0,Hs),new D(0,Hs,-yr),new D(0,Hs,yr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Nr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){$l=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($l,Zl,Jl),this._renderer.xr.enabled=Kl,e.scissorTest=!1,za(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cr||e.mapping===Pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$l=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:Yn,format:Gn,colorSpace:Hr,depthBuffer:!1},s=Pd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hv(r)),this._blurMaterial=kv(r,e,t)}return s}_compileMaterial(e){let t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,Yl)}_sceneToCubeUV(e,t,i,s){let a=new dn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Rd),h.toneMapping=ys,h.autoClear=!1;let d=new xi({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),p=new ot(new St,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(Rd),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let _=this._cubeSize;za(s,y*_,m>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Cr||e.mapping===Pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Id());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;za(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Yl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cd[(s-r-1)%Cd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ot(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gs-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Gs;g>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gs}`);let m=[],y=0;for(let T=0;T<Gs;++T){let I=T/x,M=Math.exp(-I*I/2);m.push(M),T===0?y+=M:T<g&&(y+=2*M)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-i;let v=this._sizeLods[s],w=3*v*(s>_-br?s-_+br:0),S=4*(this._cubeSize-v);za(t,w,S,3*v,2*v),c.setRenderTarget(t),c.render(u,Yl)}};Fr=class extends pn{constructor(e,t,i,s,r,o,a,c,l,h=wr){if(h!==wr&&h!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===wr&&(i=Qi),i===void 0&&h===Lr&&(i=Ir),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Wn,this.minFilter=c!==void 0?c:Wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Rp=new pn,Dd=new Fr(1,1),Cp=new Dr,Pp=new qu,Ip=new oc,Ud=[],Nd=[],Fd=new Float32Array(16),zd=new Float32Array(9),Od=new Float32Array(4);Zu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=p_(t.type)}},Ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U_(t.type)}},Ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},jl=/(\w+)(\])?(\[|\.)?/g;Ar=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);N_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};F_=37297,z_=0;kd=new rt;Oa=new D;q_=/^[ \t]*#include +<([\w\d./]+)>/gm;Y_=new Map;Z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;iy=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new eh(e),t.set(e,i)),i}},eh=class{constructor(e){this.id=iy++,this.code=e,this.usedTimes=0}};uy=0;wo=class extends Di{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},th=class extends Di{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,my=`uniform sampler2D shadow_pass;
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
}`;xy={[ou]:au,[cu]:hu,[lu]:fu,[Rr]:uu,[au]:ou,[hu]:cu,[fu]:lu,[uu]:Rr};nh=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ei=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},by={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(by)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ei;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ey=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new pn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new en({vertexShader:Sy,fragmentShader:Ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new An(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends Ss{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,x=new ih,g=t.getContextAttributes(),m=null,y=null,_=[],v=[],w=new _e,S=null,T=new dn;T.viewport=new dt;let I=new dn;I.viewport=new dt;let M=[T,I],b=new nh,A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ue=_[$];return ue===void 0&&(ue=new xo,_[$]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function($){let ue=_[$];return ue===void 0&&(ue=new xo,_[$]=ue),ue.getGripSpace()},this.getHand=function($){let ue=_[$];return ue===void 0&&(ue=new xo,_[$]=ue),ue.getHandSpace()};function N($){let ue=v.indexOf($.inputSource);if(ue===-1)return;let Se=_[ue];Se!==void 0&&(Se.update($.inputSource,$.frame,l||o),Se.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",B);for(let $=0;$<_.length;$++){let ue=v[$];ue!==null&&(v[$]=null,_[$].disconnect(ue))}A=null,L=null,x.reset(),e.setRenderTarget(m),d=null,f=null,u=null,s=null,y=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0){let ue={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Tn(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ue=null,Se=null,ge=null;g.depth&&(ge=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=g.stencil?Lr:wr,Se=g.stencil?Ir:Qi);let Re={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Tn(f.textureWidth,f.textureHeight,{format:Gn,type:pi,depthTexture:new Fr(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),De.setContext(s),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B($){for(let ue=0;ue<$.removed.length;ue++){let Se=$.removed[ue],ge=v.indexOf(Se);ge>=0&&(v[ge]=null,_[ge].disconnect(Se))}for(let ue=0;ue<$.added.length;ue++){let Se=$.added[ue],ge=v.indexOf(Se);if(ge===-1){for(let Ue=0;Ue<_.length;Ue++)if(Ue>=v.length){v.push(Se),ge=Ue;break}else if(v[Ue]===null){v[Ue]=Se,ge=Ue;break}if(ge===-1)break}let Re=_[ge];Re&&Re.connect(Se)}}let F=new D,J=new D;function k($,ue,Se){F.setFromMatrixPosition(ue.matrixWorld),J.setFromMatrixPosition(Se.matrixWorld);let ge=F.distanceTo(J),Re=ue.projectionMatrix.elements,Ue=Se.projectionMatrix.elements,ae=Re[14]/(Re[10]-1),me=Re[14]/(Re[10]+1),X=(Re[9]+1)/Re[5],ee=(Re[9]-1)/Re[5],C=(Re[8]-1)/Re[0],he=(Ue[8]+1)/Ue[0],Y=ae*C,j=ae*he,oe=ge/(-C+he),Ae=oe*-C;if(ue.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ae),$.translateZ(oe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Re[10]===-1)$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let Me=ae+oe,P=me+oe,E=Y-Ae,W=j+(ge-Ae),te=X*me/P*Me,le=ee*me/P*Me;$.projectionMatrix.makePerspective(E,W,te,le,Me,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function re($,ue){ue===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ue.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ue=$.near,Se=$.far;x.texture!==null&&(x.depthNear>0&&(ue=x.depthNear),x.depthFar>0&&(Se=x.depthFar)),b.near=I.near=T.near=ue,b.far=I.far=T.far=Se,(A!==b.near||L!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,L=b.far),T.layers.mask=$.layers.mask|2,I.layers.mask=$.layers.mask|4,b.layers.mask=T.layers.mask|I.layers.mask;let ge=$.parent,Re=b.cameras;re(b,ge);for(let Ue=0;Ue<Re.length;Ue++)re(Re[Ue],ge);Re.length===2?k(b,T,I):b.projectionMatrix.copy(T.projectionMatrix),de($,b,ge)};function de($,ue,Se){Se===null?$.matrix.copy(ue.matrixWorld):($.matrix.copy(Se.matrixWorld),$.matrix.invert(),$.matrix.multiply(ue.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Gu*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let ve=null;function we($,ue){if(h=ue.getViewerPose(l||o),p=ue,h!==null){let Se=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ge=!1;Se.length!==b.cameras.length&&(b.cameras.length=0,ge=!0);for(let Ue=0;Ue<Se.length;Ue++){let ae=Se[Ue],me=null;if(d!==null)me=d.getViewport(ae);else{let ee=u.getViewSubImage(f,ae);me=ee.viewport,Ue===0&&(e.setRenderTargetTextures(y,ee.colorTexture,f.ignoreDepthValues?void 0:ee.depthStencilTexture),e.setRenderTarget(y))}let X=M[Ue];X===void 0&&(X=new dn,X.layers.enable(Ue),X.viewport=new dt,M[Ue]=X),X.matrix.fromArray(ae.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(ae.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(me.x,me.y,me.width,me.height),Ue===0&&(b.matrix.copy(X.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ge===!0&&b.cameras.push(X)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){let Ue=u.getDepthInformation(Se[0]);Ue&&Ue.isValid&&Ue.texture&&x.init(e,Ue,s.renderState)}}for(let Se=0;Se<_.length;Se++){let ge=v[Se],Re=_[Se];ge!==null&&Re!==void 0&&Re.update(ge,ue,l||o)}ve&&ve($,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),p=null}let De=new Ap;De.setAnimationLoop(we),this.setAnimationLoop=function($){ve=$},this.dispose=function(){}}},Bs=new Xt,wy=new Je;ac=class{constructor(e={}){let{canvas:t=Rg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this.toneMapping=ys,this.toneMappingExposure=1;let v=this,w=!1,S=0,T=0,I=null,M=-1,b=null,A=new dt,L=new dt,N=null,z=new Ze(0),B=0,F=t.width,J=t.height,k=1,re=null,de=null,ve=new dt(0,0,F,J),we=new dt(0,0,F,J),De=!1,$=new Eo,ue=!1,Se=!1,ge=new Je,Re=new Je,Ue=new D,ae=new dt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},X=!1;function ee(){return I===null?k:1}let C=i;function he(R,V){return t.getContext(R,V)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),C===null){let V="webgl2";if(C=he(V,R),C===null)throw he(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Y,j,oe,Ae,Me,P,E,W,te,le,H,ie,ce,ye,Ye,xe,Ee,Ne,ze,Ie,nt,Ke,wt,U;function pe(){Y=new Gv(C),Y.init(),Ke=new My(C,Y),j=new zv(C,Y,e,Ke),oe=new vy(C,Y),j.reverseDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),Ae=new qv(C),Me=new ry,P=new yy(C,Y,oe,Me,j,Ke,Ae),E=new Bv(v),W=new Vv(v),te=new Qg(C),wt=new Nv(C,te),le=new Wv(C,te,Ae,wt),H=new $v(C,le,te,Ae),ze=new Yv(C,j,P),xe=new Ov(Me),ie=new sy(v,E,W,Y,j,wt,xe),ce=new Ty(v,Me),ye=new ay,Ye=new dy(Y),Ne=new Uv(v,E,W,oe,H,d,c),Ee=new gy(v,H,j),U=new Ay(C,Ae,j,oe),Ie=new Fv(C,Y,Ae),nt=new Xv(C,Y,Ae),Ae.programs=ie.programs,v.capabilities=j,v.extensions=Y,v.properties=Me,v.renderLists=ye,v.shadowMap=Ee,v.state=oe,v.info=Ae}pe();let q=new sh(v,C);this.xr=q,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let R=Y.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Y.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(F,J,!1))},this.getSize=function(R){return R.set(F,J)},this.setSize=function(R,V,K=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,J=V,t.width=Math.floor(R*k),t.height=Math.floor(V*k),K===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(F*k,J*k).floor()},this.setDrawingBufferSize=function(R,V,K){F=R,J=V,k=K,t.width=Math.floor(R*K),t.height=Math.floor(V*K),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(ve)},this.setViewport=function(R,V,K,Q){R.isVector4?ve.set(R.x,R.y,R.z,R.w):ve.set(R,V,K,Q),oe.viewport(A.copy(ve).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(we)},this.setScissor=function(R,V,K,Q){R.isVector4?we.set(R.x,R.y,R.z,R.w):we.set(R,V,K,Q),oe.scissor(L.copy(we).multiplyScalar(k).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(R){oe.setScissorTest(De=R)},this.setOpaqueSort=function(R){re=R},this.setTransparentSort=function(R){de=R},this.getClearColor=function(R){return R.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(R=!0,V=!0,K=!0){let Q=0;if(R){let G=!1;if(I!==null){let Te=I.texture.format;G=Te===Uh||Te===Dh||Te===Lh}if(G){let Te=I.texture.type,Le=Te===pi||Te===Qi||Te===Mo||Te===Ir||Te===Ph||Te===Ih,Ge=Ne.getClearColor(),We=Ne.getClearAlpha(),Qe=Ge.r,st=Ge.g,Xe=Ge.b;Le?(p[0]=Qe,p[1]=st,p[2]=Xe,p[3]=We,C.clearBufferuiv(C.COLOR,0,p)):(x[0]=Qe,x[1]=st,x[2]=Xe,x[3]=We,C.clearBufferiv(C.COLOR,0,x))}else Q|=C.COLOR_BUFFER_BIT}V&&(Q|=C.DEPTH_BUFFER_BIT),K&&(Q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),ye.dispose(),Ye.dispose(),Me.dispose(),E.dispose(),W.dispose(),H.dispose(),wt.dispose(),U.dispose(),ie.dispose(),q.dispose(),q.removeEventListener("sessionstart",Wf),q.removeEventListener("sessionend",Xf),Ds.stop()};function fe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=Ae.autoReset,V=Ee.enabled,K=Ee.autoUpdate,Q=Ee.needsUpdate,G=Ee.type;pe(),Ae.autoReset=R,Ee.enabled=V,Ee.autoUpdate=K,Ee.needsUpdate=Q,Ee.type=G}function Ce(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function it(R){let V=R.target;V.removeEventListener("dispose",it),Ht(V)}function Ht(R){vn(R),Me.remove(R)}function vn(R){let V=Me.get(R).programs;V!==void 0&&(V.forEach(function(K){ie.releaseProgram(K)}),R.isShaderMaterial&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,K,Q,G,Te){V===null&&(V=me);let Le=G.isMesh&&G.matrixWorld.determinant()<0,Ge=B0(R,V,K,Q,G);oe.setMaterial(Q,Le);let We=K.index,Qe=1;if(Q.wireframe===!0){if(We=le.getWireframeAttribute(K),We===void 0)return;Qe=2}let st=K.drawRange,Xe=K.attributes.position,ft=st.start*Qe,Ct=(st.start+st.count)*Qe;Te!==null&&(ft=Math.max(ft,Te.start*Qe),Ct=Math.min(Ct,(Te.start+Te.count)*Qe)),We!==null?(ft=Math.max(ft,0),Ct=Math.min(Ct,We.count)):Xe!=null&&(ft=Math.max(ft,0),Ct=Math.min(Ct,Xe.count));let Pt=Ct-ft;if(Pt<0||Pt===1/0)return;wt.setup(G,Q,Ge,K,We);let Dn,vt=Ie;if(We!==null&&(Dn=te.get(We),vt=nt,vt.setIndex(Dn)),G.isMesh)Q.wireframe===!0?(oe.setLineWidth(Q.wireframeLinewidth*ee()),vt.setMode(C.LINES)):vt.setMode(C.TRIANGLES);else if(G.isLine){let qe=Q.linewidth;qe===void 0&&(qe=1),oe.setLineWidth(qe*ee()),G.isLineSegments?vt.setMode(C.LINES):G.isLineLoop?vt.setMode(C.LINE_LOOP):vt.setMode(C.LINE_STRIP)}else G.isPoints?vt.setMode(C.POINTS):G.isSprite&&vt.setMode(C.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)vt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))vt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let qe=G._multiDrawStarts,Vi=G._multiDrawCounts,_t=G._multiDrawCount,li=We?te.get(We).bytesPerElement:1,or=Me.get(Q).currentProgram.getUniforms();for(let Hn=0;Hn<_t;Hn++)or.setValue(C,"_gl_DrawID",Hn),vt.render(qe[Hn]/li,Vi[Hn])}else if(G.isInstancedMesh)vt.renderInstances(ft,Pt,G.count);else if(K.isInstancedBufferGeometry){let qe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Vi=Math.min(K.instanceCount,qe);vt.renderInstances(ft,Pt,Vi)}else vt.render(ft,Pt)};function bt(R,V,K){R.transparent===!0&&R.side===Qt&&R.forceSinglePass===!1?(R.side=Mn,R.needsUpdate=!0,xa(R,V,K),R.side=Ms,R.needsUpdate=!0,xa(R,V,K),R.side=Qt):xa(R,V,K)}this.compile=function(R,V,K=null){K===null&&(K=R),m=Ye.get(K),m.init(V),_.push(m),K.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),R!==K&&R.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let Q=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Te=G.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let Ge=Te[Le];bt(Ge,K,G),Q.add(Ge)}else bt(Te,K,G),Q.add(Te)}),_.pop(),m=null,Q},this.compileAsync=function(R,V,K=null){let Q=this.compile(R,V,K);return new Promise(G=>{function Te(){if(Q.forEach(function(Le){Me.get(Le).currentProgram.isReady()&&Q.delete(Le)}),Q.size===0){G(R);return}setTimeout(Te,10)}Y.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let ci=null;function ki(R){ci&&ci(R)}function Wf(){Ds.stop()}function Xf(){Ds.start()}let Ds=new Ap;Ds.setAnimationLoop(ki),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(R){ci=R,q.setAnimationLoop(R),R===null?Ds.stop():Ds.start()},q.addEventListener("sessionstart",Wf),q.addEventListener("sessionend",Xf),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(V),V=q.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,V,I),m=Ye.get(R,_.length),m.init(V),_.push(m),Re.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),$.setFromProjectionMatrix(Re),Se=this.localClippingEnabled,ue=xe.init(this.clippingPlanes,Se),g=ye.get(R,y.length),g.init(),y.push(g),q.enabled===!0&&q.isPresenting===!0){let Te=v.xr.getDepthSensingMesh();Te!==null&&bl(Te,V,-1/0,v.sortObjects)}bl(R,V,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(re,de),X=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,X&&Ne.addToRenderList(g,R),this.info.render.frame++,ue===!0&&xe.beginShadows();let K=m.state.shadowsArray;Ee.render(K,R,V),ue===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=g.opaque,G=g.transmissive;if(m.setupLights(),V.isArrayCamera){let Te=V.cameras;if(G.length>0)for(let Le=0,Ge=Te.length;Le<Ge;Le++){let We=Te[Le];Yf(Q,G,R,We)}X&&Ne.render(R);for(let Le=0,Ge=Te.length;Le<Ge;Le++){let We=Te[Le];qf(g,R,We,We.viewport)}}else G.length>0&&Yf(Q,G,R,V),X&&Ne.render(R),qf(g,R,V);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(v,R,V),wt.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(m=_[_.length-1],ue===!0&&xe.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function bl(R,V,K,Q){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||$.intersectsSprite(R)){Q&&ae.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Re);let Le=H.update(R),Ge=R.material;Ge.visible&&g.push(R,Le,Ge,K,ae.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||$.intersectsObject(R))){let Le=H.update(R),Ge=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ae.copy(R.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),ae.copy(Le.boundingSphere.center)),ae.applyMatrix4(R.matrixWorld).applyMatrix4(Re)),Array.isArray(Ge)){let We=Le.groups;for(let Qe=0,st=We.length;Qe<st;Qe++){let Xe=We[Qe],ft=Ge[Xe.materialIndex];ft&&ft.visible&&g.push(R,Le,ft,K,ae.z,Xe)}}else Ge.visible&&g.push(R,Le,Ge,K,ae.z,null)}}let Te=R.children;for(let Le=0,Ge=Te.length;Le<Ge;Le++)bl(Te[Le],V,K,Q)}function qf(R,V,K,Q){let G=R.opaque,Te=R.transmissive,Le=R.transparent;m.setupLightsView(K),ue===!0&&xe.setGlobalState(v.clippingPlanes,K),Q&&oe.viewport(A.copy(Q)),G.length>0&&ga(G,V,K),Te.length>0&&ga(Te,V,K),Le.length>0&&ga(Le,V,K),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Yf(R,V,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Q.id]===void 0&&(m.state.transmissionRenderTarget[Q.id]=new Tn(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?Yn:pi,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let Te=m.state.transmissionRenderTarget[Q.id],Le=Q.viewport||A;Te.setSize(Le.z,Le.w);let Ge=v.getRenderTarget();v.setRenderTarget(Te),v.getClearColor(z),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),X&&Ne.render(K);let We=v.toneMapping;v.toneMapping=ys;let Qe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),m.setupLightsView(Q),ue===!0&&xe.setGlobalState(v.clippingPlanes,Q),ga(R,K,Q),P.updateMultisampleRenderTarget(Te),P.updateRenderTargetMipmap(Te),Y.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Xe=0,ft=V.length;Xe<ft;Xe++){let Ct=V[Xe],Pt=Ct.object,Dn=Ct.geometry,vt=Ct.material,qe=Ct.group;if(vt.side===Qt&&Pt.layers.test(Q.layers)){let Vi=vt.side;vt.side=Mn,vt.needsUpdate=!0,$f(Pt,K,Q,Dn,vt,qe),vt.side=Vi,vt.needsUpdate=!0,st=!0}}st===!0&&(P.updateMultisampleRenderTarget(Te),P.updateRenderTargetMipmap(Te))}v.setRenderTarget(Ge),v.setClearColor(z,B),Qe!==void 0&&(Q.viewport=Qe),v.toneMapping=We}function ga(R,V,K){let Q=V.isScene===!0?V.overrideMaterial:null;for(let G=0,Te=R.length;G<Te;G++){let Le=R[G],Ge=Le.object,We=Le.geometry,Qe=Q===null?Le.material:Q,st=Le.group;Ge.layers.test(K.layers)&&$f(Ge,V,K,We,Qe,st)}}function $f(R,V,K,Q,G,Te){R.onBeforeRender(v,V,K,Q,G,Te),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(v,V,K,Q,R,Te),G.transparent===!0&&G.side===Qt&&G.forceSinglePass===!1?(G.side=Mn,G.needsUpdate=!0,v.renderBufferDirect(K,V,Q,G,R,Te),G.side=Ms,G.needsUpdate=!0,v.renderBufferDirect(K,V,Q,G,R,Te),G.side=Qt):v.renderBufferDirect(K,V,Q,G,R,Te),R.onAfterRender(v,V,K,Q,G,Te)}function xa(R,V,K){V.isScene!==!0&&(V=me);let Q=Me.get(R),G=m.state.lights,Te=m.state.shadowsArray,Le=G.state.version,Ge=ie.getParameters(R,G.state,Te,V,K),We=ie.getProgramCacheKey(Ge),Qe=Q.programs;Q.environment=R.isMeshStandardMaterial?V.environment:null,Q.fog=V.fog,Q.envMap=(R.isMeshStandardMaterial?W:E).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Qe===void 0&&(R.addEventListener("dispose",it),Qe=new Map,Q.programs=Qe);let st=Qe.get(We);if(st!==void 0){if(Q.currentProgram===st&&Q.lightsStateVersion===Le)return Jf(R,Ge),st}else Ge.uniforms=ie.getUniforms(R),R.onBeforeCompile(Ge,v),st=ie.acquireProgram(Ge,We),Qe.set(We,st),Q.uniforms=Ge.uniforms;let Xe=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=xe.uniform),Jf(R,Ge),Q.needsLights=k0(R),Q.lightsStateVersion=Le,Q.needsLights&&(Xe.ambientLightColor.value=G.state.ambient,Xe.lightProbe.value=G.state.probe,Xe.directionalLights.value=G.state.directional,Xe.directionalLightShadows.value=G.state.directionalShadow,Xe.spotLights.value=G.state.spot,Xe.spotLightShadows.value=G.state.spotShadow,Xe.rectAreaLights.value=G.state.rectArea,Xe.ltc_1.value=G.state.rectAreaLTC1,Xe.ltc_2.value=G.state.rectAreaLTC2,Xe.pointLights.value=G.state.point,Xe.pointLightShadows.value=G.state.pointShadow,Xe.hemisphereLights.value=G.state.hemi,Xe.directionalShadowMap.value=G.state.directionalShadowMap,Xe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Xe.spotShadowMap.value=G.state.spotShadowMap,Xe.spotLightMatrix.value=G.state.spotLightMatrix,Xe.spotLightMap.value=G.state.spotLightMap,Xe.pointShadowMap.value=G.state.pointShadowMap,Xe.pointShadowMatrix.value=G.state.pointShadowMatrix),Q.currentProgram=st,Q.uniformsList=null,st}function Zf(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=Ar.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Jf(R,V){let K=Me.get(R);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function B0(R,V,K,Q,G){V.isScene!==!0&&(V=me),P.resetTextureUnits();let Te=V.fog,Le=Q.isMeshStandardMaterial?V.environment:null,Ge=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Hr,We=(Q.isMeshStandardMaterial?W:E).get(Q.envMap||Le),Qe=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,st=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Xe=!!K.morphAttributes.position,ft=!!K.morphAttributes.normal,Ct=!!K.morphAttributes.color,Pt=ys;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Pt=v.toneMapping);let Dn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,vt=Dn!==void 0?Dn.length:0,qe=Me.get(Q),Vi=m.state.lights;if(ue===!0&&(Se===!0||R!==b)){let jn=R===b&&Q.id===M;xe.setState(Q,R,jn)}let _t=!1;Q.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Vi.state.version||qe.outputColorSpace!==Ge||G.isBatchedMesh&&qe.batching===!1||!G.isBatchedMesh&&qe.batching===!0||G.isBatchedMesh&&qe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&qe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&qe.instancing===!1||!G.isInstancedMesh&&qe.instancing===!0||G.isSkinnedMesh&&qe.skinning===!1||!G.isSkinnedMesh&&qe.skinning===!0||G.isInstancedMesh&&qe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&qe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&qe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&qe.instancingMorph===!1&&G.morphTexture!==null||qe.envMap!==We||Q.fog===!0&&qe.fog!==Te||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==xe.numPlanes||qe.numIntersection!==xe.numIntersection)||qe.vertexAlphas!==Qe||qe.vertexTangents!==st||qe.morphTargets!==Xe||qe.morphNormals!==ft||qe.morphColors!==Ct||qe.toneMapping!==Pt||qe.morphTargetsCount!==vt)&&(_t=!0):(_t=!0,qe.__version=Q.version);let li=qe.currentProgram;_t===!0&&(li=xa(Q,V,G));let or=!1,Hn=!1,so=!1,It=li.getUniforms(),Ci=qe.uniforms;if(oe.useProgram(li.program)&&(or=!0,Hn=!0,so=!0),Q.id!==M&&(M=Q.id,Hn=!0),or||b!==R){oe.buffers.depth.getReversed()?(ge.copy(R.projectionMatrix),Pg(ge),Ig(ge),It.setValue(C,"projectionMatrix",ge)):It.setValue(C,"projectionMatrix",R.projectionMatrix),It.setValue(C,"viewMatrix",R.matrixWorldInverse);let us=It.map.cameraPosition;us!==void 0&&us.setValue(C,Ue.setFromMatrixPosition(R.matrixWorld)),j.logarithmicDepthBuffer&&It.setValue(C,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&It.setValue(C,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Hn=!0,so=!0)}if(G.isSkinnedMesh){It.setOptional(C,G,"bindMatrix"),It.setOptional(C,G,"bindMatrixInverse");let jn=G.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),It.setValue(C,"boneTexture",jn.boneTexture,P))}G.isBatchedMesh&&(It.setOptional(C,G,"batchingTexture"),It.setValue(C,"batchingTexture",G._matricesTexture,P),It.setOptional(C,G,"batchingIdTexture"),It.setValue(C,"batchingIdTexture",G._indirectTexture,P),It.setOptional(C,G,"batchingColorTexture"),G._colorsTexture!==null&&It.setValue(C,"batchingColorTexture",G._colorsTexture,P));let ro=K.morphAttributes;if((ro.position!==void 0||ro.normal!==void 0||ro.color!==void 0)&&ze.update(G,K,li),(Hn||qe.receiveShadow!==G.receiveShadow)&&(qe.receiveShadow=G.receiveShadow,It.setValue(C,"receiveShadow",G.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Ci.envMap.value=We,Ci.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&V.environment!==null&&(Ci.envMapIntensity.value=V.environmentIntensity),Hn&&(It.setValue(C,"toneMappingExposure",v.toneMappingExposure),qe.needsLights&&H0(Ci,so),Te&&Q.fog===!0&&ce.refreshFogUniforms(Ci,Te),ce.refreshMaterialUniforms(Ci,Q,k,J,m.state.transmissionRenderTarget[R.id]),Ar.upload(C,Zf(qe),Ci,P)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ar.upload(C,Zf(qe),Ci,P),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&It.setValue(C,"center",G.center),It.setValue(C,"modelViewMatrix",G.modelViewMatrix),It.setValue(C,"normalMatrix",G.normalMatrix),It.setValue(C,"modelMatrix",G.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let jn=Q.uniformsGroups;for(let us=0,hs=jn.length;us<hs;us++){let Kf=jn[us];U.update(Kf,li),U.bind(Kf,li)}}return li}function H0(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function k0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,V,K){Me.get(R.texture).__webglTexture=V,Me.get(R.depthTexture).__webglTexture=K;let Q=Me.get(R);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=K===void 0,Q.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,V){let K=Me.get(R);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,K=0){I=R,S=V,T=K;let Q=!0,G=null,Te=!1,Le=!1;if(R){let We=Me.get(R);if(We.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(C.FRAMEBUFFER,null),Q=!1;else if(We.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(We.__hasExternalTextures)P.rebindTextures(R,Me.get(R.texture).__webglTexture,Me.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Xe=R.depthTexture;if(We.__boundDepthTexture!==Xe){if(Xe!==null&&Me.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}let Qe=R.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Le=!0);let st=Me.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(st[V])?G=st[V][K]:G=st[V],Te=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?G=Me.get(R).__webglMultisampledFramebuffer:Array.isArray(st)?G=st[K]:G=st,A.copy(R.viewport),L.copy(R.scissor),N=R.scissorTest}else A.copy(ve).multiplyScalar(k).floor(),L.copy(we).multiplyScalar(k).floor(),N=De;if(oe.bindFramebuffer(C.FRAMEBUFFER,G)&&Q&&oe.drawBuffers(R,G),oe.viewport(A),oe.scissor(L),oe.setScissorTest(N),Te){let We=Me.get(R.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+V,We.__webglTexture,K)}else if(Le){let We=Me.get(R.texture),Qe=V||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,We.__webglTexture,K||0,Qe)}M=-1},this.readRenderTargetPixels=function(R,V,K,Q,G,Te,Le){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Me.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ge=Ge[Le]),Ge){oe.bindFramebuffer(C.FRAMEBUFFER,Ge);try{let We=R.texture,Qe=We.format,st=We.type;if(!j.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Q&&K>=0&&K<=R.height-G&&C.readPixels(V,K,Q,G,Ke.convert(Qe),Ke.convert(st),Te)}finally{let We=I!==null?Me.get(I).__webglFramebuffer:null;oe.bindFramebuffer(C.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,V,K,Q,G,Te,Le){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Me.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ge=Ge[Le]),Ge){let We=R.texture,Qe=We.format,st=We.type;if(!j.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=R.width-Q&&K>=0&&K<=R.height-G){oe.bindFramebuffer(C.FRAMEBUFFER,Ge);let Xe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Xe),C.bufferData(C.PIXEL_PACK_BUFFER,Te.byteLength,C.STREAM_READ),C.readPixels(V,K,Q,G,Ke.convert(Qe),Ke.convert(st),0);let ft=I!==null?Me.get(I).__webglFramebuffer:null;oe.bindFramebuffer(C.FRAMEBUFFER,ft);let Ct=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Cg(C,Ct,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Xe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Te),C.deleteBuffer(Xe),C.deleteSync(Ct),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,K=0){R.isTexture!==!0&&(mo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1]);let Q=Math.pow(2,-K),G=Math.floor(R.image.width*Q),Te=Math.floor(R.image.height*Q),Le=V!==null?V.x:0,Ge=V!==null?V.y:0;P.setTexture2D(R,0),C.copyTexSubImage2D(C.TEXTURE_2D,K,0,0,Le,Ge,G,Te),oe.unbindTexture()},this.copyTextureToTexture=function(R,V,K=null,Q=null,G=0){R.isTexture!==!0&&(mo("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,R=arguments[1],V=arguments[2],G=arguments[3]||0,K=null);let Te,Le,Ge,We,Qe,st,Xe,ft,Ct,Pt=R.isCompressedTexture?R.mipmaps[G]:R.image;K!==null?(Te=K.max.x-K.min.x,Le=K.max.y-K.min.y,Ge=K.isBox3?K.max.z-K.min.z:1,We=K.min.x,Qe=K.min.y,st=K.isBox3?K.min.z:0):(Te=Pt.width,Le=Pt.height,Ge=Pt.depth||1,We=0,Qe=0,st=0),Q!==null?(Xe=Q.x,ft=Q.y,Ct=Q.z):(Xe=0,ft=0,Ct=0);let Dn=Ke.convert(V.format),vt=Ke.convert(V.type),qe;V.isData3DTexture?(P.setTexture3D(V,0),qe=C.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(P.setTexture2DArray(V,0),qe=C.TEXTURE_2D_ARRAY):(P.setTexture2D(V,0),qe=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,V.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,V.unpackAlignment);let Vi=C.getParameter(C.UNPACK_ROW_LENGTH),_t=C.getParameter(C.UNPACK_IMAGE_HEIGHT),li=C.getParameter(C.UNPACK_SKIP_PIXELS),or=C.getParameter(C.UNPACK_SKIP_ROWS),Hn=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Pt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Pt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,We),C.pixelStorei(C.UNPACK_SKIP_ROWS,Qe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,st);let so=R.isDataArrayTexture||R.isData3DTexture,It=V.isDataArrayTexture||V.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Ci=Me.get(R),ro=Me.get(V),jn=Me.get(Ci.__renderTarget),us=Me.get(ro.__renderTarget);oe.bindFramebuffer(C.READ_FRAMEBUFFER,jn.__webglFramebuffer),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,us.__webglFramebuffer);for(let hs=0;hs<Ge;hs++)so&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Me.get(R).__webglTexture,G,st+hs),R.isDepthTexture?(It&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Me.get(V).__webglTexture,G,Ct+hs),C.blitFramebuffer(We,Qe,Te,Le,Xe,ft,Te,Le,C.DEPTH_BUFFER_BIT,C.NEAREST)):It?C.copyTexSubImage3D(qe,G,Xe,ft,Ct+hs,We,Qe,Te,Le):C.copyTexSubImage2D(qe,G,Xe,ft,Ct+hs,We,Qe,Te,Le);oe.bindFramebuffer(C.READ_FRAMEBUFFER,null),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else It?R.isDataTexture||R.isData3DTexture?C.texSubImage3D(qe,G,Xe,ft,Ct,Te,Le,Ge,Dn,vt,Pt.data):V.isCompressedArrayTexture?C.compressedTexSubImage3D(qe,G,Xe,ft,Ct,Te,Le,Ge,Dn,Pt.data):C.texSubImage3D(qe,G,Xe,ft,Ct,Te,Le,Ge,Dn,vt,Pt):R.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,G,Xe,ft,Te,Le,Dn,vt,Pt.data):R.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,G,Xe,ft,Pt.width,Pt.height,Dn,Pt.data):C.texSubImage2D(C.TEXTURE_2D,G,Xe,ft,Te,Le,Dn,vt,Pt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Vi),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_t),C.pixelStorei(C.UNPACK_SKIP_PIXELS,li),C.pixelStorei(C.UNPACK_SKIP_ROWS,or),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Hn),G===0&&V.generateMipmaps&&C.generateMipmap(qe),oe.unbindTexture()},this.copyTextureToTexture3D=function(R,V,K=null,Q=null,G=0){return R.isTexture!==!0&&(mo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Q=arguments[1]||null,R=arguments[2],V=arguments[3],G=arguments[4]||0),mo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,V,K,Q,G)},this.initRenderTarget=function(R){Me.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),oe.unbindTexture()},this.resetState=function(){S=0,T=0,I=null,oe.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}},cc=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ws=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xt,this.environmentIntensity=1,this.environmentRotation=new Xt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=class extends pn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Wn,h=Wn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vi=class extends At{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new Je,Kd=new Je,Ba=[],jd=new mi,Ry=new Je,ho=new ot,fo=new gi,_i=class extends ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ry)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),jd.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),fo.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(i),e.ray.intersectsSphere(fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mr),Kd.multiplyMatrices(i,Mr),ho.matrixWorld=Kd,ho.raycast(e,Ba);for(let o=0,a=Ba.length;o<a;o++){let c=Ba[o];c.instanceId=r,c.object=this,t.push(c)}Ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xn(new Float32Array(s*this.count),s,this.count,Js,Ii));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},To=class extends Di{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lc=new D,uc=new D,Qd=new Je,po=new So,Ha=new gi,Ql=new D,ep=new D,rh=class extends mn{constructor(e=new ut,t=new To){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)lc.fromBufferAttribute(t,s-1),uc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=lc.distanceTo(uc);e.setAttribute("lineDistance",new He(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,e.ray.intersectsSphere(Ha)===!1)return;Qd.copy(s).invert(),po.copy(e.ray).applyMatrix4(Qd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=h.getX(x),y=h.getX(x+1),_=ka(this,e,po,c,m,y);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=ka(this,e,po,c,x,g);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=ka(this,e,po,c,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=ka(this,e,po,c,p-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};tp=new D,np=new D,zr=class extends rh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)tp.fromBufferAttribute(t,s),np.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+tp.distanceTo(np);e.setAttribute("lineDistance",new He(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oh=class extends Di{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ip=new Je,ah=new So,Va=new gi,Ga=new D,Ao=class extends mn{constructor(e=new ut,t=new oh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;ip.copy(s).invert(),ah.copy(e.ray).applyMatrix4(ip);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=l.getX(p);Ga.fromBufferAttribute(u,g),sp(Ga,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Ga.fromBufferAttribute(u,p),sp(Ga,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};yi=class extends pn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new _e:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,s=[],r=[],o=[],a=new D,c=new Je;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ln(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ln(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ro=class extends ti{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new _e){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ch=class extends Ro{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Wa=new D,eu=new Oh,tu=new Oh,nu=new Oh,Co=class extends ti{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Wa.subVectors(s[0],s[1]).add(s[0]),l=Wa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Wa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),eu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,x,g),tu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,x,g),nu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(eu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),tu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),nu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(eu.calc(c),tu.calc(c),nu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};hc=class extends ti{constructor(e=new _e,t=new _e,i=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(_o(e,s.x,r.x,o.x,a.x),_o(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lh=class extends ti{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(_o(e,s.x,r.x,o.x,a.x),_o(e,s.y,r.y,o.y,a.y),_o(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fc=class extends ti{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uh=class extends ti{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends ti{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(vo(e,s.x,r.x,o.x),vo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pc=class extends ti{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(vo(e,s.x,r.x,o.x),vo(e,s.y,r.y,o.y),vo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mc=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(rp(a,c.x,l.x,h.x,u.x),rp(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},gc=Object.freeze({__proto__:null,ArcCurve:ch,CatmullRomCurve3:Co,CubicBezierCurve:hc,CubicBezierCurve3:lh,EllipseCurve:Ro,LineCurve:fc,LineCurve3:uh,QuadraticBezierCurve:dc,QuadraticBezierCurve3:pc,SplineCurve:mc}),hh=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new gc[s.type]().fromJSON(s))}return this}},Ws=class extends hh{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new fc(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new dc(this.currentPoint.clone(),new _e(e,t),new _e(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new hc(this.currentPoint.clone(),new _e(e,t),new _e(i,s),new _e(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new mc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Ro(e,t,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xs=class n extends ut{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ln(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new D,f=new _e,d=new D,p=new D,x=new D,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=t;y++){let _=i+y*h*s,v=Math.sin(_),w=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*w,o.push(u.x,u.y,u.z),f.x=y/t,f.y=S/(e.length-1),a.push(f.x,f.y);let T=c[3*S+0]*v,I=c[3*S+1],M=c[3*S+0]*w;l.push(T,I,M)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let v=_+y*e.length,w=v,S=v+e.length,T=v+e.length+1,I=v+1;r.push(w,S,I),r.push(T,I,S)}this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("uv",new He(a,2)),this.setAttribute("normal",new He(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ni=class n extends Xs{constructor(e=1,t=1,i=4,s=8){let r=new Ws;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Zt=class n extends ut{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=i/2,m=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2));function y(){let v=new D,w=new D,S=0,T=(t-e)/i;for(let I=0;I<=r;I++){let M=[],b=I/r,A=b*(t-e)+e;for(let L=0;L<=s;L++){let N=L/s,z=N*c+a,B=Math.sin(z),F=Math.cos(z);w.x=A*B,w.y=-b*i+g,w.z=A*F,u.push(w.x,w.y,w.z),v.set(B,T,F).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-b),M.push(p++)}x.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let b=x[M][I],A=x[M+1][I],L=x[M+1][I+1],N=x[M][I+1];(e>0||M!==0)&&(h.push(b,A,N),S+=3),(t>0||M!==r-1)&&(h.push(A,L,N),S+=3)}l.addGroup(m,S,0),m+=S}function _(v){let w=p,S=new _e,T=new D,I=0,M=v===!0?e:t,b=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),p++;let A=p;for(let L=0;L<=s;L++){let z=L/s*c+a,B=Math.cos(z),F=Math.sin(z);T.x=M*F,T.y=g*b,T.z=M*B,u.push(T.x,T.y,T.z),f.push(0,b,0),S.x=B*.5+.5,S.y=F*.5*b+.5,d.push(S.x,S.y),p++}for(let L=0;L<s;L++){let N=w+L,z=A+L;v===!0?h.push(z,z+1,N):h.push(z+1,z,N),I+=3}l.addGroup(m,I,v===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qs=class n extends Zt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xc=class n extends ut{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new D,v=new D,w=new D;for(let S=0;S<t.length;S+=3)d(t[S+0],_),d(t[S+1],v),d(t[S+2],w),c(_,v,w,y)}function c(y,_,v,w){let S=w+1,T=[];for(let I=0;I<=S;I++){T[I]=[];let M=y.clone().lerp(v,I/S),b=_.clone().lerp(v,I/S),A=S-I;for(let L=0;L<=A;L++)L===0&&I===S?T[I][L]=M:T[I][L]=M.clone().lerp(b,L/A)}for(let I=0;I<S;I++)for(let M=0;M<2*(S-I)-1;M++){let b=Math.floor(M/2);M%2===0?(f(T[I][b+1]),f(T[I+1][b]),f(T[I][b])):(f(T[I][b+1]),f(T[I+1][b+1]),f(T[I+1][b]))}}function l(y){let _=new D;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new D;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;o.push(v,1-w)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],w=o[y+4],S=Math.max(_,v,w),T=Math.min(_,v,w);S>.9&&T<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function p(){let y=new D,_=new D,v=new D,w=new D,S=new _e,T=new _e,I=new _e;for(let M=0,b=0;M<r.length;M+=9,b+=6){y.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),S.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),w.copy(y).add(_).add(v).divideScalar(3);let A=g(w);x(S,b+0,y,A),x(T,b+2,_,A),x(I,b+4,v,A)}}function x(y,_,v,w){w<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},zn=class extends Ws{constructor(e){super(e),this.uuid=kr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ws().fromJSON(s))}return this}},Fy={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Lp(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(i&&(r=ky(n,e,r,t)),n.length>80*t){a=l=n[0],c=h=n[1];for(let p=t;p<s;p+=t)u=n[p],f=n[p+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Po(r,o,t,a,c,d,0),o}};Li=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];ap(e),cp(i,e);let o=e.length;t.forEach(ap);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,cp(i,t[c]);let a=Fy.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};qn=class n extends ut{constructor(e=new zn([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Qy,_,v=!1,w,S,T,I;m&&(_=m.getSpacedPoints(h),v=!0,f=!1,w=m.computeFrenetFrames(h,!1),S=new D,T=new D,I=new D),f||(g=0,d=0,p=0,x=0);let M=a.extractPoints(l),b=M.shape,A=M.holes;if(!Li.isClockWise(b)){b=b.reverse();for(let X=0,ee=A.length;X<ee;X++){let C=A[X];Li.isClockWise(C)&&(A[X]=C.reverse())}}let N=Li.triangulateShape(b,A),z=b;for(let X=0,ee=A.length;X<ee;X++){let C=A[X];b=b.concat(C)}function B(X,ee,C){return ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(ee,C)}let F=b.length,J=N.length;function k(X,ee,C){let he,Y,j,oe=X.x-ee.x,Ae=X.y-ee.y,Me=C.x-X.x,P=C.y-X.y,E=oe*oe+Ae*Ae,W=oe*P-Ae*Me;if(Math.abs(W)>Number.EPSILON){let te=Math.sqrt(E),le=Math.sqrt(Me*Me+P*P),H=ee.x-Ae/te,ie=ee.y+oe/te,ce=C.x-P/le,ye=C.y+Me/le,Ye=((ce-H)*P-(ye-ie)*Me)/(oe*P-Ae*Me);he=H+oe*Ye-X.x,Y=ie+Ae*Ye-X.y;let xe=he*he+Y*Y;if(xe<=2)return new _e(he,Y);j=Math.sqrt(xe/2)}else{let te=!1;oe>Number.EPSILON?Me>Number.EPSILON&&(te=!0):oe<-Number.EPSILON?Me<-Number.EPSILON&&(te=!0):Math.sign(Ae)===Math.sign(P)&&(te=!0),te?(he=-Ae,Y=oe,j=Math.sqrt(E)):(he=oe,Y=Ae,j=Math.sqrt(E/2))}return new _e(he/j,Y/j)}let re=[];for(let X=0,ee=z.length,C=ee-1,he=X+1;X<ee;X++,C++,he++)C===ee&&(C=0),he===ee&&(he=0),re[X]=k(z[X],z[C],z[he]);let de=[],ve,we=re.concat();for(let X=0,ee=A.length;X<ee;X++){let C=A[X];ve=[];for(let he=0,Y=C.length,j=Y-1,oe=he+1;he<Y;he++,j++,oe++)j===Y&&(j=0),oe===Y&&(oe=0),ve[he]=k(C[he],C[j],C[oe]);de.push(ve),we=we.concat(ve)}for(let X=0;X<g;X++){let ee=X/g,C=d*Math.cos(ee*Math.PI/2),he=p*Math.sin(ee*Math.PI/2)+x;for(let Y=0,j=z.length;Y<j;Y++){let oe=B(z[Y],re[Y],he);ge(oe.x,oe.y,-C)}for(let Y=0,j=A.length;Y<j;Y++){let oe=A[Y];ve=de[Y];for(let Ae=0,Me=oe.length;Ae<Me;Ae++){let P=B(oe[Ae],ve[Ae],he);ge(P.x,P.y,-C)}}}let De=p+x;for(let X=0;X<F;X++){let ee=f?B(b[X],we[X],De):b[X];v?(T.copy(w.normals[0]).multiplyScalar(ee.x),S.copy(w.binormals[0]).multiplyScalar(ee.y),I.copy(_[0]).add(T).add(S),ge(I.x,I.y,I.z)):ge(ee.x,ee.y,0)}for(let X=1;X<=h;X++)for(let ee=0;ee<F;ee++){let C=f?B(b[ee],we[ee],De):b[ee];v?(T.copy(w.normals[X]).multiplyScalar(C.x),S.copy(w.binormals[X]).multiplyScalar(C.y),I.copy(_[X]).add(T).add(S),ge(I.x,I.y,I.z)):ge(C.x,C.y,u/h*X)}for(let X=g-1;X>=0;X--){let ee=X/g,C=d*Math.cos(ee*Math.PI/2),he=p*Math.sin(ee*Math.PI/2)+x;for(let Y=0,j=z.length;Y<j;Y++){let oe=B(z[Y],re[Y],he);ge(oe.x,oe.y,u+C)}for(let Y=0,j=A.length;Y<j;Y++){let oe=A[Y];ve=de[Y];for(let Ae=0,Me=oe.length;Ae<Me;Ae++){let P=B(oe[Ae],ve[Ae],he);v?ge(P.x,P.y+_[h-1].y,_[h-1].x+C):ge(P.x,P.y,u+C)}}}$(),ue();function $(){let X=s.length/3;if(f){let ee=0,C=F*ee;for(let he=0;he<J;he++){let Y=N[he];Re(Y[2]+C,Y[1]+C,Y[0]+C)}ee=h+g*2,C=F*ee;for(let he=0;he<J;he++){let Y=N[he];Re(Y[0]+C,Y[1]+C,Y[2]+C)}}else{for(let ee=0;ee<J;ee++){let C=N[ee];Re(C[2],C[1],C[0])}for(let ee=0;ee<J;ee++){let C=N[ee];Re(C[0]+F*h,C[1]+F*h,C[2]+F*h)}}i.addGroup(X,s.length/3-X,0)}function ue(){let X=s.length/3,ee=0;Se(z,ee),ee+=z.length;for(let C=0,he=A.length;C<he;C++){let Y=A[C];Se(Y,ee),ee+=Y.length}i.addGroup(X,s.length/3-X,1)}function Se(X,ee){let C=X.length;for(;--C>=0;){let he=C,Y=C-1;Y<0&&(Y=X.length-1);for(let j=0,oe=h+g*2;j<oe;j++){let Ae=F*j,Me=F*(j+1),P=ee+he+Ae,E=ee+Y+Ae,W=ee+Y+Me,te=ee+he+Me;Ue(P,E,W,te)}}}function ge(X,ee,C){c.push(X),c.push(ee),c.push(C)}function Re(X,ee,C){ae(X),ae(ee),ae(C);let he=s.length/3,Y=y.generateTopUV(i,s,he-3,he-2,he-1);me(Y[0]),me(Y[1]),me(Y[2])}function Ue(X,ee,C,he){ae(X),ae(ee),ae(he),ae(ee),ae(C),ae(he);let Y=s.length/3,j=y.generateSideWallUV(i,s,Y-6,Y-3,Y-2,Y-1);me(j[0]),me(j[1]),me(j[3]),me(j[1]),me(j[2]),me(j[3])}function ae(X){s.push(c[X*3+0]),s.push(c[X*3+1]),s.push(c[X*3+2])}function me(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return eM(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new gc[s.type]().fromJSON(s)),new n(i,e.options)}},Qy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new _e(r,o),new _e(a,c),new _e(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new _e(o,1-c),new _e(l,1-u),new _e(f,1-p),new _e(x,1-m)]:[new _e(a,1-c),new _e(h,1-u),new _e(d,1-p),new _e(g,1-m)]}};sn=class n extends xc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},vc=class n extends xc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},On=class n extends ut{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,f=new D,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],_=m/i,v=0;m===0&&o===0?v=.5/t:m===i&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let S=w/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(S+v,1-_),y.push(l++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let _=h[m][y+1],v=h[m][y],w=h[m+1][y],S=h[m+1][y+1];(m!==0||o>0)&&d.push(_,v,S),(m!==i-1||c<Math.PI)&&d.push(v,w,S)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Mi=class n extends ut{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,y=(s+1)*d+p;o.push(x,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},_c=class n extends ut{constructor(e=new pc(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new _e,h=new D,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),y(),m()}function g(_){h=e.getPointAt(_/t,h);let v=o.normals[_],w=o.binormals[_];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,I=Math.sin(T),M=-Math.cos(T);c.x=M*v.x+I*w.x,c.y=M*v.y+I*w.y,c.z=M*v.z+I*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let w=(s+1)*(_-1)+(v-1),S=(s+1)*_+(v-1),T=(s+1)*_+v,I=(s+1)*(_-1)+v;p.push(w,S,I),p.push(S,T,I)}}function y(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)l.x=_/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new gc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Do=class extends Di{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ui=class extends Di{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};Or=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ph=class extends Or{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:td,endingEnd:td}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nd:r=e,a=2*t-i;break;case id:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case nd:o=e,c=2*i-t;break;case id:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,v=d*g-d*x;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+y*o[l+w]+_*o[c+w]+v*o[u+w];return r}},mh=class extends Or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},gh=class extends Or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ya(t,this.TimeBufferType),this.values=Ya(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ya(e.times,Array),values:Ya(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ph(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qa:t=this.InterpolantFactoryMethodDiscrete;break;case Vu:t=this.InterpolantFactoryMethodLinear;break;case El:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return Vu;case this.InterpolantFactoryMethodSmooth:return El}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&tM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===El,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=Vu;$s=class extends bi{constructor(e,t,i){super(e,t,i)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Qa;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;xh=class extends bi{};xh.prototype.ValueTypeName="color";vh=class extends bi{};vh.prototype.ValueTypeName="number";_h=class extends Or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)$t.slerpFlat(r,0,o,l-a,o,l,c);return r}},yc=class extends bi{InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}};yc.prototype.ValueTypeName="quaternion";yc.prototype.InterpolantFactoryMethodSmooth=void 0;Zs=class extends bi{constructor(e,t,i){super(e,t,i)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Qa;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;yh=class extends bi{};yh.prototype.ValueTypeName="vector";lp={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Mh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},nM=new Mh,Uo=class{constructor(e){this.manager=e!==void 0?e:nM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Uo.DEFAULT_MATERIAL_NAME="__DEFAULT";bh=class extends Uo{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=lp.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=bo("img");function c(){h(),lp.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},Mc=class extends Uo{constructor(e){super(e)}load(e,t,i,s){let r=new pn,o=new bh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},bc=class extends mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sc=class extends bc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},iu=new Je,up=new D,hp=new D,Sh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;up.setFromMatrixPosition(e.matrixWorld),t.position.copy(up),hp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hp),t.updateMatrixWorld(),iu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(iu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(iu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eh=class extends Sh{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ec=class extends bc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Eh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Br=class extends ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Bh="\\[\\]\\.:\\/",iM=new RegExp("["+Bh+"]","g"),Hh="[^"+Bh+"]",sM="[^"+Bh.replace("\\.","")+"]",rM=/((?:WC+[\/:])*)/.source.replace("WC",Hh),oM=/(WCOD+)?/.source.replace("WCOD",sM),aM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),cM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),lM=new RegExp("^"+rM+oM+aM+cM+"$"),uM=["material","materials","bones","map"],wh=class{constructor(e,t,i){let s=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iM,"")}static parseTrackName(e){let t=lM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);uM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=wh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];k2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});async function Np(n){let e=async(u,f)=>{let d=await fetch(u);if(!d.ok)throw Error(u+" "+d.status);return f?d.json():d.arrayBuffer()},t=0,i=u=>u.then(f=>(n(++t/3),f)),[s,r,o]=await Promise.all([i(e("./moroni.json",1)),i(e("./relief.bin")),i(e("./ile.json",1))]);Object.assign(Z,s),Z.x1=Z.x0+(Z.nx-1)*Z.cell,Z.z1=Z.z0+(Z.nz-1)*Z.cell;let a=Z.nx*Z.nz,c=new Uint16Array(r,0,a);Z.H=new Float32Array(a);for(let u=0;u<a;u++)Z.H[u]=c[u]/40-60;Z.G=new Uint8Array(r,a*2,a);let l=a*2+a+(a&1),h=new Uint16Array(r,l,o.nx*o.nz);Z.ile=o,o.H=Float32Array.from(h,u=>u/20-100)}function Be(n,e){let t=(n-Z.x0)/Z.cell,i=(e-Z.z0)/Z.cell;t=Oe(t,0,Z.nx-1.001),i=Oe(i,0,Z.nz-1.001);let s=t|0,r=i|0;t-=s,i-=r;let o=r*Z.nx+s,a=Z.H,c=a[o],l=a[o+1],h=a[o+Z.nx],u=a[o+Z.nx+1];return t+i<1?c+t*(l-c)+i*(h-c):u+(1-t)*(h-u)+(1-i)*(l-u)}function Fp(){es=Math.ceil((Z.x1-Z.x0)/$n),Gr=Math.ceil((Z.z1-Z.z0)/$n),Fo=new Uint8Array(es*Gr)}function zt(n,e){let t=(n-Z.x0)/$n|0,i=(e-Z.z0)/$n|0;return t<0||i<0||t>=es||i>=Gr?9:Fo[i*es+t]}function Cc(n,e,t,i){for(let s=(e-t-Z.z0)/$n|0;s<=(e+t-Z.z0)/$n;s++)for(let r=(n-t-Z.x0)/$n|0;r<=(n+t-Z.x0)/$n;r++)r>=0&&s>=0&&r<es&&s<Gr&&(Fo[s*es+r]|=i)}function Pc(n){let e=1e9,t=-1e9,i=1e9,s=-1e9;for(let r=0;r<n.length;r+=2)e=Math.min(e,n[r]),t=Math.max(t,n[r]),i=Math.min(i,n[r+1]),s=Math.max(s,n[r+1]);for(let r=(i-Z.z0)/$n|0;r<=(s-Z.z0)/$n;r++)for(let o=(e-Z.x0)/$n|0;o<=(t-Z.x0)/$n;o++)o>=0&&r>=0&&o<es&&r<Gr&&(Fo[r*es+o]|=1)}function zo(n,e,t){let i=!1;for(let s=0,r=n.length-2;s<n.length;r=s,s+=2)n[s+1]>t!=n[r+1]>t&&e<(n[r]-n[s])*(t-n[s+1])/(n[r+1]-n[s+1])+n[s]&&(i=!i);return i}var Ft,Oe,et,Ts,Lt,Z,kh,$n,Fo,es,Gr,zp,ii,ts=Un(()=>{Ft=n=>()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Oe=(n,e,t)=>n<e?e:n>t?t:n,et=(n,e,t)=>n+(e-n)*t,Ts=(n,e,t)=>(t=Oe((t-n)/(e-n),0,1),t*t*(3-2*t)),Lt=(n,e)=>e[n()*e.length|0],Z={};kh=(n,e)=>Z.G[Oe(Math.round((e-Z.z0)/Z.cell),0,Z.nz-1)*Z.nx+Oe(Math.round((n-Z.x0)/Z.cell),0,Z.nx-1)],$n=4;zp=()=>({occ:Fo,ow:es,oh:Gr,OC:$n});ii=class{constructor(e){this.s=e,this.m=new Map}add(e,t,i,s,r){let o=this.s;for(let a=Math.floor(t/o);a<=Math.floor(s/o);a++)for(let c=Math.floor(i/o);c<=Math.floor(r/o);c++){let l=a*10007+c,h=this.m.get(l);h?h.push(e):this.m.set(l,[e])}}near(e,t,i,s=new Set){let r=this.s;for(let o=Math.floor((e-i)/r);o<=Math.floor((e+i)/r);o++)for(let a=Math.floor((t-i)/r);a<=Math.floor((t+i)/r);a++){let c=this.m.get(o*10007+a);if(c)for(let l of c)s.add(l)}return s}}});function zc(n){let e={};for(let[t]of Ho)e[t]=!0;return n>=1&&(e.flou=!1),n>=3&&(e.rayons=!1,e.reflets=!1),n>=4&&(e.bloom=!1,e.etalonnage=!1,e.relief=!1),n>=5&&(e.matiere=!1,e.ombres=!1),e}function Xp(n){let e=null;try{e=JSON.parse(localStorage.getItem(Wp))}catch{}let t=e&&e.v===2;return Object.assign(je,zc(n),t&&e.fx?e.fx:{}),je.perso=!!(t&&e.fx),t&&Gp.some(i=>i[0]===e.moment)&&(je.moment=e.moment),je}function Xr(){for(let n of["bruit","relief","matiere","ao","sss"])Fe[n].value=+!!je[n]}function hM(n){let e=n.uniforms;e.uFxBruit=Fe.bruit,e.uFxRelief=Fe.relief,e.uFxMat=Fe.matiere,e.uFxAO=Fe.ao,e.uFxSss=Fe.sss,e.uAOt=Fe.aoTex,e.uAOB=Fe.aoB,e.uMouille=Fe.mouille,e.uPluie=Fe.pluie,e.uNuit=Fe.nuit,e.uTps=Fe.temps,e.uSunV=Fe.sunV,e.uSunC=Fe.sunC,e.uAir=Fe.air,e.uLp=Fe.lampes,e.uHl=Fe.phare,e.uHd=Fe.phareD,e.uRef=Fe.ref,e.uRefM=Fe.refM,e.uRefY=Fe.refY,e.uRefOn=Fe.refOn}function Ei(n,e,t={}){hM(n);let i=n.fragmentShader;e||(e="vMonde",n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMonde;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 mP=vec4(transformed,1.);
#ifdef USE_INSTANCING
mP=instanceMatrix*mP;
#endif
vMonde=(modelMatrix*mP).xyz;`),i=i.replace("#include <common>",`#include <common>
varying vec3 vMonde;`+qr)),n.fragmentShader=i.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*nuitL(${e},inverseTransformDirection(normal,viewMatrix));${t.emis||""}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
#if defined(USE_ENVMAP)&&defined(STANDARD)
iblIrradiance=vec3(0.);
#endif`).replace("#include <opaque_fragment>",`${t.fin||""}{float fD=length(vViewPosition);float fS=max(dot(-vViewPosition/fD,uSunV),0.);outgoingLight=mix(outgoingLight,fogColor+uSunC*(pow(fS,5.)*.16+pow(fS,40.)*.2),1.-exp(-fD*uAir));}
#include <opaque_fragment>`).replace("#include <fog_fragment>","")}function qp(n,e,t){let{occ:i,ow:s,oh:r,OC:o}=n,a=new Float32Array(s*r),c=new Float32Array(s*r);for(let f=0;f<a.length;f++)a[f]=i[f]&1;let l=(f,d,p,x,g)=>{let m=1/(2*f+1);for(let _=0;_<p;_++){let v=0,w=_*g;for(let S=0;S<=f;S++)v+=a[w+S*x];for(let S=0;S<d;S++)c[w+S*x]=v*m,S+f+1<d&&(v+=a[w+(S+f+1)*x]),S-f>=0&&(v-=a[w+(S-f)*x])}let y=a;a=c,c=y};l(3,s,r,1,s),l(3,r,s,s,1),l(2,s,r,1,s),l(2,r,s,s,1);let h=new Uint8Array(s*r);for(let f=0;f<h.length;f++)h[f]=Math.min(255,a[f]*1.9*255);let u=new Xn(h,s,r,Js,pi);u.unpackAlignment=1,u.minFilter=u.magFilter=kt,u.flipY=!1,u.needsUpdate=!0,Fe.aoTex.value=u,Fe.aoB.value.set(e,t,s*o,r*o)}function Yp(n,e,t,i,s,r=.4,o=420){n.getDrawingBufferSize(Gh);let a=Math.max(64,Gh.x*r|0),c=Math.max(64,Gh.y*r|0);Ks||(Ks=new Tn(a,c,{type:Yn})),(Ks.width!==a||Ks.height!==c)&&Ks.setSize(a,c),t.updateMatrixWorld(),un.position.set(t.position.x,2*i-t.position.y,t.position.z),Ic.set(0,0,-1).applyQuaternion(t.quaternion),Ic.y*=-1,Ic.add(un.position),un.up.set(0,1,0).applyQuaternion(t.quaternion),un.up.y*=-1,un.lookAt(Ic),un.near=t.near,un.far=o,un.fov=t.fov,un.aspect=t.aspect,un.updateProjectionMatrix(),un.updateMatrixWorld(),un.matrixWorldInverse.copy(un.matrixWorld).invert(),Fe.refM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(un.projectionMatrix).multiply(un.matrixWorldInverse),Oo.set(fM.set(0,1,0),-(i-.03)).applyMatrix4(un.matrixWorldInverse),ns.set(Oo.normal.x,Oo.normal.y,Oo.normal.z,Oo.constant);let l=un.projectionMatrix.elements;Op.set((Math.sign(ns.x)+l[8])/l[0],(Math.sign(ns.y)+l[9])/l[5],-1,(1+l[10])/l[14]),ns.multiplyScalar(2/ns.dot(Op)),l[2]=ns.x,l[6]=ns.y,l[10]=ns.z+1,l[14]=ns.w;let h=s.map(f=>f.visible);for(let f of s)f.visible=!1;let u=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,Fe.refOn.value=0,Fe.ref.value=null,n.setRenderTarget(Ks),n.clear(),n.render(e,un),n.setRenderTarget(null),n.shadowMap.autoUpdate=u,s.forEach((f,d)=>f.visible=h[d]),Fe.ref.value=Ks.texture,Fe.refY.value=i,Fe.refOn.value=1}function Uc(n,e,t=!1){return new en({vertexShader:dM,fragmentShader:n,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:t})}function pM(n){if(Rn&&(Rn.depthTexture.dispose(),Rn.dispose()),Zp=n,Rn=new Tn(1,1,{type:Yn,samples:n}),Rn.depthTexture=new Fr(1,1),Rn.depthTexture.type=Qi,ko)return;let e=()=>new Tn(1,1,{type:Yn,depthBuffer:!1});Fc=e(),Jt=[e(),e(),e(),e()],ko=new ot(new An(2,2)),ko.frustumCulled=!1,$p=new Es(-1,1,1,-1,0,1),Zn.bright=Uc("uniform sampler2D t;uniform vec2 d;varying vec2 vUv;vec3 g(vec2 o){return min(texture2D(t,vUv+o*d).rgb,vec3(12.));}void main(){vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.3,3.2,l),1.);}",{t:Et(null),d:{value:new _e}}),Zn.blur=Uc("uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.38).rgb+texture2D(t,vUv-d*1.38).rgb)*.316;c+=(texture2D(t,vUv+d*3.23).rgb+texture2D(t,vUv-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}",{t:Et(null),d:{value:new _e}}),Zn.rays=Uc(`uniform sampler2D dep;uniform vec3 sun,sc;uniform float ar;varying vec2 vUv;${Hp}
void main(){vec2 d=(sun.xy-vUv)/24.;vec2 p=vUv+d*h(vUv*999.);float a=0.,w=1.;for(int i=0;i<24;i++){float s=step(.99999,texture2D(dep,p).r);vec2 q=(p-sun.xy)*vec2(ar,1.);a+=s*w*exp(-dot(q,q)*11.);w*=.955;p+=d;}
gl_FragColor=vec4(sc*a/24.*sun.z,1.);}`,{dep:Et(null),sun:Wr(),sc:Fe.sunC,ar:Et(1)}),Zn.fin=Uc(`uniform sampler2D col,dep,b1,b2,ray;uniform float uBloom,uRay,uFlou,uGrade,uT,uAA,uNt;uniform mat4 inv,prev;uniform vec2 px;uniform vec3 cp;varying vec2 vUv;${Hp}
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
 gl_FragColor.rgb+=(h(vUv+uT)-.5)/200.;}`,{col:Et(null),dep:Et(null),b1:Et(null),b2:Et(null),ray:Et(null),uBloom:Et(0),uRay:Et(0),uFlou:Et(0),uGrade:Et(0),uT:Et(0),uAA:Et(0),uNt:Fe.nuit,inv:{value:new Je},prev:{value:new Je},cp:Wr(),px:{value:new _e}},!0)}function Nc(n,e,t){ko.material=e,n.setRenderTarget(t),n.render(ko,$p)}function Jp(n,e,t,i,s,r,o,a){if(a||!(je.bloom||je.rayons||je.flou||je.etalonnage)){n.render(e,t),Dc=!1;return}let c=o<=1?4:0;(!Rn||Zp!==c)&&pM(c),n.getDrawingBufferSize(Wh);let l=Wh.x|0,h=Wh.y|0;if(Rn.width!==l||Rn.height!==h){Rn.setSize(l,h);let d=(p,x)=>p.setSize(Math.max(2,l>>x),Math.max(2,h>>x));d(Fc,2),d(Jt[0],2),d(Jt[1],2),d(Jt[2],4),d(Jt[3],4),Dc=!1}n.setRenderTarget(Rn),n.render(e,t);let u=Zn.fin.uniforms;if(u.col.value=Rn.texture,u.dep.value=Rn.depthTexture,u.px.value.set(1/l,1/h),u.uAA.value=c?0:1,je.bloom){Zn.bright.uniforms.t.value=Rn.texture,Zn.bright.uniforms.d.value.set(1/l,1/h),Nc(n,Zn.bright,Jt[0]);let d=Zn.blur.uniforms,p=(x,g,m,y)=>{d.t.value=x.texture,d.d.value.set(m/x.width,y/x.height),Nc(n,Zn.blur,g)};p(Jt[0],Jt[1],1,0),p(Jt[1],Jt[0],0,1),p(Jt[0],Jt[2],2,0),p(Jt[2],Jt[3],0,1),p(Jt[3],Jt[2],1.6,0),p(Jt[2],Jt[3],0,1.6),u.b1.value=Jt[0].texture,u.b2.value=Jt[3].texture}u.uBloom.value=je.bloom?1:0,kp.set(0,0,-1).applyQuaternion(t.quaternion);let f=kp.dot(i);if(u.uRay.value=0,je.rayons&&f>.15&&Fe.nuit.value<.6){Bo.copy(i).multiplyScalar(5e3).add(t.position).project(t);let d=Zn.rays.uniforms;d.dep.value=Rn.depthTexture,d.sun.value.set(Bo.x*.5+.5,Bo.y*.5+.5,Vp((f-.15)/.5)*Vp((1.7-Math.max(Math.abs(Bo.x),Math.abs(Bo.y)))/.9)),d.ar.value=l/h,Nc(n,Zn.rays,Fc),u.ray.value=Fc.texture,u.uRay.value=.42}Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),u.inv.value.copy(Lc).invert(),u.cp.value.copy(t.position),u.prev.value.copy(Dc?Bp:Lc),Bp.copy(Lc),Dc=!0,u.uFlou.value=je.flou?Math.min(1,Math.max(0,(s-5)/9))*.8:0,u.uGrade.value=je.etalonnage?1:0,u.uT.value=r%1,Nc(n,Zn.fin,null)}function Kp(n,e,t){let i=document.querySelector("#fxp"),s=0,r=0,o=0,a=(u,f={},...d)=>{let p=Object.assign(document.createElement(u),f);return p.append(...d),p};function c(){i.innerHTML="";let u=a("div",{className:"fxp-in"});u.append(a("div",{className:"ecop-h"},a("h2",{textContent:"Effets visuels"}),Object.assign(a("button",{textContent:"Fermer",className:"ecop-x"}),{onclick:h}))),u.append(a("p",{className:"fxp-fps",textContent:"Fluidit\xE9 : \u2026"}));let f=a("div",{className:"fxp-row"});for(let[g,m]of Gp){let y=a("button",{textContent:m,className:je.moment===g?"on":""});y.onclick=()=>{je.moment=g,Vh(),n("moment"),c()},f.append(y)}u.append(a("h3",{textContent:"Moment de la journ\xE9e"}),f);let d=a("button",{textContent:"Faire pleuvoir maintenant"});d.onclick=()=>{t(),h()},u.append(d),u.append(a("h3",{textContent:"Techniques"}));let p=a("div",{className:"fxp-list"});for(let[g,m,y]of Ho){let _=a("label",{className:"fxp-it"}),v=a("input",{type:"checkbox",checked:!!je[g]});v.onchange=()=>{je[g]=v.checked,je.perso=!0,Vh(),Xr(),n(g)},_.append(v,a("span",{},a("b",{textContent:m}),a("small",{textContent:y}))),p.append(_)}u.append(p);let x=a("div",{className:"fxp-row"});for(let[g,m]of[["Tout allumer",()=>{for(let[y]of Ho)je[y]=!0;je.perso=!0}],["Tout couper",()=>{for(let[y]of Ho)je[y]=!1;je.perso=!0}],["Conseill\xE9 pour cet appareil",()=>{Object.assign(je,zc(e())),je.perso=!1}]]){let y=a("button",{textContent:g});y.onclick=()=>{m(),Vh(),Xr(),n("*"),c()},x.append(y)}u.append(x),i.append(u)}function l(){c(),i.hidden=!1}function h(){i.hidden=!0}return{ouvrir:l,fermer:h,ouvert:()=>!i.hidden,image(u){if(o+=u,r++,o>=.5){s=r/o,r=0,o=0;let f=i.querySelector(".fxp-fps");f&&(f.textContent=`Fluidit\xE9 : ${Math.round(s)} images par seconde ${s>=50?"(tr\xE8s fluide)":s>=30?"(fluide)":"(saccad\xE9 : coupe des effets)"}`)}}}}var Ho,Gp,Wp,je,Vh,Wr,Et,Fe,qr,un,Oo,ns,Op,fM,Ic,Gh,Ks,Rn,Fc,Jt,ko,$p,Zn,Wh,Bp,Lc,Dc,Zp,dM,Hp,Bo,kp,Vp,Vo=Un(()=>{Si();Ho=[["bruit","Usure","Rouille sur les t\xF4les, traces de pluie et salet\xE9 au pied des murs."],["relief","Relief","Faux relief : pierre de lave, enduit, t\xF4le ondul\xE9e, sol."],["matiere","Mati\xE8res","Carrosserie et t\xF4le qui brillent, enduit mat, vitres qui refl\xE8tent le ciel."],["ao","Recoins sombres","Ombre douce dans les ruelles et au pied des maisons."],["ombres","Ombres douces","Ombres floues des cocotiers et des maisons."],["reflets","Reflets","La mer et les flaques refl\xE8tent vraiment la ville."],["sss","Feuilles en contre-jour","Le soleil traverse les palmes et les bananiers."],["particules","Vie dans l\u2019air","Poussi\xE8re des pistes, embruns, fum\xE9e des grillades, oiseaux."],["rayons","Rayons de soleil","Rayons \xE0 travers les palmiers et les ruelles."],["bloom","Halo des lumi\xE8res","Le soleil, les lampes et les fen\xEAtres \xE9clair\xE9es rayonnent."],["flou","Flou de vitesse","Effet de vitesse dans les descentes."],["etalonnage","Couleurs de film","Lumi\xE8res chaudes, ombres fra\xEEches, l\xE9ger contraste."],["pluie","Averses tropicales","De temps en temps : pluie, routes mouill\xE9es et flaques."]],Gp=[["cycle","Le temps passe"],["matin","Matin"],["jour","Apr\xE8s-midi"],["coucher","Coucher de soleil"],["nuit","Nuit"]],Wp="mv_fx";je={moment:"cycle",perso:!1};Vh=()=>{try{let n={};for(let[e]of Ho)n[e]=je[e];localStorage.setItem(Wp,JSON.stringify({v:2,fx:je.perso?n:null,moment:je.moment}))}catch{}},Wr=(n=0,e=0,t=0)=>({value:new D(n,e,t)}),Et=n=>({value:n}),Fe={bruit:Et(1),relief:Et(1),matiere:Et(1),ao:Et(1),sss:Et(1),mouille:Et(0),pluie:Et(0),nuit:Et(0),temps:Et(0),aoTex:Et(null),aoB:{value:new dt(0,0,1,1)},sunV:Wr(0,1,0),sunC:Wr(1,1,1),air:Et(7e-5),lampes:{value:Array.from({length:6},()=>new dt(0,-999,0,0))},phare:Wr(0,-999,0),phareD:Wr(0,0,1),ref:Et(null),refM:{value:new Je},refY:Et(0),refOn:Et(0)};qr=`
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
vec2 rondsP(vec2 p){vec2 c=floor(p),q=fract(p)-.5;float h=hash2(c),t=fract(uTps*(.8+h*.5)+h*7.);q-=(vec2(h,fract(h*13.7))-.5)*.5;float r=length(q)+1e-4;return q/r*sin((r-t*.42)*40.)*smoothstep(.1,0.,abs(r-t*.42))*(1.-t);}`;un=new dn,Oo=new di,ns=new dt,Op=new dt,fM=new D,Ic=new D,Gh=new _e,Ks=null;Rn=null,Fc=null,Jt=[],ko=null,$p=null,Zn={},Wh=new _e,Bp=new Je,Lc=new Je,Dc=!1,Zp=-1,dM="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Hp="float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}";Bo=new D,kp=new D,Vp=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n))});function Xh(n,e=n){let t=document.createElement("canvas");return t.width=n,t.height=e,[t,t.getContext("2d",{willReadFrequently:!0})]}function jp(){let e=new Uint8Array(ke*ke*4*17),t=Ft(7),i=(u,f=1)=>{u.fillStyle="#f1eee6",u.fillRect(0,0,ke,ke);for(let p=0;p<150;p++){let x=20+t()*95,g=t()*ke,m=t()*ke,y=t()<.5?"90,80,62":"255,255,255",_=u.createRadialGradient(g,m,0,g,m,x);_.addColorStop(0,`rgba(${y},${.03+t()*.09})`),_.addColorStop(1,`rgba(${y},0)`),u.fillStyle=_,u.fillRect(g-x,m-x,x*2,x*2)}for(let p=0;p<26;p++){let x=t()*ke,g=40+t()*190,m=u.createLinearGradient(0,0,0,g);m.addColorStop(0,`rgba(70,62,50,${.05+t()*.12})`),m.addColorStop(1,"rgba(70,62,50,0)"),u.fillStyle=m,u.fillRect(x,0,3+t()*12,g)}let d=u.createLinearGradient(0,ke-90,0,ke);d.addColorStop(0,"rgba(110,78,50,0)"),d.addColorStop(1,"rgba(110,78,50,.28)"),u.fillStyle=d,u.fillRect(0,ke-90,ke,90)},s=[],r=(u,f,d,p,x,g)=>{u.fillStyle=g,u.fillRect(f,d,p,x),s.push([f,d,p,x])},o=(u,f,d,p,x)=>{u.fillStyle="rgba(0,0,0,.35)",u.fillRect(f-6,d-6,p+12,8),u.fillStyle="rgba(255,255,255,.55)",u.fillRect(f-12,d+x,p+24,9),u.fillStyle="rgba(0,0,0,.22)",u.fillRect(f-12,d+x+9,p+24,7)},a=(u,f,d,p,x)=>{let g=u.createLinearGradient(f,d,f+p,d+x);g.addColorStop(0,"#26333c"),g.addColorStop(.5,"#3d5160"),g.addColorStop(1,"#1b242b"),u.fillStyle=g,u.fillRect(f,d,p,x),s.push([f,d,p,x])},c=(u,f,d,p,x)=>{u.beginPath(),u.moveTo(f,d+x),u.lineTo(f,d+p*.62),u.quadraticCurveTo(f+p*.06,d+p*.18,f+p/2,d),u.quadraticCurveTo(f+p*.94,d+p*.18,f+p,d+p*.62),u.lineTo(f+p,d+x),u.closePath()};[u=>i(u),u=>{i(u),o(u,170,150,172,190),a(u,170,150,172,190);for(let f of[88,342]){r(u,f,146,82,198,"#4d7f86");for(let d=156;d<336;d+=13)u.fillStyle="rgba(0,0,0,.28)",u.fillRect(f+9,d,64,5)}u.fillStyle="#e9e4d8",u.fillRect(252,150,8,190)},u=>{i(u),o(u,146,150,220,180),a(u,146,150,220,180),u.strokeStyle="#e8e6df",u.lineWidth=6;for(let f=158;f<366;f+=24)u.beginPath(),u.moveTo(f,150),u.lineTo(f,330),u.stroke();for(let f of[180,240,300])u.beginPath(),u.moveTo(146,f),u.lineTo(366,f),u.stroke();u.lineWidth=10,u.strokeRect(146,150,220,180)},u=>{i(u),r(u,164,170,184,342,"#6b4326"),u.strokeStyle="#4a2c17",u.lineWidth=7,u.strokeRect(164,170,184,346),u.strokeRect(256,170,0,342);for(let f of[182,270])for(let d of[196,340])u.fillStyle="#7d5231",u.fillRect(f,d,62,118),u.strokeStyle="#4a2c17",u.lineWidth=4,u.strokeRect(f,d,62,118);u.fillStyle="rgba(255,255,255,.4)",u.fillRect(140,150,232,14),u.fillStyle="rgba(0,0,0,.3)",u.fillRect(140,164,232,8)},u=>{i(u);for(let f of[96,274]){o(u,f,160,142,170),a(u,f,160,142,170);for(let d=164;d<328;d+=20)u.fillStyle="rgba(205,222,225,.62)",u.fillRect(f+6,d,130,12),u.fillStyle="rgba(255,255,255,.5)",u.fillRect(f+6,d,130,2);u.strokeStyle="#8a8f90",u.lineWidth=6,u.strokeRect(f,160,142,170)}},u=>{i(u),r(u,60,70,392,442,"#2e2b28"),a(u,190,150,132,300),u.fillStyle="#5a5148",u.fillRect(60,70,392,26),s.pop(),s.pop(),s.push([60,70,392,300],[66,370,380,142]),u.fillStyle="#ece7db",u.fillRect(40,366,432,14);for(let f=48;f<470;f+=26)u.fillRect(f,380,12,112);u.fillRect(40,490,432,22),s.pop(),s.push([60,380,392,110])},u=>{i(u),r(u,48,118,416,394,"#2a211b");for(let f=232;f<440;f+=74){let d=58;for(;d<440;){let p=14+t()*34,x=18+t()*34,g=Lt(t,["#a8483a","#c9a24a","#5b8762","#4d7896","#d8d2c4","#a8683c","#e4dccb","#8a6f52"]);if(t()<.16){d+=p;continue}u.fillStyle=g,t()<.4?(u.beginPath(),u.ellipse(d+p/2,f-x/2,p/2,x/2,0,0,7),u.fill()):u.fillRect(d,f-x,p,x),u.fillStyle="rgba(255,255,255,.25)",u.fillRect(d+3,f-x*.7,p*.5,4),d+=p+3}u.fillStyle="#6a5138",u.fillRect(52,f,408,8)}for(let f=56;f<440;f+=80){u.fillStyle="#8c6a44",u.fillRect(f,452,72,58);for(let d=0;d<9;d++)u.fillStyle=Lt(t,["#c98a35","#8ba04a","#b5503a","#d8c25a"]),u.beginPath(),u.arc(f+10+d*7,450+d%2*5,9,0,7),u.fill()}u.fillStyle="rgba(20,14,10,.4)",u.fillRect(48,118,416,70),u.fillStyle="#7b8287",u.fillRect(40,96,432,34);for(let f=100;f<130;f+=8)u.fillStyle="rgba(0,0,0,.25)",u.fillRect(40,f,432,3);s.push([40,96,432,34])},u=>{i(u);let f="#3c7a63";for(let d of[52,262]){r(u,d,120,198,392,f);for(let p=0;p<4;p++)u.strokeStyle="rgba(0,0,0,.35)",u.lineWidth=5,u.strokeRect(d+12,132+p*94,174,82);u.fillStyle="rgba(120,60,25,.28)",u.fillRect(d,430,198,82)}u.fillStyle="#d9d2c2",u.fillRect(228,300,14,34)},u=>{i(u),u.fillStyle="#fff",c(u,96,70,320,442),u.fill(),u.fillStyle="#d6d2c4",c(u,122,104,268,408),u.fill();let f=u.createLinearGradient(0,140,0,512);f.addColorStop(0,"#253037"),f.addColorStop(1,"#46545a"),u.fillStyle=f,c(u,146,140,220,372),u.fill(),s.push([160,230,192,282]),u.strokeStyle="#e9e6da",u.lineWidth=7;for(let d of[290,390])u.beginPath(),u.moveTo(146,d),u.lineTo(366,d),u.stroke();u.beginPath(),u.moveTo(256,142),u.lineTo(256,512),u.stroke()},u=>{i(u);for(let f=110;f<330;f+=44)for(let d=40;d<470;d+=44)u.fillStyle="#38352f",u.fillRect(d+4,f+4,34,34),u.fillStyle="#c9c4b6",u.save(),u.translate(d+21,f+21),u.rotate(.785),u.fillRect(-9,-9,18,18),u.restore();s.push([40,110,436,220]),u.fillStyle="rgba(60,110,160,.55)",u.fillRect(0,372,ke,140)},u=>{u.fillStyle="#b9b4a9",u.fillRect(0,0,ke,ke);for(let f=0;f<900;f++){u.fillStyle=`rgba(${t()<.6?"60,55,48":"240,235,225"},${t()*.09})`;let d=6+t()*70;u.beginPath(),u.ellipse(t()*ke,t()*ke,d,d*.6,t()*3,0,7),u.fill()}},u=>{for(let f=0;f<ke;f++){let d=205+Math.sin(f/ke*Math.PI*2*26)*38;u.fillStyle=`rgb(${d},${d},${d})`,u.fillRect(f,0,1,ke)}for(let f=0;f<110;f++)u.fillStyle=`rgba(${t()<.6?"120,62,30":"40,36,32"},${.04+t()*.14})`,u.fillRect(t()*ke,t()*ke,10+t()*60,30+t()*220);for(let f of[0,256])u.fillStyle="rgba(0,0,0,.3)",u.fillRect(0,f,ke,5)},u=>{u.fillStyle="#3c3936",u.fillRect(0,0,ke,ke);for(let f=0;f<150;f++){let d=62+t()*46;u.fillStyle=`rgb(${d+5},${d+2},${d})`;let p=22+t()*40;u.beginPath(),u.ellipse(t()*ke,t()*ke,p,p*.7,t()*3,0,7),u.fill(),u.strokeStyle="#8d877c",u.lineWidth=3,u.stroke()}s.push([0,0,ke,ke])},u=>{for(let f=0;f<ke;f++){let d=190+Math.sin(f/ke*Math.PI*2*20)*42;u.fillStyle=`rgb(${d},${d*.99},${d*.97})`,u.fillRect(f,0,1,ke)}for(let f=0;f<70;f++)u.fillStyle=`rgba(130,64,28,${.05+t()*.2})`,u.fillRect(t()*ke,t()*ke,8+t()*50,40+t()*260);u.fillStyle="rgba(0,0,0,.35)",u.fillRect(170,0,5,ke),u.fillRect(400,0,5,ke)},u=>{u.fillStyle="#8f8b83",u.fillRect(0,0,ke,ke);let f=ke/13;for(let d=0;d<13;d++)for(let p=-1;p<6;p++){let x=146+t()*30;u.fillStyle=`rgb(${x},${x-3},${x-10})`,u.fillRect(p*96+d%2*48+3,d*f+3,90,f-6)}s.push([0,0,ke,ke])},u=>{i(u),r(u,140,130,232,382,"#4b2c18"),u.fillStyle="#6a4024",u.fillRect(140,130,232,58);for(let f=0;f<14;f++)u.fillStyle="#8a5a34",u.beginPath(),u.arc(156+f*16.5,160,6,0,7),u.fill();for(let f of[158,264]){u.fillStyle="#5d361d",u.fillRect(f,200,92,300);for(let d=216;d<490;d+=44)for(let p of[22,70])u.fillStyle="#c79a4b",u.beginPath(),u.arc(f+p,d,7,0,7),u.fill()}u.fillStyle="#3a2110",u.fillRect(250,196,14,316)},u=>{u.fillStyle="#fff",u.fillRect(0,0,ke,ke)}].forEach((u,f)=>{let[,d]=Xh(ke);s.length=0,u(d);let p=d.getImageData(0,0,ke,ke).data,x=f*ke*ke*4;for(let g=0;g<ke;g++)e.set(p.subarray((ke-1-g)*ke*4,(ke-g)*ke*4),x+g*ke*4);for(let[g,m,y,_]of s)for(let v=Math.max(0,m);v<Math.min(ke,m+_);v++)for(let w=Math.max(0,g|0);w<Math.min(ke,g+y);w++)e[x+((ke-1-(v|0))*ke+w)*4+3]=0});let h=new Dr(e,ke,ke,17);return h.format=Gn,h.colorSpace=yt,h.minFilter=Fn,h.magFilter=kt,h.wrapS=h.wrapT=bs,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,h}function Oc(n,e,t){let i=new Float32Array(n*n),s=1,r=0;for(let o=0,a=4;o<e;o++,a*=2,s*=.55){r+=s;let c=Ft(t+o),l=Float32Array.from({length:a*a},c);for(let h=0;h<n;h++)for(let u=0;u<n;u++){let f=u/n*a,d=h/n*a,p=f|0,x=d|0;f-=p,d-=x,f=f*f*(3-2*f),d=d*d*(3-2*d);let g=l[x*a+p],m=l[x*a+(p+1)%a],y=l[(x+1)%a*a+p],_=l[(x+1)%a*a+(p+1)%a];i[h*n+u]+=s*(g+(m-g)*f+(y-g)*d+(g-m-y+_)*f*d)}}for(let o=0;o<i.length;o++)i[o]/=r;return i}function em(){let e=Oc(256,6,3),t=Oc(256,4,40),i=Oc(256,5,90),s=new Uint8Array(256*256*4),r=Ft(5);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let c=o*256+a;s[c*4]=Math.min(255,(e[c]*.75+r()*.25)*255),s[c*4+1]=t[c]*255,s[c*4+2]=128+(i[o*256+(a+1)%256]-i[c])*1500,s[c*4+3]=128+(i[(o+1)%256*256+a]-i[c])*1500}return Qp(s,256,256)}function tm(){let e=Oc(512,7,11),t=new Uint8Array(512*512*4);for(let i=0;i<512*512;i++)t[i*4]=t[i*4+1]=t[i*4+2]=255,t[i*4+3]=Math.max(0,Math.min(1,(e[i]-.5)*4.2))*255;return Qp(t,512,512)}function nm(){let[n,e]=Xh(1024,512),t=Ft(9);e.lineCap="round";for(let o=0;o<150;o++){let a=o/150,c=10+a*490,l=(1-a*a*.75)*125*Math.min(1,a*7+.25);for(let h of[-1,1]){let u=90+t()*70;e.strokeStyle=`rgb(${u*.78|0},${u|0},${u*.45|0})`,e.lineWidth=7-3*a,e.beginPath(),e.moveTo(c,256),e.quadraticCurveTo(c+34,256+h*l*.6,c+58+t()*10,256+h*l),e.stroke()}}e.strokeStyle="#b0a45c",e.lineWidth=9,e.beginPath(),e.moveTo(0,256),e.lineTo(505,256),e.stroke();for(let o=0;o<520;o++){let a=t()*7,c=Math.sqrt(t())*218,l=768+Math.cos(a)*c,h=256+Math.sin(a)*c,u=70+t()*95;e.fillStyle=`rgb(${u*.74|0},${u|0},${u*.44|0})`,e.beginPath(),e.ellipse(l,h,24+t()*12,9+t()*5,t()*7,0,7),e.fill()}let i=e.getImageData(0,0,1024,512),s=i.data;for(let o=0;o<s.length;o+=4)s[o+3]<8&&(s[o]=70,s[o+1]=110,s[o+2]=40);e.putImageData(i,0,0);let r=new yi(n);return r.colorSpace=yt,r.anisotropy=4,r}function im(n){let[e,t]=Xh(2048,2048),i=42,s=Ft(21),r=0,o=0,a={p:["#1d7a45","#fff"],b:["#143f7a","#fff"],r:["#b23a22","#fff3d6"],f:["#e0b400","#1b1b1b"],h:["#134a50","#f3e6c0"],m:["#8a4b12","#fff"],e:["#e9e3d2","#1f3a5c"],s:0,o:0},c=[["#e8e2d2","#a3271c"],["#f2c230","#1d1d1d"],["#1f5fa0","#fff"],["#a3271c","#fff"],["#22604a","#fff"],["#f0ede4","#1d4f7a"],["#d86a1f","#fff"],["#35302b","#f0d9a0"]];for(let h of n){t.font='700 25px "Segoe UI",Arial,sans-serif';let u=Math.min(620,Math.ceil(t.measureText(h.t).width)+28);if(r+u>2048&&(r=0,o+=i),o+i>2048){h.uv=null;continue}let[f,d]=a[h.k]||Lt(s,c);t.fillStyle=f,t.fillRect(r,o,u,i),t.strokeStyle=d,t.globalAlpha=.5,t.lineWidth=2,t.strokeRect(r+3,o+3,u-6,i-6),t.globalAlpha=1,t.fillStyle=d,t.textAlign="center",t.textBaseline="middle",t.fillText(h.t,r+u/2,o+i/2+1,u-18),h.uv=[r/2048,1-(o+i)/2048,(r+u)/2048,1-o/2048],h.a=u/i,r+=u}let l=new yi(e);return l.colorSpace=yt,l.anisotropy=8,l}var ke,Qp,Bc=Un(()=>{Si();ts();ke=512;Qp=(n,e,t)=>{let i=new Xn(n,e,t);return i.wrapS=i.wrapT=bs,i.minFilter=Fn,i.magFilter=kt,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}});function Wc(n){n.uniforms.uOv=rn.ov,n.uniforms.uDt=rn.dt,n.uniforms.uOvB=rn.ovB,n.uniforms.uDtC=rn.dtC,n.uniforms.uOrOn=rn.on}async function am(n){let e=new Xn(new Uint8Array(4),1,1);e.needsUpdate=!0,rn.ov.value=rn.dt.value=e;try{Jn=await(await fetch("./ortho/ortho.json")).json()}catch{return rn.on.value=0,null}Jn.have&&(Jh=new Set(Jn.have));let t=await new Mc().loadAsync("./ortho/vue.webp");t.colorSpace=yt,t.flipY=!1,t.needsUpdate=!0,t.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),t.wrapS=t.wrapT=Ji,rn.ov.value=t,rn.ovB.value.set(Jn.x0,Jn.z0,Jn.size,0);let i=1024,s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(t.image,0,0,i,i);let o=r.getImageData(0,0,i,i).data;Vc=new Float32Array(i*i);for(let a=0;a<i*i;a++){let c=o[a*4],l=o[a*4+1],h=o[a*4+2],u=o[a*4+3];Vc[a]=u<128?-1:(2*l-c-h)/Math.max(30,c+l+h)}return Yr=i,bn=new Xn(new Uint8Array(ri*si*ri*si*4),ri*si,ri*si),bn.colorSpace=yt,bn.flipY=!1,bn.wrapS=bn.wrapT=bs,bn.anisotropy=rn.ov.value.anisotropy,bn.minFilter=Fn,bn.magFilter=kt,bn.generateMipmaps=!0,bn.needsUpdate=!0,n.initTexture(bn),bn.image.data=null,rn.dt.value=bn,om=n,kc=new Xn(new Uint8Array(si*si*4),si,si),kc.colorSpace=yt,kc.needsUpdate=!0,Jn}function cm(n,e){if(!Vc)return-1;let t=Math.floor((n-Jn.x0)/Jn.size*Yr),i=Math.floor((e-Jn.z0)/Jn.size*Yr);return t<0||i<0||t>=Yr||i>=Yr?-1:Vc[i*Yr+t]}function um(n,e,t){if(!bn||(rn.dtC.value.z=t?1:0,!t))return;for(;Zh.length;){let{k:c,sk:l,bm:h}=Zh.shift(),u=qh.get(l);if(!u||u.k!==c){h.close();continue}let f=new pn(h);f.colorSpace=yt,f.flipY=!1,f.generateMipmaps=!1,f.minFilter=kt,rm(f,l),f.dispose(),h.close(),u.ok=!0;break}let i=Math.floor(n/Hc),s=Math.floor(e/Hc),r=n/Hc-i<.5?-2:-1,o=e/Hc-s<.5?-2:-1;Yh.clear();for(let c=0;c<ri;c++)for(let l=0;l<ri;l++)Yh.add(i+r+l+","+(s+o+c));rn.dtC.value.x=n,rn.dtC.value.y=e,rn.dtC.value.w=370;let a=0;for(let c of Yh){let l=gM(c),h=qh.get(l);if(h&&h.k===c)continue;if($h>3||a>1)break;h&&h.ok&&!h.v&&(rm(kc,l),a++);let u={k:c,ok:!1,v:!1};if(qh.set(l,u),sm.has(c)||Jh&&!Jh.has(c)){u.ok=u.v=!0;continue}let[f,d]=c.split(",");$h++,fetch(`./ortho/d/${f}_${d}.webp`).then(p=>{if(!p.ok)throw 0;return p.blob()}).then(p=>createImageBitmap(p,{premultiplyAlpha:"none",colorSpaceConversion:"none",resizeWidth:si,resizeHeight:si})).then(p=>Zh.push({k:c,sk:l,bm:p})).catch(()=>{sm.add(c),u.ok=u.v=!0}).finally(()=>$h--)}}var rn,Jn,bn,kc,om,Jh,qh,Yh,$h,Hc,ri,si,Gc,sm,Vc,Yr,lm,mM,Zh,rm,gM,Xc=Un(()=>{Si();rn={ov:{value:null},dt:{value:null},ovB:{value:new dt(0,0,1,0)},dtC:{value:new dt(0,0,0,0)},on:{value:1}},Jn=null,bn=null,kc=null,om=null,Jh=null,qh=new Map,Yh=new Set,$h=0,Hc=256,ri=4,si=512,Gc=`
uniform sampler2D uOv,uDt;uniform vec4 uOvB,uDtC;uniform float uOrOn;
vec4 orthoAt(vec2 xz){vec4 o=texture2D(uOv,(xz-uOvB.xy)/uOvB.z);
  float wd=uDtC.z*(1.-smoothstep(uDtC.w*.55,uDtC.w,length(xz-uDtC.xy)));
  if(wd>0.){vec4 d=texture2D(uDt,xz/1024.);wd*=d.a;o.rgb=mix(o.rgb,d.rgb,wd);o.a=max(o.a,wd);}
  o.a*=uOrOn;return o;}`;sm=new Set,Vc=null,Yr=0;lm=()=>rn.ov.value&&rn.ov.value.image&&Jn?{img:rn.ov.value.image,...Jn}:null,mM=new _e,Zh=[],rm=(n,e)=>{let[t,i]=e.split(",").map(Number);bn.generateMipmaps=!0,om.copyTextureToTexture(n,bn,null,mM.set(t*si,i*si))};gM=n=>{let[e,t]=n.split(",").map(Number);return(e%ri+ri)%ri+","+(t%ri+ri)%ri}});function hm(n,e,t,i,s=.05){let r=new zn;r.moveTo(...n[0]);for(let c=1;c<n.length;c++)r.lineTo(...n[c]);let o=n[0][1];for(let c of[...t].sort((l,h)=>h-l))r.lineTo(c+i,o),r.absarc(c,o-.02,i,0,Math.PI,!1),r.lineTo(c-i,o);r.closePath();let a=new qn(r,{depth:e-s*2,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelOffset:-s,bevelSegments:2,curveSegments:7});return a.rotateY(-Math.PI/2),a.translate(e/2-s,0,0),a}function xM(n,e,t,i,s=1){let r=n.attributes.position;for(let o=0;o<r.count;o++){let a=Oe((r.getY(o)-e)/(t-e),0,1);r.setX(o,r.getX(o)*et(1,i,a))}return n.computeVertexNormals(),n}function vM(n,e,t,i,s=.2){n.piece(Cn(i,i,s,16),"#19191a",ne(e,i,t,0,0,Math.PI/2)),n.piece(Cn(i*.62,i*.62,s+.015,12),"#a9abad",ne(e,i,t,0,0,Math.PI/2),Gt.chrome),n.piece(Cn(i*.2,i*.2,s+.04,8),"#55585b",ne(e,i,t,0,0,Math.PI/2))}function is(n){let e=new Mt,t="#ffffff",i="#15191d",s="#26282b",r="#c4c8cb",o={berline:{w:1.66,r:.31,ax:[-1.27,1.27],bas:[[-2.05,.34],[-2.1,.62],[-2.04,.9],[-1.2,.95],[.72,.93],[1.7,.84],[2.03,.7],[2.08,.5],[2.02,.34]],cab:[[-1.55,.92],[-.95,1.4],[.28,1.42],[.98,.92]],kp:.8},citadine:{w:1.55,r:.29,ax:[-1.12,1.15],bas:[[-1.72,.33],[-1.78,.6],[-1.72,.94],[-.6,.96],[.7,.95],[1.45,.87],[1.72,.72],[1.76,.5],[1.7,.33]],cab:[[-1.7,.93],[-1.42,1.46],[.2,1.48],[.82,.93]],kp:.83},minibus:{w:1.72,r:.32,ax:[-1.35,1.45],bas:[[-2.2,.36],[-2.24,.7],[-2.2,1.12],[1.55,1.12],[1.98,1.05],[2.16,.8],[2.18,.55],[2.12,.36]],cab:[[-2.2,1.1],[-2.12,1.93],[.98,1.95],[1.3,1.86],[1.92,1.1]],kp:.87},pickup:{w:1.74,r:.37,ax:[-1.4,1.42],bas:[[-2.35,.46],[-2.38,1.06],[-.5,1.08],[-.48,1.05],[.95,1.06],[2.1,.98],[2.3,.82],[2.32,.6],[2.26,.46]],cab:[[-.52,1.04],[-.42,1.66],[.42,1.68],[1.08,1.04]],kp:.82}}[n];e.piece(hm(o.bas,o.w,o.ax,o.r+.07),t,null,Gt.peinture);let a=o.cab,c=a[0][1],l=Math.max(...a.map(T=>T[1])),h=o.w-.12;e.piece(xM(hm(a,h,[],0,.03),c,l,o.kp),i,null,Gt.verre);let u=a.slice(1,-1),f=u[0][0],d=u[u.length-1][0],p=new St(h*o.kp+.02,.05,d-f+.1,1,1,1);e.piece(p,t,ne(0,l+.012,(f+d)/2),Gt.peinture);let x=(T,I,M)=>{for(let b of[-1,1]){let A=b*(h/2+.004),L=b*(h*o.kp/2+.006),N=Math.hypot(I[0]-T[0],I[1]-T[1],L-A),z=Vt(.035,N,M),B=new Je().lookAt(new D,new D(0,0,1),new D(0,1,0)),F=new D(L-A,I[1]-T[1],I[0]-T[0]).normalize(),J=new $t().setFromUnitVectors(new D(0,1,0),F);B.compose(new D((A+L)/2,(T[1]+I[1])/2,(T[0]+I[0])/2),J,new D(1,1,1)),e.piece(z,t,B,Gt.peinture)}},g=a[1],m=a[a.length-1],y=a[a.length-2];x(a[0],g,.09),x(m,y,.07);let _=(f+d)/2-.05;if(x([_,c],[_,l],.08),n==="minibus"&&(x([_-1,c],[_-1,l],.07),x([_+.95,c],[_+.95,l],.07)),n==="pickup"){e.piece(Vt(o.w-.26,.02,1.68),s,ne(0,1.085,-1.42));for(let T of[-1,1])e.piece(Vt(.05,.05,1.75),r,ne(T*(o.w/2-.1),1.14,-1.42),Gt.chrome)}if(n==="minibus"){e.piece(Vt(1.2,.05,2.2),"#7d8083",ne(0,l+.09,-.7));for(let T of[-1.7,-.7,.3])e.piece(Vt(1.3,.04,.05),r,ne(0,l+.13,T),Gt.chrome)}let v=Math.max(...o.bas.map(T=>T[0])),w=Math.min(...o.bas.map(T=>T[0])),S=o.bas[0][1]+.33;for(let T of[-1,1]){e.piece(Cn(.095,.095,.05,12),"#fff4d6",ne(T*(o.w/2-.24),S+.03,v-.02,Math.PI/2),Gt.phare),e.piece(Cn(.115,.115,.03,12),r,ne(T*(o.w/2-.24),S+.03,v-.03,Math.PI/2),Gt.chrome),e.piece(Vt(.12,.22,.04),"#c1170f",ne(T*(o.w/2-.13),S+.12,w+.02),Gt.feu),e.piece(Vt(.16,.1,.07),s,ne(T*(o.w/2+.06),c+.1,m[0]-.14)),e.piece(Vt(.02,.03,.16),r,ne(T*(o.w/2+.004),c-.13,-.12),Gt.chrome),e.piece(Vt(.012,.42,.012),"#3a3d40",ne(T*(o.w/2+.001),c-.26,.42));for(let I of o.ax)vM(e,T*(o.w/2-.12),I,o.r)}return e.piece(Vt(o.w-.5,.13,.04),s,ne(0,S+.02,v-.005)),e.piece(Vt(o.w+.03,.13,.14),n==="berline"?r:s,ne(0,o.bas[0][1]+.06,v-.01),n==="berline"?Gt.chrome:.99),e.piece(Vt(o.w+.03,.13,.14),n==="berline"?r:s,ne(0,o.bas[0][1]+.06,w+.01),n==="berline"?Gt.chrome:.99),e.piece(Vt(.46,.1,.02),"#f4f4ee",ne(0,o.bas[0][1]+.09,v+.065)),e.piece(Vt(.46,.1,.02),"#f0c93a",ne(0,o.bas[0][1]+.09,w-.065)),e.piece(Vt(o.w-.3,.12,v-w-.6),"#0d0d0e",ne(0,o.bas[0][1]-.04,0)),e.geo()}function qc(n,e,t=.66,i=0){let s=new Xs(n.map(c=>new _e(c[0],c[1])),e),r=s.attributes.position,o=n[0][1],a=n[n.length-1][1];for(let c=0;c<r.count;c++){let l=r.getX(c),h=r.getY(c),u=r.getZ(c),f=Math.atan2(l,u),d=1+i*Math.sin(f*7)*Oe(1-(h-o)/(a-o)*1.5,0,1);r.setXYZ(c,l*d,h,u*d*t)}return s.computeVertexNormals(),s}function dm(){let n=new Mt;for(let e of[-1,1]){let t=e>0?2:1,i=t+4;n.piece(new ni(.078,.32,3,9),"#2b3a55",ne(e*.088,.68,0),.99,t),n.piece(new ni(.058,.32,3,8),"#2b3a55",ne(e*.088,.27,0),.99,i),n.piece(Vt(.085,.065,.25),"#d9d6cf",ne(e*.088,.035,.045),.99,i),fm(n,e,"#ffffff",!1,.225)}return n.piece(qc([[.001,.82],[.15,.84],[.158,.98],[.165,1.12],[.195,1.3],[.185,1.41],[.09,1.475],[.05,1.49]],12,.6),"#ffffff",null),Kh(n,1.62),n.piece(Go(.108,12,8,0,7,0,1.45),"#15100d",ne(0,1.635,-.012,-.18,0,0,[.9,1.12,1.02])),n.geo()}function pm(){let n=new Mt;for(let e of[-1,1]){let t=e>0?2:1;n.piece(new ni(.045,.3,2,6),$r,ne(e*.09,.24,0),.99,t+4),n.piece(Vt(.09,.045,.25),"#4a3220",ne(e*.09,.03,.045),.99,t+4),fm(n,e,"#ffffff",!0,.235,1.42,1.25)}return n.piece(qc([[.255,.15],[.25,.17],[.225,.5],[.2,.85],[.195,1.1],[.21,1.3],[.195,1.42],[.1,1.49],[.055,1.51]],16,.66,.06),"#ffffff",null,.99,7),Kh(n,1.64),n.piece(Cn(.098,.104,.1,14),"#f3ead2",ne(0,1.735,-.004),Gt.tissu),n.piece(Cn(.098,.098,.006,14),"#efe4c8",ne(0,1.787,-.004)),n.geo()}function mm(n){for(let e of[-1,1]){let t=e>0?2:1;n.piece(Vt(.08,.045,.23),"#5a3a26",ne(e*.08,.03,.05),.99,t+4),n.piece(Go(.042,8,6),$r,ne(e*.27,.88,.1,0,0,0,[.7,1.15,.9]),.99,e>0?4:3),n.piece(new ni(.05,.2,3,7),"#ffffff",ne(e*.262,1.03,.06,-.25),Gt.tissu,e>0?4:3)}n.piece(qc([[.29,.07],[.285,.09],[.25,.45],[.215,.8],[.2,1],[.215,1.2]],16,.72,.07),"#ffffff",null,Gt.tissu,7),n.piece(qc([[.3,.92],[.295,.94],[.27,1.12],[.24,1.3],[.17,1.44],[.105,1.5]],16,.74,.05),"#ffffff",null,Gt.tissu),Kh(n,1.58),n.piece(Go(.135,16,12),"#ffffff",ne(0,1.585,-.035,0,0,0,[.95,1.13,1]),Gt.tissu),n.piece(Cn(.09,.16,.14,12),"#ffffff",ne(0,1.45,-.015),Gt.tissu)}function gm(){let n=new Mt;return mm(n),n.geo()}function xm(){let n=new Mt;mm(n),n.piece(Cn(.27,.19,.13,16),"#c9542c",ne(0,1.815,-.02)),n.piece(Cn(.05,.09,.05,10),"#e8dcc0",ne(0,1.745,-.02));let e=["#e3a22c","#f0cf3a","#7aa336","#d8602a"];for(let t=0;t<9;t++)n.piece(new sn(.075,1),e[t%4],ne(Math.cos(t*2.4)*(t?.13:0),1.89,Math.sin(t*2.4)*(t?.13:0)-.02));return n.geo()}function vm(){let n=new Mt,e=new St(3.6,1.9,12,1,2,10).toNonIndexed(),t=e.attributes.position;for(let o=0;o<t.count;o++){let a=t.getZ(o)/6,c=t.getY(o),l=(a>0?1-a*a*.96:1-a*a*.3)*(c<-.5?.45:c<.2?.86:1);t.setX(o,t.getX(o)*l),c>.5&&t.setY(o,c+Math.max(0,a)**2*1.25+Math.max(0,-a)**2*.7)}e.computeVertexNormals(),n.piece(e,"#6e4a2c",ne(0,.45,0)),n.piece(Vt(2.7,.06,8.6),"#8b6a45",ne(0,1.18,-.4)),n.piece(Cn(.09,.13,8.5,8),"#7b5a38",ne(0,5.2,.7,.06)),n.piece(Cn(.05,.07,10.5,7),"#7b5a38",ne(0,6.7,.9,.85));let i=new ut,s=[0,10.1,-3,0,3.6,4.6,0,1.9,-3.9],r=[];for(let o=0;o<2;o++)for(let a of o?[0,2,1]:[0,1,2])r.push(s[a*3]+(o?-.02:.02),s[a*3+1],s[a*3+2]);return i.setAttribute("position",new He(r,3)),i.computeVertexNormals(),n.piece(i,"#efe6cf",null),n.piece(Vt(1.6,1,1.8),"#7f5a37",ne(0,1.6,-4)),n.geo()}function _m(){let n=new Mt;return n.piece(Cn(.05,.09,6.6,8),"#8d9296",ne(0,3.3,0),Gt.chrome),n.piece(Cn(.035,.04,1.5,6),"#8d9296",ne(0,6.6,.66,Math.PI/2-.12),Gt.chrome),n.piece(Vt(.24,.09,.62),"#62676b",ne(0,6.72,1.5)),n.piece(Vt(.18,.03,.5),"#ffe2ae",ne(0,6.665,1.5),Gt.ampoule),n.geo()}var Gt,Mt,ne,Vt,Cn,Go,$r,fm,Kh,jh=Un(()=>{Si();ts();Gt={phare:-9,feu:-8,ampoule:-7,tissu:-6,verre:-5,peinture:-4,chrome:-3},Mt=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}add(e,t,i,s){e=e.index?e.toNonIndexed():e,i&&e.applyMatrix4(i);let r=new Ze(t),o=e.attributes.position,a=e.attributes.normal,c=e.attributes.uv;for(let l=0;l<o.count;l++){this.p.push(o.getX(l),o.getY(l),o.getZ(l)),this.n.push(a.getX(l),a.getY(l),a.getZ(l));let h=s?et(s,1,Oe(a.getY(l)*.5+.5,0,1)):1;this.c.push(r.r*h,r.g*h,r.b*h),this.u.push(c?c.getX(l):.99,c?c.getY(l):.01)}return this}piece(e,t,i,s=.99,r=-1){let o=this.u.length;this.add(e,t,i);for(let a=o;a<this.u.length;a+=2)this.u[a]=s,this.u[a+1]=r<0?.01:10+r;return this}geo(){let e=new ut;return e.setAttribute("position",new He(this.p,3)),e.setAttribute("normal",new He(this.n,3)),e.setAttribute("color",new He(this.c,3)),e.setAttribute("uv",new He(this.u,2)),e}},ne=(n,e,t,i=0,s=0,r=0,o=1)=>new Je().compose(new D(n,e,t),new $t().setFromEuler(new Xt(i,s,r,"YXZ")),Array.isArray(o)?new D(...o):new D(o,o,o)),Vt=(n,e,t)=>new St(n,e,t),Cn=(n,e,t,i=6)=>new Zt(n,e,t,i,1),Go=(n,e=10,t=8,...i)=>new On(n,e,t,...i);$r="#7a5038";fm=(n,e,t,i,s=.24,r=1.4,o=1)=>{let a=e>0?4:3;n.piece(new ni(.047*o,.23,3,8),t,ne(e*s,r-.15,0,0,0,e*.12),.99,a),n.piece(new ni(i?.05*o:.034,.22,3,8),i?t:$r,ne(e*(s+.035),r-.4,.045,-.32),.99,a),n.piece(Go(.042,8,6),$r,ne(e*(s+.035),r-.56,.1,0,0,0,[.7,1.15,.9]),.99,a)},Kh=(n,e=1.6)=>{n.piece(Cn(.052,.058,.12,8),$r,ne(0,e-.13,0)),n.piece(Go(.102,14,11),$r,ne(0,e,.008,0,0,0,[.86,1.14,.98]))}});function uf(n,e){for(let t of bm.near(n,e,1))if(zo(t,n,e))return!0;return!1}function Sm(){let n=(e,t,i,s,r)=>{for(let o=0;o<Z.nz;o++)for(let a=0;a<Z.nx;a++){let c=Z.x0+a*Z.cell,l=Z.z0+o*Z.cell,h=Math.hypot(c-e,l-t);if(h>s)continue;let u=o*Z.nx+a;if(Z.H[u]<1.2)continue;let f=Oe((h-i)/(s-i),0,1);f=f*f*(3-2*f),Z.H[u]=et(r(c,l),Z.H[u],f)}};n(16,24,44,96,(e,t)=>3.3+Oe((t+12)*.045,0,4)+Oe((e-20)*.02,0,1)),n(400,58,34,80,()=>34.4)}function Fi(n,e,t,{t:i=.4,type:s="plein",o:r=.72,haut:o=.5,bas:a=0,fl:c=1}={}){let l=new zn([Rs(-n/2,0),Rs(n/2,0),Rs(n/2,e),Rs(-n/2,e)]),h=n/t,u=h*r/2;for(let d=0;d<t;d++){let p=-n/2+h*(d+.5),x=new Ws,g=s==="plein"?u*c:u*1.35*c,m=Math.max(a+.3,e-o-g);x.moveTo(p-u,a+.01),x.lineTo(p+u,a+.01),x.lineTo(p+u,m),s==="plein"?x.absellipse(p,m,u,g,0,Math.PI,!1,0):(x.quadraticCurveTo(p+u*.96,m+g*.62,p,m+g),x.quadraticCurveTo(p-u*.96,m+g*.62,p-u,m)),x.lineTo(p-u,a+.01),l.holes.push(x)}let f=new qn(l,{depth:i,bevelEnabled:!1,curveSegments:s==="plein"?9:4});return f.translate(0,0,-i),f}function Jc(n,e){return new qn(new zn(n.map(i=>Rs(...i))),{depth:e,bevelEnabled:!1})}function js(n,e,t,i,s=.85,r=.34){let o=(c,l)=>se(e.x,0,e.z,e.r).multiply(se(c,l,-.18));n.a(pt(e.l,.1,.2),i,o(0,t+s),0).a(pt(e.l,.1,.2),i,o(0,t+.06),0);let a=Math.max(1,Math.round(e.l/r));for(let c=0;c<a;c++)n.b(mt(.055,.085,s-.12,5,!0),i,o(-e.l/2+(c+.5)*e.l/a,t+s/2),0)}function rs(n,e,t,i,s,r,o=1){let a=Math.max(2,Math.round(e.l/r));for(let c=0;c<a;c++){let l=se(e.x,0,e.z,e.r).multiply(se(-e.l/2+(c+.5)*e.l/a,t,-.16));s==="rond"?n.b(new Mi(.2*o,.065*o,4,9),i,l.multiply(se(0,.24*o,0)),0):s==="pointe"?n.b(Jc([[-.32*o,0],[.32*o,0],[.32*o,.3*o],[0,.72*o],[-.32*o,.3*o]],.2),i,l,0):n.b(pt(r*.5,.5*o,.24),i,l.multiply(se(0,.25*o,0)),0)}}function wm(n,e,t,i,s,r,o=6,a=.17,c=.32){let l=Math.max(1,Math.round(s/a));for(let h=0;h<l;h++)n.box(e+0,s*(l-h)/l+1.2,c+.02,t,-1.2-0,i+c*(h+.5),r,o);return l*c}function os(n,e,t,i,s,r,o,{ry:a=0,fg:c="#1b1b1b",bg:l=null,ar:h=!1}={}){Em.push({t:[].concat(e),w:t,h:i,fg:c,bg:l,m:n.B.clone().multiply(se(s,r,o,a))})}function jc(n,e,t,i,s,r=.3,o=0){n.a(pt(e.l+.02,i,r),s,se(e.x,0,e.z,e.r).multiply(se(0,t+i/2,-r/2)),o)}function bM(){let n=new gn(Qh,Math.PI-.12),e=3.95,t=n.cotes();n.y=Math.max(Be(1,-9),Be(-12,-5))+.35,n.B=se(n.x,n.y,n.z,n.f),n.dalle(-3.5,4.45,Ve,0,1.004),n.dalle(e+.55,.35,Ve,0,1.012),n.dalle(e*2+.75,.3,Ve,0,1.016),n.dalle(e*2+1.05,.05,"#d9d5c8",6,.985),n.dalle(.9,e*2,"#efe6cf",7,.76);for(let h of t){let u=se(h.x,0,h.z,h.r),f=h.i<7;for(let d=0;d<2;d++){let p=.95+d*e,x=e-.12;if(f){let g=Math.max(2,Math.round(h.l/2.3));n.a(Fi(h.l+.12,x,g,{t:.42,o:.74,haut:.62}),Ve,u.clone().multiply(se(0,p,0)),0),js(n,h,p,Ve,.82)}else{jc(n,h,p,x,"#ebe6d9");for(let g=-h.l/2+2;g<h.l/2-1;g+=3.1)n.b(ss(1,1.9),"#2c3a3a",u.clone().multiply(se(g,p+.9,0)),2)}}n.a(pt(h.l+.1,.42,.3),Ve,u.clone().multiply(se(0,e*2+1.25,-.15)),0),rs(n,h,e*2+1.45,Ve,"rond",.46)}for(let h of t)if(h.i<7)for(let u=0;u<2;u++){let f=Math.max(1,Math.round(h.l/3.4));for(let d=0;d<f;d++)n.b(ss(1.15,2.6),u?"#5b4028":"#3f5a4c",se(h.x*.765,0,h.z*.765,h.r).multiply(se((-h.l/2+(d+.5)*h.l/f)*.75,.95+u*e,.02)),8)}let[i,s]=n.uv(-6.2-n.x,-3.4-n.z),r=e*2+1.05,o=3.5;n.box(o,8.2,o,i,r,s,Ve,0);for(let h of[2.3,5.6,7.9])n.box(o+.35,.2,o+.35,i,r+h,s,Ve,0);for(let h=0;h<4;h++){let u=se(i,0,s,h*Rt);for(let[f,d]of[[.35,1.75],[2.9,2.4],[6,1.6]])for(let p of[-.72,.72])n.a(ss(.72,d,.05),"#39433f",u.clone().multiply(se(p,r+f,o/2-.02)),7),n.b(new Mi(.4,.06,4,8,Math.PI),Ve,u.clone().multiply(se(p,r+f+d-.36,o/2+.03)),0)}n.box(o+.5,.75,o+.5,i,r+8.1,s,Wo,8);for(let h=0;h<4;h++)rs(n,{x:i+Math.sin(h*Rt)*(o/2+.25),z:s+Math.cos(h*Rt)*(o/2+.25),l:o+.5,r:h*Rt},r+8.8,Wo,"pointe",.62,.8);for(let h of[-1,1])for(let u of[-1,1])n.a(new qs(.24,1.5,6),Wo,se(i+h*(o/2),r+9.6,s+u*(o/2)),8);n.a(mt(1.25,1.35,.7,10),Ve,se(i,r+9,s),0);let a=[];for(let h=0;h<=9;h++){let u=h/9;a.push(Rs(1.3*Math.cos(u*Rt)*(1+.12*Math.sin(u*Math.PI)),u*2.5+(u>.85?(u-.85)*2:0)))}n.a(new Xs(a,14),Wo,se(i,r+9.3,s),8),n.a(mt(.05,.05,1.1,5),"#d8b64a",se(i,r+12.5,s),8);let c=t[6],l=se(c.x,0,c.z,c.r);for(let h=0;h<5;h++)n.a(pt(3.6,.9-h*.18+2,.34),"#dcd6c8",l.clone().multiply(se(-1,(.9-h*.18)/2-1,.17+h*.32)),6);Sn.push(Qh);for(let[h,u]of[[-15,-12],[2,-14],[17,-6]])Cs.push([h,n.y+4.2,u]);return Object.assign(n,{k:20})}function SM(){let n=new gn(tf,Math.PI),e=n.cotes(),t=5.3;n.dalle(-3,3.15,"#e4dfd2",6,1.012),n.dalle(t,.35,Ve,0,1.004),n.dalle(t+.34,.04,"#bdb8ac",6,.98),n.dalle(.15,t-.2,"#f3efe2",7,.86);for(let o of e){let a=se(o.x,0,o.z,o.r),c=Math.max(1,Math.round(o.l/3.7));o.i===9?(n.a(Fi(o.l,t,3,{t:.5,type:"ogive",o:.86,haut:.35,fl:.8}),Ve,a.clone().multiply(se(0,.1,0)),0),n.a(Fi(o.l,t-.05,3,{t:.5,type:"ogive",o:.8,haut:.55,fl:.8}),Zr,a.clone().multiply(se(0,.1,-.5)),0)):(n.a(Fi(o.l,t,c,{t:.4,type:"ogive",o:.78,haut:.4}),Ve,a.clone().multiply(se(0,.1,0)),0),n.a(Fi(o.l,t-.05,c,{t:.4,type:"ogive",o:.71,haut:.62}),Zr,a.clone().multiply(se(0,.1,-.4)),0),js(n,o,.15,Ve,.8,.4)),n.a(pt(o.l,.5,.3),Ve,a.clone().multiply(se(0,t+.6,-.15)),0),rs(n,o,t+.85,Ve,"carre",1.7);for(let h=0;h<c;h++)n.b(Kc(1.5,3.1),"#43615c",se(o.x*.865,0,o.z*.865,o.r).multiply(se((-o.l/2+(h+.5)*o.l/c)*.86,.15,.02)),2)}let i=e[9];for(let o=0;o<4;o++)n.a(pt(9,2+(.6-o*.15),.36),"#dcd6c8",se(i.x,0,i.z,i.r).multiply(se(0,.15-o*.15-(2+(.6-o*.15))/2,.2+o*.34)),6);let[s,r]=n.uv(-82.3-n.x,253-n.z);n.a(mt(4.5,4.6,1.1,20),Ve,se(s,t+.9,r),0),n.dome(4.35,s,t+1.4,r,"#dcc47a",.86,8);for(let o=0;o<12;o++)n.b(new Mi(4.38,.07,4,10,Rt).scale(1,.86,1),"#f4ecd0",se(s,t+1.4,r,o*Math.PI/6),0);n.a(mt(.07,.07,1.6,5),"#d8b64a",se(s,t+5.9,r),8);for(let[o,a]of[[-101.6,288.5],[-65.6,289]]){let[c,l]=n.uv(o-n.x,a-n.z);n.box(2.8,t+1.6,2.8,c,0,l,Ve,0),n.a(mt(.95,1.15,6.4,10),Ve,se(c,t+4.6,l),0),n.a(mt(1.75,1,.7,10),Ve,se(c,t+7.9,l),0),n.a(mt(1.72,1.72,.7,10,!0),Ve,se(c,t+8.5,l),0),n.a(mt(.75,.75,2.1,10),Ve,se(c,t+9.2,l),0);for(let h=0;h<5;h++)n.b(Kc(.5,1.4),"#4a6a64",se(c,t+8.5,l,h*Math.PI*.4).multiply(se(0,0,.72)),7);n.a(mt(1.05,.8,.35,10),Ve,se(c,t+10.4,l),0),n.a(new On(.95,12,9).scale(1,1.55,1),"#f3ead0",se(c,t+11.8,l),0),n.a(mt(.05,.05,1.1,5),"#d8b64a",se(c,t+13.6,l),8)}Sn.push(tf);for(let[o,a]of[[-78,226],[-110,268],[-50,268]])Cs.push([o,n.y+4.5,a]);return Object.assign(n,{k:21})}function EM(){let n=new gn(ef,Math.PI-.1),e=n.cotes(),t=4.4;n.dalle(-2.5,3.05,"#e6e0d2",0,1.004),n.dalle(t+.5,.3,Ve,0,1.03),n.dalle(.55,t-.05,"#f1ecdd",7,.72);for(let i of e){let s=se(i.x,0,i.z,i.r);if(i.i===3){n.a(Fi(i.l+.2,t,4,{t:.4,type:"ogive",o:.8,haut:.45}),Ve,s.clone().multiply(se(0,.55,.1)),0),js(n,i,.55,"#efe6c9",.85);for(let o=0;o<=4;o++)n.b(mt(.2,.24,.3,8),"#d9b765",s.clone().multiply(se(-i.l/2+o*i.l/4,2.75,.1)),8);n.b(Kc(1.5,2.4),"#7a4a34",s.clone().multiply(se(i.l/8,2.9,-.2)),8)}else{jc(n,i,.55,t,"#ece6d6");for(let o=-i.l/2+1.6;o<i.l/2-1;o+=2.6)n.b(Kc(.9,2),"#33423f",s.clone().multiply(se(o,1.4,0)),2)}rs(n,i,t+.78,Ve,"pointe",.55,.55)}return n.a(mt(1.1,1.2,1.6,8),Ve,se(1.5,t+1.5,1.5),0),n.dome(1.25,1.5,t+2.3,1.5,Ve,1.1),Sn.push(ef),n}function wM(){let n=new gn(nf,-Rt-.18),e=n.cotes(),t=6.4,i=n.lo-n.y;n.dalle(i-1.5,-i+1.55,"#cfc8b8",0,1),n.dalle(t,.3,Ve,0,1.006),n.dalle(.05,t-.05,"#e9e3d3",7,.7);for(let a of e){let c=se(a.x,0,a.z,a.r);if(a.i===1)n.a(Fi(a.l,3.3,6,{t:.4,type:"ogive",o:.76,haut:.4}),Ve,c.clone().multiply(se(0,t-3.3,0)),0),jc(n,a,0,t-3.3,"#e7e2d4"),js(n,a,t-3.3,Zr,.8,.4);else{jc(n,a,0,t,"#e2dccd");for(let h=-a.l/2+1.8;h<a.l/2-1.2;h+=3.4)n.b(pt(.85,1.7,.08),"#2e3734",c.clone().multiply(se(h,3.4,.01)),2)}n.a(pt(a.l,.55,.32),Zr,c.clone().multiply(se(0,t+.5,-.16)),0),rs(n,a,t+.75,Zr,"pointe",.85,.95)}let[s,r]=n.uv(44.6-n.x,-161-n.z),o=3.1;n.box(o,16.5+1,o,s,-1,r,"#e4dfd1",0);for(let a of[4.2,8.1,12,15.6])n.box(o+.28,.2,o+.28,s,a,r,"#d3cdbd",0);for(let a=0;a<4;a++){let c=se(s,0,r,a*Rt);for(let h of[5.4,9.3,13.1])n.a(ss(.75,1.6,.05),"#2b322f",c.clone().multiply(se(0,h,o/2-.02)),7);let l={x:s+Math.sin(a*Rt)*(o/2+.2),z:r+Math.cos(a*Rt)*(o/2+.2),l:o+.4,r:a*Rt};n.a(pt(l.l,.7,.25),Ve,se(l.x,0,l.z,l.r).multiply(se(0,16.7,-.12)),0),rs(n,l,17,Zr,"pointe",.6,.8)}for(let a=0;a<8;a++)n.b(mt(.09,.09,1.7,5),Ve,se(s+Math.sin(a*Math.PI/4)*.85,17.3,r+Math.cos(a*Math.PI/4)*.85),0);return n.a(mt(1.15,1.15,.2,10),Ve,se(s,18.2,r),0),n.dome(1.05,s,18.3,r,"#d9ddd6",.8),n.a(mt(.05,.05,.9,5),"#d8b64a",se(s,19.5,r),8),Sn.push(nf),Cs.push([38,n.y+5,-152]),n}function TM(){let n=new gn(sf,Rt-.24),e=n.w,t=n.d,i=t/2,s=n.lo-n.y-1.2;n.box(e,-s,t,0,s,0,"#d9d4c7",0);let r=e*.06,o=e*.56,a=8.6;n.box(o,a,t-2.2,r,0,-1.1,"#f0ece1",0),n.a(Fi(o,3,14,{t:.45,o:.68,haut:.5,bas:.55}),Ve,se(r,a-3,i-.05),0),n.box(o,3,.2,r,a-3,i-1.6,"#cfd6cc",7),n.a(pt(o,a-3,.45),Ve,se(r,(a-3)/2,i-.28),0),n.box(o+.3,.35,1.8,r,a,i-.9,Ve,0),n.box(o+.3,.18,.3,r,a-3.1,i+.02,Ve,0);for(let d of[-3.6,0,3.6])n.a(ss(2.3,3.9,.08),Wo,se(r+d,.05,i-.05),8);for(let d of[-7,7])n.b(ss(1.3,2.6,.08),"#2b4a40",se(r+d,1,i-.05),2);os(n,"BANQUE",4.2,.62,r,a-3.65,i+.04,{fg:"#25302c"}),rs(n,{x:r,z:i,l:o,r:0},a+.3,Ve,"rond",.62);let c=r-o/2-e*.1,l=e*.2;n.box(l,9.4,t-1.2,c,0,-.7,"#f0ece1",0);for(let d of[.1,4.7])n.a(Fi(l,4.3,3,{t:.5,o:.72,haut:.6,bas:.1}),Ve,se(c,d,i+.6),0),n.box(l,4.2,.15,c,d,i-.6,"#c7d0c6",7),js(n,{x:c,z:i+.6,l,r:0},d+.1,Ve,.75,.3);n.box(l+.5,.4,t,c,9.3,0,Ve,0),rs(n,{x:c,z:i+.6,l,r:0},9.65,Ve,"rond",.62);let h=-e/2+e*.07,u=e*.16;n.box(u,7.2,t-4,h,0,-1.6,"#ece8dc",0);for(let d of[.7,4.1])for(let p of[-1.4,1.4])n.b(ss(1.35,2.4,.08),"#2f6b52",se(h+p,d,i-3.6),8);let f=e/2-2.9;n.box(4.6,13.2,4.8,f,0,i-2.2,Ve,0);for(let d of[3,6.9,10.4])n.b(ss(1,2.1,.08),"#3a4f49",se(f,d,i+.2),2),n.b(ss(1,2.1,.08),"#3a4f49",se(f+2.32,d,i-2.2,Rt),2),n.box(5,.22,5.2,f,d-.5,i-2.2,Ve,0);n.box(5.1,.4,5.3,f,13.2,i-2.2,Ve,0);for(let d=0;d<4;d++)rs(n,{x:f+Math.sin(d*Rt)*2.5,z:i-2.2+Math.cos(d*Rt)*2.6,l:5,r:d*Rt},13.6,Ve,"pointe",.7,.8);return n.dome(1.7,f,13.6,i-2.2,Ve,.9),wm(n,o,r,i,.75,"#d2cdc0"),n.box(e-1,.3,t-2,0,a+.1,-1,"#7c9a86",3),Sn.push(sf),n.bloc(r-o/2,i-1,r+o/2,i+1.4),Cs.push([...n.monde(0,i+7),0].reduce((d,p,x)=>x===2?[d[0],n.y+5,d[1]]:[...d,p],[])),n}function AM(){let n=new gn(rf,-Rt+.1),e=n.w,t=10.6,i=n.cotes(),s=n.lo-n.y-1.5;n.dalle(s,-s+.1,"#4b4744",1,1),n.dalle(.1,t-.3,"#e9b95c",0,.93),n.dalle(t-.2,.5,Ve,0,1.02);for(let a of i){if(a.l<2.2)continue;let c=se(a.x,0,a.z,a.r),l=Math.max(1,Math.round(a.l/3.1));n.a(Fi(a.l+.1,t-.2,l,{t:.4,o:.82,haut:.55}),Ve,c.clone().multiply(se(0,.1,0)),0);for(let h of[1.3,4.7])n.a(pt(a.l*.93,1.75,.1),"#416a86",se(a.x*.95,0,a.z*.95,a.r).multiply(se(0,h+.9,0)),2);n.a(pt(a.l*.93,2.2,.1),"#e6e1d3",se(a.x*.95,0,a.z*.95,a.r).multiply(se(0,8.6,.02)),0)}let[r,o]=[0,n.d/2-1.5];n.box(9,.35,5,r,3.6,o+2,Ve,0);for(let a of[-4,-1.4,1.4,4])n.box(.5,3.6,.5,r+a,0,o+4.1,Ve,0);return n.box(9.2,.8,.25,r,3.9,o+4.5,Ve,0),os(n,"BANQUE CENTRALE DES COMORES",8,.5,r,4.3,o+4.64,{fg:"#22423a"}),wm(n,9,r,o+4.3,Math.max(.6,-n.g(r,o+6)),"#dcd8cc"),Sn.push(rf),n.bloc(r-4.5,o,r+4.5,o+5),n}function RM(){let n=new gn(of,Math.PI+.15,{}),e=n.w,t=n.d,i=t/2,s=3.4,r=n.lo-n.y-1;n.box(e,-r+s,t,0,r,0,"#ece8de",0),n.box(e-1.4,3.5,t-3.6,0,s,-1.1,"#d8d2c4",0),n.box(e+1,.55,t+1,0,s+3.6,0,"#e6e2d6",6),n.box(e+1.3,.18,t+1.3,0,s+4.15,0,"#8f8b82",6);for(let l=-e*.12;l<e/2-.6;l+=.42)n.b(pt(.12,3.3,.55),"#6b2f28",se(l,s+1.7,i-2.7,.5),8);n.box(e*.62,3.3,.1,e*.19,s,i-3.05,"#3a2320",2),n.box(.35,3.5,t-3,-e/2+.35,s,-1,"#8a3a30",0);let o=-e*.27;n.box(e,.25,2.6,0,s-.2,i-1.2,"#d9d4c8",6);for(let l of[.5,.95])n.box(e*.62,.09,.08,e*.19,s+l,i-.05,"#9c4a3e",8);for(let l=-e*.1;l<e/2;l+=1.6)n.b(pt(.08,1,.08),"#9c4a3e",se(l,s+.5,i-.05),8);n.box(5.4,.4,4.6,o,s+3.2,i+1.2,Ve,0);for(let l of[-2.3,2.3])n.box(.35,3.2,.35,o+l,s,i+.2,Ve,0);os(n,["\u062F\u0627\u0631 \u0627\u0644\u0642\u0636\u0627\u0621 \u0628\u0645\u0648\u0631\u0648\u0646\u064A","PALAIS DE JUSTICE"],4.8,1.15,o,s+4.25,i+3.5,{fg:"#1c4a37",bg:"#f4f2ea"});let a=s-n.g(o,i+5),c=Math.round(a/.18);for(let l=0;l<c;l++)n.box(4.6,.22,.36,o,s-.2-l*a/c,i+.3+l*.33,"#cfcabd",6);for(let l of[-2.45,2.45]){let h=Math.hypot(c*.33,a);n.a(pt(.3,.75,h),Ve,se(o+l,s-a/2+.1,i+.3+c*.165,0,Math.atan2(a,c*.33)),0)}for(let l=-e*.05;l<e/2-1;l+=2.7)n.b(pt(1.3,.9,.08),"#2c3638",se(l,1.9,i+.01),2);return n.a(mt(.05,.05,5,5),"#c9c9c4",se(o+3,s+6.6,i),8),hf(n,o+3,s+8.5,i,1.9),Sn.push(of),n.bloc(o-2.4,i-.5,o+2.4,i+.3+c*.33),n}function CM(){let n=new gn(af,-Rt+.46),e=n.w,t=n.d,i=t/2,s=3.7,r=n.lo-n.y-1;n.box(e,-r+s,t,0,r,0,"#eae6da",0),n.box(e-4.4,3.3,t-4.6,0,s,0,"#efe9da",7),n.box(e+.3,.25,t+.3,0,s-.05,0,"#dcd7ca",0);for(let[p,x,g]of[[0,e,i],[Math.PI,e,i],[Rt,t,e/2],[-Rt,t,e/2]]){let m=se(0,0,0,p),y={x:Math.sin(p)*g,z:Math.cos(p)*g,l:x,r:p};js(n,y,s+.2,Ve,.85,.3);for(let _=-x/2+.25;_<=x/2;_+=(x-.5)/Math.round(x/3.1))n.a(mt(.13,.16,2.6,7),Ve,m.clone().multiply(se(_,s+2.1,g-.25)),0);for(let _=-x/2+2.6;_<x/2-1.5;_+=3.6)n.b(pt(1.1,1.5,.08),"#333f42",m.clone().multiply(se(_,1.9,g)),2),n.b(pt(1.1,.07,.12),Ve,m.clone().multiply(se(_,1.9,g)),0),x>20&&n.b(pt(1.1,2.3,.08),"#6a4a30",m.clone().multiply(se(_,s+1.3,g-2.28)),8)}let o=new ut,a=e/2+1.1,c=i+1.1,l=s+3.35,h=l+2.7,u=e/2-i,f=[[-a,l,c],[a,l,c],[a,l,-c],[-a,l,-c],[-u,h,0],[u,h,0]],d=[[0,1,5],[0,5,4],[1,2,5],[2,3,4],[2,4,5],[3,0,4]];return o.setAttribute("position",new He(d.flat().flatMap(p=>f[p]),3)),o.computeVertexNormals(),n.a(o,"#8f8a80",se(0,0,0),3),n.box(e+2.2,.12,t+2.2,0,l-.12,0,"#5a5148",8),os(n,"MUS\xC9E NATIONAL DES COMORES",6.5,.55,0,3.05,i+.05,{fg:"#26322f",bg:"#f1eee3"}),Sn.push(af),n}function PM(){let n=new gn(cf,-Rt+.13),e=n.w,t=n.d,i=t/2,s=n.lo-n.y-1.5,r=11.2,o="#cbbfa8";n.box(e,-s+.1,t,0,s,0,"#a9a294",6),n.box(e,r,15,0,0,i-8.6,o,6);for(let l of[-e/2+9,0,e/2-9])n.box(l?18:22,r-2.4,t-15,l,0,-7.5,o,6);n.box(e-16,r-3.4,9,0,0,-i+4.5,o,6),n.box(e+1.2,.7,17,0,r,i-8.2,"#dcd2bd",6);let a=16,c=e/a;for(let l=0;l<a;l++){let h=-e/2+(l+.5)*c,u=c*.33;n.a(Jc([[-u,.5],[-u*.72,0],[u*.72,0],[u,.5],[u,4.6],[u*.72,5.2],[-u*.72,5.2],[-u,4.6]],.12),"#44648f",se(h,5,i-1.1),2);for(let f of[-1,1])n.box(.42,6.5,1,h+f*c*.41,4.4,i-.75,"#ddd3bf",6);n.b(pt(u*2,.09,.1),"#e7e0cf",se(h,7.4,i-.98),0),n.b(pt(.09,5.1,.1),"#e7e0cf",se(h,7.6,i-.98),0)}n.box(e,.55,1.6,0,4,i-.6,"#ddd3bf",6);for(let l=0;l<=a;l++)n.box(.6,4.1,.6,-e/2+.3+l*(e-.6)/a,0,i-.7,"#d3c8b2",6);n.box(e-1,3.6,.12,0,.1,i-1.05,"#33505a",2);for(let l=0;l<7;l++)n.box(e*.62,1.5+-.15*l+1.5,.42,0,-3,i+.2+l*.4,"#b9b2a4",6);os(n,["\u0642\u0635\u0631 \u0627\u0644\u0634\u0639\u0628","PALAIS DU PEUPLE"],13,2,0,r+1.5,i+.5,{fg:"#17553c",bg:"#eee7d6"});for(let l of[-9,0,9]){let h=n.g(l,i+9);n.a(mt(.06,.09,11,6),"#d4d6d6",se(l,h+5.5,i+9),8),hf(n,l,h+9.9,i+9,2.6)}Sn.push(cf),n.bloc(-e*.31,i-.5,e*.31,i+2.8);for(let l of[-30,0,30]){let[h,u]=n.monde(l,i+8);Cs.push([h,n.y+6,u])}return n}function IM(){let n=new gn(Zc,.32),e=n.w,t=n.d,i=t/2,s=n.lo-n.y-1.5,r=24;n.box(e,-s+.05,t,0,s,0,"#8f8d88",6);let o=6;for(let[d,p,x,g]of[[-e*.33,e*.27,2,t*.72],[e*.33,e*.27,2,t*.72],[0,e*.3,-6,t*.5]]){n.box(p,r,g,d,0,x,"#3f6d96",2);for(let m=0;m<7;m++)n.box(p+.5,.32,g+.5,d,m*4,x,"#cfd6dc",6);if(d)for(let m of[-1,1]){let y=m===Math.sign(d),_=y?p*.34:p*.16;n.box(_,r,.5,d+m*(p/2-_/2),0,x+g/2+.35,"#ffffff",5),y&&n.box(.5,r,g*.6,d+m*(p/2+.3),0,x+g*.2,"#ffffff",5)}}n.box(e*.36,5,t*.62,0,0,-1,"#b9c2c8",6);let a=new zn,c=30,l=d=>Math.sin(d*Math.PI*2.35+.5)*2.3;for(let d=0;d<=c;d++)d?a.lineTo((d/c-.5)*(e+7),l(d/c)):a.moveTo(-(e+7)/2,l(0));for(let d=c;d>=0;d--)a.lineTo((d/c-.5)*(e+7),l(d/c)+.75);a.closePath();let h=new qn(a,{depth:t*.86,bevelEnabled:!1});n.a(h,"#c8431f",se(0,r+2.4,-t*.4),8);let u=new zn;for(let d=0;d<=c;d++)d?u.lineTo((d/c-.5)*(e+7.6),l(d/c)+.76):u.moveTo(-(e+7.6)/2,l(0)+.76);for(let d=c;d>=0;d--)u.lineTo((d/c-.5)*(e+7.6),l(d/c)+1.25);u.closePath(),n.a(new qn(u,{depth:t*.88,bevelEnabled:!1}),"#d9dcdc",se(0,r+2.4,-t*.41),6);for(let d of[-e*.44,-e*.22,e*.22,e*.44])for(let p of[-8,i*.62])n.box(.7,3.2,.7,d,r-.2,p,"#d0d4d6",6);let f=-e*.33;n.box(e*.3,1.5,13,f,o,i-2,"#dfe3e5",6),n.box(e*.3,.12,13,f,o-.13,i-2,"#7d8a92",8);for(let d of[-9,9])for(let p of[-1,1])n.a(mt(.32,.42,o+.8,8),"#c9ced1",se(f+d+p*1.5,o/2,i+2.4,0,0,-p*.42),6);return os(n,"URGENCES",10,1.2,f,o+.75,i+4.56,{fg:"#f4f8fb",bg:"#2a4f86"}),os(n,"H\xD4PITAL EL MAAROUF",17,1.5,e*0,6.2,i*.55,{fg:"#ffffff",bg:"#23508c"}),Sn.push(Zc),n}function LM(){let n=new gn(ym,-.32,{y:0}),e=Ft(31),t=n.w-20,i=-n.w/2+1,s=n.d-1,r=12,o=11,a=t/r,c=s/o,l=(v,w)=>Be(...n.monde(v,w)),h=[];for(let v=0;v<r;v+=3){let w=-1e9;for(let S=0;S<=3;S++)for(let T=0;T<=6;T++)w=Math.max(w,l(i+(v+S)*a,-s/2+T*s/6));h.push(w+4.7)}let u=v=>h[Oe(v/3|0,0,3)],f="#b3aea3";for(let v=0;v<r;v++)for(let w=0;w<o;w++){let S=i+(v+.5)*a,T=-s/2+(w+.5)*c;v>2&&v<7&&w>4&&w<9||e()<.05||n.box(a-.4,.14,c-.4,S,u(v)+.46,T,e()<.2?"#96928a":f,6)}for(let v=0;v<=r;v++){let w=Math.max(u(v),u(Math.max(0,v-1)));n.box(.42,.8,s,i+v*a,u(Math.min(r-1,v)),0,"#a29d92",6),v%3===0&&v&&n.box(.4,Math.abs(u(Math.min(r-1,v))-u(v-1))+.8,s,i+v*a,Math.min(u(Math.min(r-1,v)),u(v-1)),0,"#a29d92",6)}for(let v=0;v<=o;v++)for(let w=0;w<4;w++)n.box(a*3,.8,.42,i+(w*3+1.5)*a,h[w],-s/2+v*c,"#a29d92",6);for(let v=0;v<=r;v+=2)for(let w=0;w<=o;w+=2){let S=i+v*a,T=-s/2+w*c,I=l(S,T),M=u(Math.min(r-1,v));n.a(mt(.3,.34,M-I+.8,10),"#c9c4b8",se(S,(M+I-.8)/2,T),0),n.bloc(S-.3,T-.3,S+.3,T+.3)}for(let v=1;v<r;v+=2)for(let w=1;w<o;w+=2){if(e()<.25||v>2&&v<7&&w>4&&w<9)continue;let S=i+(v+0)*a+a,T=-s/2+w*c+c*.5,I=l(S,T);n.box(3.6,1.25,1.15,S,I-.4,T,"#d9d6cc",0),n.box(3.8,.09,1.35,S,I+.85,T,"#eceae2",8);for(let M=0;M<9;M++){let b=["#d8432f","#e79a2b","#f0cf3a","#6da23a","#8a4a2a","#c7b98a","#3f7d3a"][e()*7|0];n.b(new sn(.13+e()*.09,0),b,se(S-1.6+M*.4,I+1.02,T+(e()-.5)*.7),0)}n.bloc(S-1.8,T-.6,S+1.8,T+.6)}let d=n.w/2-9.2,p=17,x=Math.max(l(d,-s/2),l(d,s/2),l(d+8,0))+.2,g=Math.min(l(d-8,-s/2),l(d-8,s/2))-1;n.box(p-3,x-g+7,s-2,d-1.4,g,0,"#ece6d6",0),n.box(p,.3,s-1,d,x+3.3,0,"#e6e0d0",0);let m={x:d+p/2,z:0,l:s-1,r:Rt},y=n.B;js(n,m,x+3.6,"#f0ebdd",.9,.36);for(let v=-s/2+1;v<s/2;v+=3.7)n.box(.35,x-g+3.4,.35,d+p/2-.3,g,v,"#ece6d6",0),n.box(.3,3,.3,d+p/2-.3,x+3.6,v,"#ece6d6",0),n.b(pt(.1,2.6,2.6),v%2>0?"#8f3a30":"#3f6f86",se(d+p/2-2.88,x+1.35,v+1.8),8),n.b(pt(.1,1.9,1.3),"#5b4632",se(d+p/2-2.88,x+4.7,v+1.8),8);n.a(pt(p+1.4,.12,s+.6),"#dfe1df",se(d,x+7.1,0,0,0,-.05),3),os(n,"MARCH\xC9 VOLO-VOLO",9,1,d+p/2+.02,x+3.05,0,{ry:Rt,fg:"#fff6de",bg:"#1f6a4d"}),n.bloc(d-p/2+.1,-s/2+1,d+p/2-2.8,s/2-1);let _=[];for(let[v,w]of[[i,-s/2],[i+t,-s/2],[i+t,s/2],[i,s/2]])_.push(...n.monde(v,w));$c(_,"#a8a398",Yc.beton,.1),n.halle=_;for(let v of[.25,.75])for(let w of[-.25,.25]){let[S,T]=n.monde(i+t*v,s*w);Cs.push([S,u(v*12)-.35,T])}return n}function DM(){let n=new gn([-2087,4381,-2062,4371.5,-2058,4384,-2083,4392],.36),e=25,t=12,i=t/2-1,s=Ft(8),r="#4d4844",o=n.lo-n.y-1.5,a=(c,l,h,u,f,d,p=0)=>{let x=Math.hypot(h-c,u-l),g=Math.atan2(-(u-l),h-c),m=Math.ceil(x/1.05);for(let y=0;y<m;y++){let _=(y+.5)/m,v=et(f,d,_)+(s()-.5)*.75,w=et(c,h,_),S=et(l,u,_);p&&y%3===1?(n.box(x/m+.03,1.5-o,.62,w,o,S,r,1,g),n.box(x/m+.03,Math.max(.3,v-3),.62,w,3,S,r,1,g)):n.box(x/m+.03,v-o,.62,w,o,S,r,1,g)}};n.box(e,-o+.9,t,0,o,0,"#57514b",1),a(-e/2,i,-1.8,i,4.6,4.2,1),a(1.8,i,e/2,i,4.2,5.6,1),a(-e/2,i,-e/2,-t/2,5.4,3),a(e/2,i,e/2,-t/2,6.2,4.4,1),a(-e/2,-t/2,2,-t/2,3,1.8),a(5,-t/2,e/2,-t/2,2,4.4),a(-3.5,i,-3.5,-t/2,3.8,1.4),n.a(Jc([[-1.9,0],[-.75,0],[-.75,3.6],[.75,3.6],[.75,0],[1.9,0],[1.9,5.6],[1.55,6.3],[1.1,5.7],[0,7.3],[-1.1,5.7],[-1.55,6.3],[-1.9,5.6]],.95),"#55504a",se(0,.8,i-.45),1);for(let c of[-e/2,e/2])n.a(Jc([[-.7,0],[.7,0],[.7,1.2],[0,2.6],[-.7,1.2]],.62),r,se(c,c<0?5:5.9,i-.3),1);for(let c of[-1,1])for(let l=0;l<7;l++){let h=.95-l*.16;n.box(.5,h-o,2,c*(1.7+l*.48),o,i+1.6,"#6b655c",1)}n.box(2.6,.95-o,2,0,o,i+1.6,"#6b655c",1);for(let c of[-1,1])n.a(pt(3.7,.8,.35),"#5d574f",se(c*3,.75,i+2.65,0,0,-c*.32),1);return Sn.push(n.rect(-e/2,-t/2,e/2,i+2.7)),n}function UM(){let n=new gn([36,-4,47,-4,47,7,36,7],0,{y:0}),e=0,t=0;n.x=41.6,n.z=1.7;let i=-1e9;for(let p=0;p<6.3;p+=.7)i=Math.max(i,Be(41.6+Math.cos(p)*6,1.7+Math.sin(p)*6));n.lo=i-1,n.y=i,n.B=se(41.6,i,1.7,0),n.a(mt(7.6,7.8,2.2,20),"#94604c",se(0,-.95,0),4),n.a(mt(5.1,5.3,1.4,5),"#e9e5da",se(0,.3,0,.3),0),n.a(mt(4.6,4.6,.06,5),"#3b7f93",se(0,1,0,.3),9);let s=new zn;for(let p=0;p<10;p++){let x=p%2?1.65:4.1,g=p*Math.PI/5+Rt;p?s.lineTo(Math.cos(g)*x,Math.sin(g)*x):s.moveTo(Math.cos(g)*x,Math.sin(g)*x)}s.closePath(),n.a(new qn(s,{depth:.4,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:1}),"#3f8fdc",se(0,1.75,0,-.5,-1.22),8),n.a(mt(1.5,2.1,1.5,5),"#e9e5da",se(0,1,0,.3),0),n.a(mt(.06,.09,9,6),"#d6d8d8",se(0,5,-6.2),8),hf(n,0,8.6,-6.2,2.2);let r=(p,x,g,m=10)=>{let y=[];for(let _=0;_<m;_++)y.push(p+Math.cos(_/m*6.283)*g,x+Math.sin(_/m*6.283)*g);return y};Sn.push(r(41.6,1.7,7.5));{let m=new gn([-135.4,129.4,-117.4,129.4,-117.4,147.4,-135.4,147.4],0);m.x=-126.4,m.z=138.4;let y=Be(-126.4,138.4);m.y=y,m.B=se(-126.4,y,138.4),$c(r(-126.4,138.4,9.2+1,28),"#94604c",Yc.pave,.14);let _=w=>Be(-126.4+Math.sin(w)*5.6,138.4+Math.cos(w)*5.6)-y,v=Ft(5);for(let w=0;w<8;w++){let S=w*Math.PI/4;m.a(pt(1.7,1.42,4.6),"#e4dfd2",se(Math.sin(S)*5.6,_(S)-.2,Math.cos(S)*5.6,S),0),m.a(pt(1.4,1.5,4.3),"#4f7f38",se(Math.sin(S)*5.6,_(S)-.14,Math.cos(S)*5.6,S),0);for(let T=0;T<11;T++)m.b(new sn(.17+v()*.12,0),["#e2466a","#f2c23c","#f4f1ea","#d8522d"][v()*4|0],se(Math.sin(S)*(3.7+T*.38)+(v()-.5)*.9*Math.cos(S),_(S)+.7,Math.cos(S)*(3.7+T*.38)-(v()-.5)*.9*Math.sin(S)),0)}m.a(mt(1.9,2.1,2,14),"#e9e5da",se(0,-.05,0),0),m.a(mt(1.7,1.7,.05,14),"#3b7f93",se(0,.96,0),9),m.a(mt(.25,.4,2.4,8),"#e9e5da",se(0,1.5,0),0),m.a(mt(.95,.3,.35,12),"#e9e5da",se(0,2.6,0),0),Sn.push(r(-126.4,138.4,9.2)),Pm(m)}let o=Math.max(Be(16.5,21.5),Be(34.6,20.8))-i,a=(p,x)=>[p-41.6,x-1.7],[c,l]=a(16.6,21.6),[h,u]=a(34.4,20.9),f=Math.hypot(h-c,u-l),d=Math.atan2(-(u-l),h-c);for(let[p,x]of[[c,l],[h,u]])n.a(mt(.11,.13,5.6,8),"#2b2d2f",se(p,o+2.3,x),8),Sn.push(r(p+41.6,x+1.7,.2,5));n.a(pt(f,1.25,.14),"#e8e4d6",se((c+h)/2,o+4.7,(l+u)/2,d),8);for(let p of[0,Math.PI])os(n,["\u0645\u0631\u062D\u0628\u0627 \u0628\u0643\u0645 \u0641\u064A \u0633\u0627\u062D\u0629 \u0628\u062F\u062C\u0646\u0627\u0646\u064A","BIENVENUE \xC0 LA PLACE BADJANANI"],11,1.1,(c+h)/2+Math.sin(d+p)*.09,o+4.7,(l+u)/2+Math.cos(d+p)*.09,{ry:d+p,fg:"#2b3a33",bg:"#f2efe4"});return $c(_M,"#b9b4a4",Yc.pave,.12),$c(r(41.6,1.7,10.2,20),"#94604c",Yc.pave,.14),Cs.push([25,Be(25,36)+5.2,36]),n}function hf(n,e,t,i,s){Tm.push({m:n.B.clone().multiply(se(e+s*.85,t,i)),h:s})}function $c(n,e,t,i){As||(As=new Mt);let s=[];for(let a=0;a<n.length;a+=2)s.push(Rs(n[a],n[a+1]));let r=new Ze(e),o=(a,c,l,h)=>{let u=a.distanceTo(c),f=c.distanceTo(l),d=l.distanceTo(a),p=Math.max(u,f,d);if(p>3.5&&h<9){if(p===u){let g=a.clone().lerp(c,.5);o(a,g,l,h+1),o(g,c,l,h+1)}else if(p===f){let g=c.clone().lerp(l,.5);o(a,c,g,h+1),o(a,g,l,h+1)}else{let g=a.clone().lerp(l,.5);o(a,c,g,h+1),o(g,c,l,h+1)}return}let x=(c.y-a.y)*(l.x-a.x)-(c.x-a.x)*(l.y-a.y)<0?[a,l,c]:[a,c,l];for(let g of x)As.p.push(g.x,Be(g.x,g.y)+i,g.y),As.n.push(0,1,0),As.c.push(r.r,r.g,r.b),As.u.push(t,Be(g.x,g.y))};for(let a of Li.triangulateShape(s,[]))o(s[a[0]],s[a[1]],s[a[2]],0)}function Pm(n){for(let[e,t]of[[n.K,0],[n.D,1]]){if(!e.p.length)continue;let i=e.geo();i.computeBoundingSphere();let s=new ot(i,Rm.monu);s.castShadow=!t,s.receiveShadow=!0,s.matrixAutoUpdate=!1,s.userData.det=t,Am.add(s),Cm.push(s)}return n}function*Im(n,e,t,i,s){Am=n,Rm=e,Cm=t;for(let[y,_]of Object.entries({ancienne:bM,grande:SM,badjanani:EM,salmata:wM,banqueFrance:TM,banqueCentrale:AM,justice:RM,musee:CM,palaisPeuple:PM,hopital:IM,volo:LM,kavhiridjewo:DM,places:UM})){let v=Pm(_());v.cx=v.x,v.cz=v.z,v.p=v.poly,wi[y]=v,v.k&&s.push(v),yield y}for(let y of Sn){y.monu=!0;let _=lf(y);i.add(y,_[0],_[1],_[2],_[3]),(_[2]-_[0])*(_[3]-_[1])>30&&Pc(y)}{let y=wi.volo.halle,_=lf(y);for(let v=_[0];v<_[2];v+=3)for(let w=_[1];w<_[3];w+=3)zo(y,v,w)&&Cc(v,w,1,4)}if(As){let y=new ot(As.geo(),e.monuSol);y.receiveShadow=!0,y.renderOrder=-2,y.matrixAutoUpdate=!1,n.add(y)}let r=document.createElement("canvas");r.width=1024,r.height=2048;let o=r.getContext("2d"),a=[],c=[],l=[],h=[],u=0,f=new D,d=new D,p=(y,_,v,w,S,T,I,M=0)=>{let b=M?8:1,A=a.length/3;f.set(0,0,1).transformDirection(y);for(let L=0;L<=b;L++)for(let N of[-1,1]){let z=L/b,B=M?Math.sin(z*7)*M*z:0;d.set((z-.5)*_,N*v/2-(M?z*z*.12*v:0),B).applyMatrix4(y),a.push(d.x,d.y,d.z),c.push(w+(T-w)*z,N<0?S:I),l.push(f.x,f.y+.15,f.z)}for(let L=0;L<b;L++){let N=A+L*2;h.push(N,N+2,N+1,N+1,N+2,N+3)}};for(let y of Em){let _=Math.min(1020/y.w,150/y.h),v=y.w*_,w=y.h*_;y.bg&&(o.fillStyle=y.bg,o.fillRect(0,u,v,w)),o.fillStyle=y.fg,o.textAlign="center",o.textBaseline="middle";let S=w/y.t.length;y.t.forEach((T,I)=>{let M=S*.8;o.font=`700 ${M}px "Segoe UI",Tahoma,Arial,sans-serif`;let b=o.measureText(T).width;b>v*.95&&(M*=v*.95/b,o.font=`700 ${M}px "Segoe UI",Tahoma,Arial,sans-serif`),o.fillText(T,v/2,u+S*(I+.54))}),p(y.m,y.w,y.h,1/1024,1-(u+w-1)/2048,(v-1)/1024,1-(u+1)/2048),u+=Math.ceil(w)+6}{u=1864,["#ffc61e","#ffffff","#ce1126","#3a75c4"].forEach((v,w)=>{o.fillStyle=v,o.fillRect(0,u+w*180/4,300,180/4+1)}),o.fillStyle="#3d8e33",o.beginPath(),o.moveTo(0,u),o.lineTo(300*.5,u+180/2),o.lineTo(0,u+180),o.fill(),o.fillStyle="#fff",o.beginPath(),o.arc(44,u+180/2,33,0,7),o.fill(),o.fillStyle="#3d8e33",o.beginPath(),o.arc(58,u+180/2,31,0,7),o.fill(),o.fillStyle="#fff";for(let v=0;v<4;v++){o.beginPath();for(let w=0;w<10;w++){let S=w%2?2.8:7,T=w*Math.PI/5-Rt;o.lineTo(62+Math.cos(T)*S,u+180/2-22.5+v*15+Math.sin(T)*S)}o.fill()}for(let v of Tm)p(v.m,v.h*1.67,v.h,0,1-(u+180)/2048,300/1024,1-u/2048,.22)}let x=new ut;x.setAttribute("position",new He(a,3)),x.setAttribute("uv",new He(c,2)),x.setAttribute("normal",new He(l,3)),x.setIndex(h);let g=new yi(r);g.colorSpace=yt,g.anisotropy=8;let m=new ot(x,e.ecrit(g));m.matrixAutoUpdate=!1,n.add(m),yield"textes"}var Yc,Rt,Rs,pt,mt,se,Ve,Wo,Zr,Qh,ef,tf,nf,sf,rf,of,af,cf,Zc,ym,_M,yM,Mm,lf,MM,bm,gn,Sn,Em,Cs,As,Kc,ss,Tm,Am,Rm,Cm,wi,Lm,ff=Un(()=>{Si();ts();jh();Yc={enduit:0,lave:1,vitre:2,tole:3,pave:4,panneau:5,beton:6,interieur:7,laque:8,eau:9},Rt=Math.PI/2,Rs=(n,e)=>new _e(n,e),pt=(n,e,t)=>new St(n,e,t),mt=(n,e,t,i=8,s=!1)=>new Zt(n,e,t,i,1,s),se=(n,e,t,i=0,s=0,r=0)=>new Je().compose(new D(n,e,t),new $t().setFromEuler(new Xt(s,i,r,"YXZ")),new D(1,1,1)),Ve="#f6f3ea",Wo="#1f7a55",Zr="#6fc9b8",Qh=[-17.5,2,-13.2,-5.4,-7.4,-8.6,1,-8.8,9,-6,13.4,-1.6,15.8,6,16.3,15.4,8.8,15.8,-13.6,4.3],ef=[22.5,62,11.5,62.1,13.6,52.8,14.1,50.8,22.9,51.7],tf=[-88.2,235.1,-100.4,245.6,-103.7,288.3,-108.9,295.5,-88.7,291.2,-78.8,290.9,-79.1,297.3,-61.5,292.3,-58.3,249,-68.2,234.5],nf=[67,-137.1,45.6,-140.3,41.1,-163.1,46.9,-165.1,52.1,-165.7,57.2,-163.9,56.7,-155.2,67.9,-154.1,67.7,-150.8,64.3,-147.3],sf=[360,20.4,375.4,24.3,369.4,47.5,366.3,46.7,364.3,54.3,360.4,53.5,351.1,50.8,352.1,46.8,349,46,349.8,43.2,345.6,42.1,350.3,24.2],rf=[409.8,137.6,404,135.2,398.3,127.1,395.6,118.7,398.6,105.9,395.3,104.9,401.1,83.2,417.1,86.9,412.2,107,414,111.9,416.5,114,414.7,126.2],of=[376.6,-222.8,374,-216.2,349.5,-220,351.3,-234.9,376.9,-231.1],af=[421.5,-78,434,-84.5,458.5,-33.5,446.5,-27.5],cf=[-534.1,1563.4,-545.6,1654.2,-593.1,1650.1,-580.7,1552.7],Zc=[333.2,-1013.6,215.5,-1052.6,196.4,-996.1,314,-956.8],ym=[444.9,-1307.7,461.4,-1370.2,539.6,-1344.5,517.6,-1283.9],_M=[16.8,22.9,34.2,22.2,36.1,47.3,23.2,51.4,14.9,49.6],yM=[Qh,ef,tf,nf,sf,rf,of,af,cf,Zc,ym],Mm=n=>{let e=0,t=0;for(let i=0;i<n.length;i+=2)e+=n[i],t+=n[i+1];return[e*2/n.length,t*2/n.length]},lf=n=>{let e=1e9,t=1e9,i=-1e9,s=-1e9;for(let r=0;r<n.length;r+=2)e=Math.min(e,n[r]),i=Math.max(i,n[r]),t=Math.min(t,n[r+1]),s=Math.max(s,n[r+1]);return[e,t,i,s]},MM=(n,e)=>{let[t,i]=Mm(n);return n.map((s,r)=>r%2?i+(s-i)*e:t+(s-t)*e)},bm=new ii(64);for(let n of yM){let e=n===Zc?MM(n,1.16):n;bm.add(e,...lf(e))}gn=class{constructor(e,t,i={}){this.poly=e,this.K=new Mt,this.D=new Mt;let[s,r]=i.c||Mm(e),o=this.f=t;this.C=Math.cos(o),this.S=Math.sin(o);let a=1e9,c=1e9,l=-1e9,h=-1e9,u=1e9,f=-1e9;for(let x=0;x<e.length;x+=2){let[g,m]=this.uv(e[x]-s,e[x+1]-r);a=Math.min(a,g),l=Math.max(l,g),c=Math.min(c,m),h=Math.max(h,m);let y=Be(e[x],e[x+1]);u=Math.min(u,y),f=Math.max(f,y)}let d=(a+l)/2,p=(c+h)/2;this.x=s+d*this.C+p*this.S,this.z=r-d*this.S+p*this.C,this.w=l-a,this.d=h-c,this.lo=u,this.hi=f,this.y=i.y??f+.25,this.B=se(this.x,this.y,this.z,o)}uv(e,t){return[e*this.C-t*this.S,e*this.S+t*this.C]}monde(e,t){return[this.x+e*this.C+t*this.S,this.z-e*this.S+t*this.C]}g(e,t){return Be(...this.monde(e,t))-this.y}put(e,t,i,s,r=0){let o=e.u.length;e.add(t,i,this.B.clone().multiply(s));for(let a=o;a<e.u.length;a+=2)e.u[a]=r,e.u[a+1]=this.lo;return this}a(e,t,i,s){return this.put(this.K,e,t,i,s)}b(e,t,i,s){return this.put(this.D,e,t,i,s)}box(e,t,i,s,r,o,a,c,l=0){return this.a(pt(e,t,i),a,se(s,r+t/2,o,l),c)}det(e,t,i,s,r,o,a,c,l=0){return this.b(pt(e,t,i),a,se(s,r+t/2,o,l),c)}bloc(e,t,i,s){let r=[];for(let[o,a]of[[e,t],[i,t],[i,s],[e,s]])r.push(...this.monde(o,a));Sn.push(r)}dome(e,t,i,s,r,o=1.1,a=0){return this.a(new On(e,18,8,0,7,0,Rt).scale(1,o,1),r,se(t,i,s),a)}cotes(e=this.poly){let t=[],i=e.length/2,s=0;for(let r=0;r<i;r++){let o=(r+1)%i;s+=e[r*2]*e[o*2+1]-e[o*2]*e[r*2+1]}for(let r=0;r<i;r++){let o=(r+1)%i,[a,c]=this.uv(e[r*2]-this.x,e[r*2+1]-this.z),[l,h]=this.uv(e[o*2]-this.x,e[o*2+1]-this.z),u=Math.hypot(l-a,h-c),f=s>0?1:-1;t.push({x:(a+l)/2,z:(c+h)/2,l:u,r:Math.atan2((h-c)/u*f,-(l-a)/u*f),i:r})}return t}dalle(e,t,i,s,r=1,o=this.K){let a=new zn,c=[];for(let h=0;h<this.poly.length;h+=2){let[u,f]=this.uv(this.poly[h]-this.x,this.poly[h+1]-this.z);c.push(Rs(u*r,-f*r))}a.setFromPoints(c);let l=new qn(a,{depth:t,bevelEnabled:!1});return l.rotateX(-Rt),this.put(o,l,i,se(0,e,0),s)}},Sn=[],Em=[],Cs=[],As=null;Kc=(n,e,t=.06)=>{let i=n/2,s=new zn;return s.moveTo(-i,0),s.lineTo(i,0),s.lineTo(i,e-i*1.35),s.quadraticCurveTo(i*.96,e-i*.5,0,e),s.quadraticCurveTo(-i*.96,e-i*.5,-i,e-i*1.35),s.closePath(),new qn(s,{depth:t,bevelEnabled:!1,curveSegments:4})},ss=(n,e,t=.06)=>{let i=n/2,s=new zn;return s.moveTo(-i,0),s.lineTo(i,0),s.lineTo(i,e-i),s.absarc(0,e-i,i,0,Math.PI,!1),s.closePath(),new qn(s,{depth:t,bevelEnabled:!1,curveSegments:8})};gn.prototype.rect=function(n,e,t,i){let s=[];for(let[r,o]of[[n,e],[t,e],[t,i],[n,i]])s.push(...this.monde(r,o));return s};Tm=[];Am=null,Rm=null,Cm=null;wi={};Lm=Cs});function mf(n=!0){Wt.noise.value=Wt.noise.value||em();let e=n?Do:Ui,t=c=>n?{...c,roughness:1,metalness:0,envMapIntensity:.85}:c,i=(c,l,h)=>{c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+l).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(1.,fR,uFxMat);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=fM*uFxMat;`)},s=gt.wall=new e(t({vertexColors:!0})),r=Dm||(Dm={value:jp()});s.onBeforeCompile=c=>{c.uniforms.uWave=Wt.wave,c.uniforms.uArr=r,c.uniforms.uN=Wt.noise,Wc(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aU;attribute vec4 aS;varying vec3 vU;varying vec3 vS;varying vec3 vWP;uniform float uWave;`).replace("#include <begin_vertex>","vec3 transformed=position;vWP=position;float gr=clamp((uWave-length(position.xz))/260.,0.,1.);gr=1.-(1.-gr)*(1.-gr);transformed.y=mix(aU.w,position.y,gr);vU=aU.xyz;vS=aS.xyz;"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler2DArray uArr;uniform sampler2D uN;varying vec3 vU;varying vec3 vS;varying vec3 vWP;${Gc}${qr}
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
  if(st>4.5&&st<5.5&&tx.a>.5&&L!=12.){float age=h1(vec3(sd,3.,7.)),pl=texture2D(uN,vec2((vWP.x+vWP.z)*.11+sd*.13,vWP.y*.13)).g*.6+texture2D(uN,vec2((vWP.x-vWP.z)*.42,vWP.y*.42)).r*.4;
    float pe=smoothstep(.02,.07,pl-mix(.66,.3,age*age)-vU.y*.012);float gr=pe>0.?texture2D(uN,vec2((vWP.x+vWP.z)*.8,vWP.y*.8)).r:0.;
    vec3 co=mix(vec3(.13,.12,.11),vec3(.42,.38,.33),smoothstep(.3,.75,gr));co=mix(co,vec3(.17,.23,.08),smoothstep(.5,.72,big*.6+wn*.5)*.55);diffuseColor.rgb=mix(diffuseColor.rgb,co*(.8+.3*big),pe);bh=mix(bh,gr*.05,pe);}
  // AO : pied des murs et ruelles serrees plus sombres
  float ao=aoAt(vWP.xz);diffuseColor.rgb*=mix(1.,1.-.42*ao*(1.-smoothstep(0.,7.,vU.y)),uFxAO);
}else if(st>11.5){fR=.9;}else{
  vec4 o=orthoAt(vWP.xz);float lu=dot(tx.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,o.rgb*(.62+.75*lu),o.a*.9);
  if(st>10.5){float ru=smoothstep(.5,.78,rn+big*.3);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.85,.55,.38),ru*.55*uFxBruit);fR=mix(.38,.88,ru);fM=mix(.55,.1,ru);bh=sin(vU.x*41.)*.006;bs=1.;}
  else{fR=.95;bh=texture2D(uN,vWP.xz*.7).r*.01;bs=1.;}
}
fR=mix(fR,.18,uMouille*step(9.5,st));`).replace("#include <color_fragment>",""),i(c,"float dist0=length(vViewPosition);if(uFxRelief>0.&&bs>0.)normal=bumpN(-vViewPosition,normal,bh*(1.-smoothstep(25.,90.,dist0)),uFxRelief);"),Ei(c,"vWP",{emis:NM})};let o=gt.ground=new e(t({vertexColors:!0}));o.onBeforeCompile=c=>{c.uniforms.uN=Wt.noise,Wc(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;uniform sampler2D uN;`+Gc+qr).replace("#include <color_fragment>",`float n1=texture2D(uN,vP.xz*.21).r,n2=texture2D(uN,vP.zx*.013).g,n3=texture2D(uN,vP.xz*.0021).g,n4=texture2D(uN,vP.xz*.045).r;float fR=.97,fM=0.;
vec3 c=vColor*(.52+.5*n1+.34*n4+.3*(n2-.5));float green=smoothstep(.0,.07,vColor.g-vColor.r);
c=mix(c,c*vec3(1.22,1.04,.86),(1.-green)*smoothstep(.45,.75,n2)*.6);
c=mix(c,vColor.g*vec3(.62,.78,.34)*(.4+n1*.8),(1.-green)*smoothstep(.47,.62,n2*.6+n4*.5)*.85);
c=mix(c,c*vec3(1.4,1.2,.8),green*smoothstep(.4,.7,n3)*.5);
vec4 o=orthoAt(vP.xz);float near=smoothstep(18.,120.,length(vP.xz-cameraPosition.xz));
float dl=dot(c,vec3(.33))/max(dot(vColor,vec3(.33)),.03);vec3 oc=o.rgb*1.08*mix(clamp(dl,.55,1.45),.8+.3*n1+.16*n4,near);
oc=mix(mix(oc,c,.3),oc,near);c=mix(c,oc,o.a*smoothstep(-.5,.8,vP.y));float fin=texture2D(uN,mat2(.8,.6,-.6,.8)*vP.xz*.49).r,gpr=1.-smoothstep(8.,50.,length(vViewPosition));c*=1.+(fin-.5)*.8*gpr;c=mix(c,c*1.35+.012,1.-near);{float te=smoothstep(.36,.6,n4*.55+n2*.45);c=mix(c,vec3(.33,.235,.145)*(.55+.75*n1)*(1.+(fin-.5)*.7*gpr),te*.62*(1.-near)*smoothstep(1.,3.,vP.y));}
{float vt=smoothstep(.0,.05,c.g-max(c.r,c.b));c=mix(c,c*vec3(.75,1.05,.55),vt*(1.-near)*.6);}
{float me=1.-smoothstep(.82,1.,length((vP.xz-vec2(16.,128.))/vec2(128.,122.)));if(me>0.){vec2 q=vP.xz*mat2(.94,.34,-.34,.94)*vec2(4.6,9.2);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q)-.5;float ds=length(vViewPosition),jo=smoothstep(.5,.4,max(abs(f.x)*.98,abs(f.y)))*1.;float hp=hash2(floor(q));vec3 pv=mix(vec3(.36,.345,.32),vec3(.2,.2,.2),step(.72,hp))*(.8+.35*n1+.25*(hp-.5));pv=mix(pv,pv*mix(.45,1.,jo),1.-smoothstep(9.,30.,ds));pv=mix(pv,vec3(.29,.28,.26)*(.8+.3*n1),smoothstep(18.,45.,ds));c=mix(c,pv,me*.92);}}
c*=mix(1.,1.-.5*aoAt(vP.xz),uFxAO);
float wet=uMouille*smoothstep(.6,.68,n4*.55+n2*.45);vec2 rv=vec2(0.);c*=1.-uMouille*.22-wet*.25;fR=mix(mix(fR,.72,uMouille),.1,wet);diffuseColor.rgb=c;`),i(c,"float dg=length(vViewPosition);if(uFxRelief>0.)normal=bumpN(-vViewPosition,normal,(n1*.05+n4*.09)*(1.-smoothstep(15.,70.,dg)),uFxRelief);"),Ei(c,"vP",{fin:Um("wet*.9")})};let a=gt.road=new e(t({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}));a.onBeforeCompile=c=>{c.uniforms.uN=Wt.noise,Wc(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;uniform sampler2D uN;`+Gc+qr).replace("#include <color_fragment>",`float n1=texture2D(uN,vP.xz*.35).r,n2=texture2D(uN,vP.zx*.03).g,n5=texture2D(uN,vP.xz*.08).g;float fR=.84,fM=0.;
float bit=smoothstep(.035,.0,abs(vColor.r-vColor.b)),fin=texture2D(uN,mat2(.8,.6,-.6,.8)*vP.xz*.57).r,dv=length(vViewPosition);float pres=1.-smoothstep(10.,60.,dv);
vec3 bc=vColor*(.66+.5*n1+.55*(n2-.3));vec4 o=orthoAt(vP.xz);bc=mix(bc,o.rgb*(.8+.4*n1),o.a*.45);
vec3 as=vec3(.092,.09,.088)*(.7+.35*n1+.5*n2)*(1.+(fin-.5)*.9*pres);as*=1.-.35*smoothstep(.6,.63,texture2D(uN,vP.zx*.021+.3).g);
float fi=smoothstep(.02,.0,abs(texture2D(uN,vP.xz*.075).g-.5))*smoothstep(.42,.6,n2);as*=1.-.55*fi*pres;
as=mix(as,vec3(.30,.235,.16)*(.7+.5*n1),smoothstep(.56,.78,n5)*.5);as=mix(as,o.rgb*.8,o.a*.22);
float mq=smoothstep(.55,.65,vColor.r);bc=mix(bc,mix(as,vColor*(.55+.5*fin),clamp(.1/max(length(fwidth(vP.xz)),1e-4),0.,1.)*.85),mq); // peinture au sol, usee, sans scintiller de loin
diffuseColor.rgb*=mix(bc*(1.+(fin-.5)*.5*pres*(1.-mq)),as,bit);
diffuseColor.rgb*=mix(1.,1.-.3*aoAt(vP.xz),uFxAO);
float pud=uMouille*smoothstep(.5,.62,n5+n2*.2);vec2 rv=vec2(0.);if(uPluie>.02&&dv<26.)rv=(rondsP(vP.xz*2.3)+rondsP(vP.zx*3.1+4.).yx)*uPluie*smoothstep(26.,9.,dv);diffuseColor.rgb*=1.-uMouille*.3-pud*.25;fR=mix(mix(fR,.35,uMouille),.03,pud);`),i(c,"float dr=length(vViewPosition);if(uFxRelief>0.)normal=bumpN(-vViewPosition,normal,(n1*.012+fin*.006+smoothstep(.62,.7,n5)*.02)*(1.-uMouille*.8)*(1.-smoothstep(12.,60.,dr)),uFxRelief);normal=normalize(normal+(viewMatrix*vec4(rv.x,0.,rv.y,0.)).xyz*.16*(.25+pud));"),Ei(c,"vP",{fin:Um("pud+uMouille*.16")})};for(let c of[0,1]){let l=gt[c?"monuSol":"monu"]=new e(t(c?{vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-10}:{vertexColors:!0}));l.onBeforeCompile=h=>{h.uniforms.uN=Wt.noise,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vP;varying vec3 vNo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;vK=uv;vNo=normal;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vP;varying vec3 vNo;uniform sampler2D uN;`+qr).replace("#include <color_fragment>",FM),i(h,"float dm=length(vViewPosition);if(uFxRelief>0.&&bh!=0.)normal=bumpN(-vViewPosition,normal,bh*(1.-smoothstep(20.,80.,dm)),uFxRelief);"),Ei(h,"vP",{emis:"if(k>6.5&&k<7.5)totalEmissiveRadiance+=vColor*vec3(1.,.66,.34)*uNuit*(.34+.3*smoothstep(4.5,.5,mod(hh,4.)));if(k>1.5&&k<2.5)totalEmissiveRadiance+=mix(vec3(1.,.62,.3),vec3(.8,.92,1.),step(.6,fract(al*7.)))*step(.6,al)*uNuit*.5;"})}}gt.solid=Nm(n,!1),gt.gens=Nm(n,!0),gt.ecrit=c=>{let l=new Ui({map:c,transparent:!0,alphaTest:.3,side:Qt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});return l.onBeforeCompile=h=>Ei(h,null,{emis:"totalEmissiveRadiance+=diffuseColor.rgb*uNuit*.3;"}),l},gt.gensOmbre=new wo({depthPacking:Nh}),gt.gensOmbre.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+zm).replace("#include <begin_vertex>","vec3 transformed=position;vec3 nul=vec3(0.,1.,0.);marcher(transformed,nul);")}}function Nm(n,e){let t=n?new Do({vertexColors:!0,roughness:1,metalness:0,envMapIntensity:1}):new Ui({vertexColors:!0});return t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vL0;`+(e?zm:"")).replace("#include <beginnormal_vertex>","vec3 objectNormal=normal;vK=uv;vL0=position;vec3 pM=position;"+(e?"marcher(pM,objectNormal);":"")).replace("#include <begin_vertex>","vec3 transformed=pM;"),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vL0;`).replace("#include <color_fragment>",`float k=floor(vK.x+.5);float fR=.88,fM=0.;
if(k>-6.5&&k<-5.5){ // tissu a motifs : bandes, rosaces, points, dans la couleur du vetement
  vec2 q=vec2(atan(vL0.x,vL0.z)*1.59,vL0.y*5.5);vec2 g=fract(q)-.5;float r=length(g),a=atan(g.y,g.x);float mo=smoothstep(.05,.0,abs(r-.27-.07*cos(a*6.)))+smoothstep(.11,.07,r);float bd=smoothstep(.42,.46,abs(fract(vL0.y*1.4)-.5));
  vec3 cl=vColor;float lu=dot(cl,vec3(.33));vec3 op=mix(vec3(.93,.88,.74),cl.gbr*.5,step(.45,lu));diffuseColor.rgb*=mix(cl,op,clamp(mo*.8+bd,0.,1.));}
else{diffuseColor.rgb*=vColor;if(k<-3.5&&k>-4.5){fR=.28;fM=.12;diffuseColor.rgb*=mix(vec3(.72,.66,.58),vec3(1.),smoothstep(.25,.75,vL0.y+hash2(floor(vL0.zy*9.))*.12));}else if(k<-4.5&&k>-5.5){fR=.06;fM=.2;}else if(k<-2.5&&k>-3.5){fR=.3;fM=.85;}}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(1.,mix(fR,fR*.45,uMouille),uFxMat);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=fM*uFxMat;`),Ei(i,null,{emis:"if(k<-6.5)totalEmissiveRadiance+=(k<-8.5?vec3(7.,6.,4.4):k<-7.5?vec3(3.2,.16,.08):vec3(8.,5.2,2.6))*uNuit;"})},t}function Pn(n,e,t=40,i=2){let s=null,r=t;for(let o of nl.near(n,e,t)){if(o.c>i)continue;let a=Oe(((n-o.ax)*o.dx+(e-o.az)*o.dz)/o.l2,0,1),c=o.ax+o.dx*a,l=o.az+o.dz*a,h=Math.hypot(c-n,l-e);h<r&&(r=h,s={x:c,z:l,d:h,s:o})}return s}function BM(n,e,t,i,s,r){let o=i.length/2,a=1e9,c=-1e9,l=0,h=0,u=0;for(let A=0;A<o;A++){let L=(A+1)%o,N=Be(i[A*2],i[A*2+1]);a=Math.min(a,N),c=Math.max(c,N),l+=i[A*2]*i[L*2+1]-i[L*2]*i[A*2+1],h+=i[A*2]/o,u+=i[A*2+1]/o}if(l=Math.abs(l)/2,uf(h,u))return;if(Yo.add(i,Math.min(...i.filter((A,L)=>!(L&1))),Math.min(...i.filter((A,L)=>L&1)),Math.max(...i.filter((A,L)=>!(L&1))),Math.max(...i.filter((A,L)=>L&1))),Pc(i),e<20&&c-a>1.4&&(c=a+1.4+(c-a-1.4)*.35),e>=20){Jr.push({k:e,p:i,g:c,cx:h,cz:u});return}let f=Math.hypot(h,u),d=f<330&&h<230,p=f<1500;t||(t=e===3?1+(l>140):e===7||e===5?1:e===6||e===4?2:e===2?1+(s()<.55)+(s()<.2):l<45||s()<(d?.3:p?.52:.72)?1:s()<.82?2:3);let x=e===2?1:e===3?2:e===4||e===6?3:e===5||e===7?4:d?5:s()<.09?6:0,g=[...zM.near(h,u,2)];x===0&&p&&s()<.13&&(x=1);let m=s()*250|0,y=x===2?[255,255,250]:d?Lt(s,[Qs[0],Qs[3],Qs[9],Qs[13],Qs[15],Qs[1]]):x===4?Lt(s,Qc):x===6?df[1]:Lt(s,Qs),_=.9+s()*.13;y=y.map(A=>Math.min(255,A*_));let v=a-1.2,w=t*3,S=c+w,T=o===4&&e!==3&&e!==4&&l<330&&t<=2&&!d&&s()<(p?.56:.74),I=!T,M=I&&e!==7?x===6?0:.55:0,b=0;for(let A=0;A<o;A++){let L=(A+1)%o,N=i[A*2],z=i[A*2+1],B=i[L*2],F=i[L*2+1],J=B-N,k=F-z,re=Math.hypot(J,k);if(re<.05)continue;b+=re;let de=[k/re,0,-J/re],ve=v-c,we=w+M,De=n.v(N,v,z,de,y,re,ve,re,v,x,m,t),$=n.v(B,v,F,de,y,0,ve,re,v,x,m,t),ue=n.v(B,S+M,F,de,y,0,we,re,v,x,m,t),Se=n.v(N,S+M,z,de,y,re,we,re,v,x,m,t);n.i.push(De,ue,$,De,Se,ue)}if(T){let A=Y=>[i[Y%4*2],i[Y%4*2+1]],L=Math.hypot(A(1)[0]-A(0)[0],A(1)[1]-A(0)[1]),N=Math.hypot(A(2)[0]-A(1)[0],A(2)[1]-A(1)[1]),z=L>=N?0:1,B=A(z),F=A(z+1),J=A(z+2),k=A(z+3),re=Math.min(L,N),de=re*(.17+s()*.1),ve=Lt(s,Qc).map(Y=>Y*(.85+s()*.2)),we=.35,De=(Y,j,oe)=>{let Ae=Math.hypot(Y[0]-j[0],Y[1]-j[1])||1;return[Y[0]+(Y[0]-j[0])/Ae*oe,Y[1]+(Y[1]-j[1])/Ae*oe]},$=De(B,F,we),ue=De(F,B,we),Se=De(J,k,we),ge=De(k,J,we),Re=[($[0]+ge[0])/2,($[1]+ge[1])/2],Ue=[(ue[0]+Se[0])/2,(ue[1]+Se[1])/2],ae=we*de/(re/2),me=De($,ge,we),X=De(ue,Se,we),ee=De(Se,ue,we),C=De(ge,$,we),he=Math.max(L,N);for(let[Y,j,oe,Ae]of[[me,X,Ue,Re],[ee,C,Re,Ue]]){let Me=Y[0]+j[0]-oe[0]-Ae[0],P=Y[1]+j[1]-oe[1]-Ae[1],E=Math.hypot(Me,P)||1,W=2*de/re,te=1/Math.hypot(1,W),le=[Me/E*W*te,te,P/E*W*te],H=n.v(Y[0],S-ae,Y[1],le,ve,0,0,1,v,11,0,0),ie=n.v(j[0],S-ae,j[1],le,ve,he,0,1,v,11,0,0),ce=n.v(oe[0],S+de,oe[1],le,ve,he,re/2,1,v,11,0,0),ye=n.v(Ae[0],S+de,Ae[1],le,ve,0,re/2,1,v,11,0,0);n.i.push(H,ce,ie,H,ye,ce,H,ie,ce,H,ce,ye)}for(let[Y,j,oe]of[[F,J,Ue],[k,B,Re]]){let Ae=Math.hypot(j[0]-Y[0],j[1]-Y[1])||1,Me=[(j[1]-Y[1])/Ae,0,-(j[0]-Y[0])/Ae],P=(Y[0]+j[0])/2,E=(Y[1]+j[1])/2,W=n.v(Y[0],S,Y[1],Me,y,Ae,w,Ae,v,0,1,0),te=n.v(j[0],S,j[1],Me,y,0,w,Ae,v,0,1,0),le=n.v(P,S+de,E,Me,y,Ae/2,w+de,Ae,v,0,1,0);n.i.push(W,le,te)}}else{let A=[];for(let F=0;F<o;F++)A.push(new _e(i[F*2],i[F*2+1]));let L=x===2?[245,245,238]:Lt(s,df),N=n.p.length/3,z=[0,1,0],B=x===4||s()<.22&&x!==2?11:10;for(let F of A)n.v(F.x,S,F.y,z,B===11?Lt(s,Qc):L,F.x,F.y,1,v,B,0,0);for(let F of Li.triangulateShape(A,[]))n.i.push(N+F[0],N+F[2],N+F[1]);if(e!==3&&e!==5&&e!==7&&l>60){let F=Math.atan2(i[3]-i[1],i[2]-i[0]),J=s()*o|0,k=et(i[J*2],h,.35),re=et(i[J*2+1],u,.35);if(s()<.24&&n.box(k,S+1,re,.7,1,.7,s()<.7?[34,34,36]:[70,120,170],v,F),s()<.3)for(let de=0;de<o&&de<8;de++)n.box(et(i[de*2],h,.03),S+M+.5,et(i[de*2+1],u,.03),.13,.6,.13,[150,145,136],v,F);l>90&&t<4&&s()<.3&&n.box(et(i[0],h,.5),S+1.25,et(i[1],u,.5),1.6,1.25,1.5,y,v,F)}}if(e!==3&&e!==5&&e!==7&&l>38&&f<4200){let A=Pn(h,u,34,3);if(A&&A.d<A.s.w/2+Math.sqrt(l)+7){let L=-1,N=.35,z=0;for(let B=0;B<o;B++){let F=(B+1)%o,J=i[F*2]-i[B*2],k=i[F*2+1]-i[B*2+1],re=Math.hypot(J,k);if(re<3.2)continue;let de=(i[B*2]+i[F*2])/2,ve=(i[B*2+1]+i[F*2+1])/2,we=A.x-de,De=A.z-ve,$=(we*k-De*J)/re/(Math.hypot(we,De)||1);$>N&&(N=$,L=B,z=re)}if(L>=0){let B=(L+1)%o,F=(i[B*2]-i[L*2])/z,J=(i[B*2+1]-i[L*2+1])/z,k=J,re=-F,de=(i[L*2]+i[B*2])/2,ve=(i[L*2+1]+i[B*2+1])/2,we=Math.atan2(J,F),De=(ue,Se,ge,Re,Ue,ae,me)=>r.box(de+F*ue+k*ge,Se,ve+J*ue+re*ge,Re,Ue,ae,me,v,we),$=s()<.5?y:Lt(s,[[70,72,74],[235,232,222],[120,84,54]]);if(t>=2&&s()<.62)for(let ue=1;ue<t;ue++){let Se=c+ue*3,ge=z*(.3+s()*.18),Re=.5+s()*.18;De(0,Se-.07,Re,ge,.09,Re,df[ue%4]),De(0,Se+.92,Re*2-.04,ge,.035,.035,$);for(let Ue of[-1,1])De(Ue*(ge-.03),Se+.48,Re,.03,.46,Re,$);if($===y)De(0,Se+.45,Re*2-.04,ge,.45,.04,$);else for(let Ue=-ge+.25;Ue<ge;Ue+=.42)De(Ue,Se+.45,Re*2-.04,.014,.45,.014,$)}else if((x===1||s()<.2)&&t<3){let ue=z*(.36+s()*.12),Se=Lt(s,Qc);De(0,c+2.72,.72,ue,.035,.74,Se);for(let ge of[-1,1])De(ge*(ue-.08),c+1.3,1.38,.035,1.42,.035,[120,112,100])}t>1&&s()<.3&&De((s()-.5)*z*.6,c+3*(t-1)+2.35,.2,.42,.27,.18,[232,232,226])}}}if(e===3){let A=0,L=1e9,N=Pn(h,u,60);for(let ve=0;ve<o;ve++){let we=N?Math.hypot(i[ve*2]-N.x,i[ve*2+1]-N.z):ve;we<L&&(L=we,A=ve)}let z=Oe(Math.sqrt(l)*.07,.75,1.5),B=et(i[A*2],h,.1),F=et(i[A*2+1],u,.1),J=Math.atan2(i[3]-i[1],i[2]-i[0]),k=w+Oe(Math.sqrt(l)*.5,5,12),re=[250,250,244],de=Lt(s,[[60,130,90],[230,225,205],[90,150,160]]);n.box(B,c+k/2,F,z,k/2,z,re,v,J),n.box(B,c+k+.12,F,z*1.35,.14,z*1.35,de,v,J),n.box(B,c+k+1.1,F,z*.66,1.05,z*.66,re,v,J);for(let ve=0;ve<5;ve++){let we=ve/5*Math.PI/2;n.box(B,c+k+2.15+Math.sin(we)*z*1.1,F,z*.82*Math.cos(we)+.03,.13*z+.06,z*.82*Math.cos(we)+.03,de,v,J+ve*.5)}n.box(B,c+k+2.6+z*1.1,F,.05,.5,.05,[200,170,70],v)}}function HM(){let n=[];for(let[l,h,u,f]of Z.pois){if(l==="q"||l==="w"||uf(u,f))continue;let d=null,p=26,x=Pn(u,f,45);for(let g of Yo.near(u,f,22)){if(g.monu)continue;let m=g.length/2;for(let y=0;y<m;y++){let _=(y+1)%m,v=g[y*2],w=g[y*2+1],S=g[_*2],T=g[_*2+1],I=Math.hypot(S-v,T-w);if(I<2.4)continue;let M=(v+S)/2,b=(w+T)/2,A=(T-w)/I,L=-(S-v)/I;if(x&&(x.x-M)*A+(x.z-b)*L<.5)continue;let N=Math.hypot(M-u,b-f)+(x?Math.hypot(x.x-M,x.z-b)*.6:0);N<p&&(p=N,d={ax:v,az:w,bx:S,bz:T,l:I,mx:M,mz:b,nx:A,nz:L})}}d&&n.push({k:l,t:h.length>26?h.slice(0,25)+"\u2026":h,...d,pr:Math.hypot(u,f)})}n.sort((l,h)=>l.pr-h.pr);let e=im(n),t=[],i=[],s=[],r=[],o={};for(let l of n){if(!l.uv)continue;let h=(l.mx|0)+","+(l.mz|0),u=o[h]=(o[h]||0)+1,f=Math.min(l.l*.94,l.a*.78),d=f/l.a,p=Math.max(Be(l.ax,l.az),Be(l.bx,l.bz))+2.72+(u-1)*.85,x=(l.bx-l.ax)/l.l,g=(l.bz-l.az)/l.l,m=.12,y=t.length/3;for(let[_,v,w,S]of[[1,-1,0,1],[-1,-1,2,1],[-1,1,2,3],[1,1,0,3]])t.push(l.mx+x*_*f/2+l.nx*m,p+v*d/2,l.mz+g*_*f/2+l.nz*m),i.push(l.uv[w],l.uv[S]),s.push(l.nx,.15,l.nz);r.push(y,y+1,y+2,y,y+2,y+3)}let a=new ut;a.setAttribute("position",new He(t,3)),a.setAttribute("uv",new He(i,2)),a.setAttribute("normal",new He(s,3)),a.setIndex(r),OM.push(n.length);let c=new Ui({map:e,side:Qt,polygonOffset:!0,polygonOffsetFactor:-1});return c.onBeforeCompile=l=>Ei(l,null,{emis:"totalEmissiveRadiance+=diffuseColor.rgb*uNuit*.35;"}),new ot(a,c)}function*Om(n){let e=new Map,t=Z.b,i=[],s=0;for(;s<t.length;){let a=s,c=t[s+2],l=t[s+3]/10,h=t[s+4]/10;s+=3+c*2;let u=Math.floor(l/Xo),f=Math.floor(h/Xo),d=u+","+f,p=e.get(d);p||e.set(d,p={d:Math.hypot((u+.5)*Xo,(f+.5)*Xo),l:[]}),p.l.push(a)}for(let a of Im(n,gt,qo,Yo,Jr))yield{p:.002,d:0};let r=[...e.values()].sort((a,c)=>a.d-c.d),o=0;for(let a=0;a<r.length;a++){let c=r[a],l=new el,h=new el,u=Ft(a*77+5);for(let f of c.l){let d=t[f+2],p=[],x=0,g=0;for(let m=0;m<d;m++)x+=t[f+3+m*2],g+=t[f+4+m*2],p.push(x/10,g/10);BM(l,t[f],t[f+1],p,u,h),++o%60===0&&(yield{p:o/Z.nb,d:Math.max(0,c.d-Xo)})}for(let[f,d]of[[l,0],[h,1]])if(f.i.length){let p=f.mesh(gt.wall);p.userData.det=d,n.add(p),qo.push(p)}}n.add(HM()),yield{p:1,d:99999}}function Bm(){let n=0;for(let[e,t,i,s]of Z.roads){let r=s.map(c=>c/10),o=[0];for(let c=2;c<r.length;c+=2)o.push(o[c/2-1]+Math.hypot(r[c]-r[c-2],r[c+1]-r[c-1]));let a={c:e,w:t,n:Z.names[i],p:r,cum:o,len:o[o.length-1],id:n++};er.push(a);for(let c=0;c<r.length;c+=2){let l=gf(r[c],r[c+1]);if((tl.get(l)||tl.set(l,[]).get(l)).push([a,c/2]),c){let h=r[c-2],u=r[c-1],f=r[c]-h,d=r[c+1]-u,p=f*f+d*d;if(p<.01)continue;let x={ax:h,az:u,dx:f,dz:d,l2:p,c:e,w:t,n:a.n,r:a,i:c/2-1};nl.add(x,Math.min(h,r[c]),Math.min(u,r[c+1]),Math.max(h,r[c]),Math.max(u,r[c+1]));let g=Math.sqrt(p);for(let m=0;m<=g;m+=2)Cc(h+f*m/g,u+d*m/g,t/2+.4,2)}}}}function as(n,e,t={}){let i=0,s=n.cum.length-1;for(e=Oe(e,0,n.len);s-i>1;){let c=i+s>>1;n.cum[c]<=e?i=c:s=c}let r=n.cum[s]-n.cum[i]||1,o=(e-n.cum[i])/r,a=n.p;return t.dx=(a[s*2]-a[i*2])/r,t.dz=(a[s*2+1]-a[i*2+1])/r,t.x=a[i*2]+(a[s*2]-a[i*2])*o,t.z=a[i*2+1]+(a[s*2+1]-a[i*2+1])*o,t}function Hm(n){let e=new Map,t=(h,u,f,d,p)=>{let x=h.p,g=x.length/2,m=[];for(let L=0;L<g;L++){if(L){let N=h.cum[L]-h.cum[L-1],z=Math.ceil(N/5);for(let B=1;B<z;B++)m.push([et(x[L*2-2],x[L*2],B/z),et(x[L*2-1],x[L*2+1],B/z)])}m.push([x[L*2],x[L*2+1]])}let y=m.length;if(y<2)return;let _=Math.floor(x[0]/900)+","+Math.floor(x[1]/900),v=e.get(_);v||e.set(_,v={p:[],c:[],l:[[],[],[],[],[],[],[]]});let w=v.l[p],S=u/2,T=Fm(d),I=(L,N,z)=>(v.p.push(L,z,N),v.c.push(T[0],T[1],T[2]),v.p.length/3-1),M,b,A;for(let L=0;L<y;L++){let N=m[Math.max(0,L-1)],z=m[Math.min(y-1,L+1)],B=z[0]-N[0],F=z[1]-N[1],J=Math.hypot(B,F)||1;B/=J,F/=J;let[k,re]=m[L],de=k+F*S,ve=re-B*S,we=k-F*S,De=re+B*S,$=I(de,ve,Be(de,ve)+f),ue=I(k,re,Be(k,re)+f+.03),Se=I(we,De,Be(we,De)+f);if(L&&w.push(M,b,$,$,b,ue,b,A,ue,ue,A,Se),M=$,b=ue,A=Se,(L===0||L===y-1)&&u>2){let ge=L?1:-1,Re=ge>0?$:Se;for(let Ue=1;Ue<=5;Ue++){let ae=Ue/5*Math.PI,me=Math.cos(ae),X=Math.sin(ae),ee=ge>0?F:-F,C=ge>0?-B:B,he=k+(ee*me+B*ge*X)*S,Y=re+(C*me+F*ge*X)*S,j=I(he,Y,Be(he,Y)+f);w.push(Re,ue,j),Re=j}}}};for(let h of er){let u=(h.id*37%17-8)*1.6,f=kM[h.c].map(d=>d+u);if(h.c===0&&h.w>5.6&&t(h,h.w+2.2,.05,[170,160,140],2),t(h,h.w,[.18,.14,.11,.08,.06][h.c],f,[5,4,3,0,1][h.c]),h.c===0&&h.w>6.5){let d={},p={};for(let x=4;x<h.len-6;x+=9){as(h,x,d),as(h,x+3,p);let g=Math.floor(h.p[0]/900)+","+Math.floor(h.p[1]/900),m=e.get(g),y=m.p.length/3,_=d.dz*.07,v=-d.dx*.07;for(let[w,S]of[[d,1],[d,-1],[p,-1],[p,1]])m.p.push(w.x+_*S,Be(w.x,w.z)+.235,w.z+v*S),m.c.push(225,220,205);m.l[6].push(y,y+1,y+2,y,y+2,y+3)}}}for(let h of e.values()){let u=new ut,f=h.p.length;u.setAttribute("position",new He(h.p,3));let d=new Int8Array(f);for(let m=1;m<f;m+=3)d[m]=127;u.setAttribute("normal",new At(d,3,!0)),u.setAttribute("color",new At(new Uint8Array(h.c),3,!0));let p=h.l.flat(),x=h.p;for(let m=0;m<p.length;m+=3){let y=p[m]*3,_=p[m+1]*3,v=p[m+2]*3;if((x[_+2]-x[y+2])*(x[v]-x[y])-(x[_]-x[y])*(x[v+2]-x[y+2])<0){let w=p[m+1];p[m+1]=p[m+2],p[m+2]=w}}u.setIndex(p);let g=new ot(u,gt.road);g.receiveShadow=!0,g.renderOrder=1,n.add(g)}let i=[],s=[],r=[],o=[[176,128,88],[98,122,66],[150,146,118],[146,138,124]].map(Fm);for(let[h,u]of Z.areas){let f=[];for(let p=0;p<u.length;p+=2)f.push(new _e(u[p]/10,u[p+1]/10));if(f.length<3)continue;let d=(p,x,g,m)=>{let y=Math.max(p.distanceTo(x),x.distanceTo(g),g.distanceTo(p));if(y>12&&m<7){if(y===p.distanceTo(x)){let v=p.clone().lerp(x,.5);d(p,v,g,m+1),d(v,x,g,m+1)}else if(y===x.distanceTo(g)){let v=x.clone().lerp(g,.5);d(p,x,v,m+1),d(p,v,g,m+1)}else{let v=p.clone().lerp(g,.5);d(p,x,v,m+1),d(v,x,g,m+1)}return}let _=i.length/3;for(let v of[p,x,g])i.push(v.x,Be(v.x,v.y)+.05,v.y),s.push(...o[h]);(x.y-p.y)*(g.x-p.x)-(x.x-p.x)*(g.y-p.y)<0?r.push(_,_+2,_+1):r.push(_,_+1,_+2)};for(let p of Li.triangulateShape(f,[]))d(f[p[0]],f[p[1]],f[p[2]],0)}let a=new ut;a.setAttribute("position",new He(i,3));let c=new Int8Array(i.length);for(let h=1;h<c.length;h+=3)c[h]=127;a.setAttribute("normal",new At(c,3,!0)),a.setAttribute("color",new At(new Uint8Array(s),3,!0)),a.setIndex(r);let l=new ot(a,gt.road);l.receiveShadow=!0,n.add(l)}function km(n){let t=Z.H,i=Z.nx,s=Z.nz,r=[[150,142,112],[122,130,78],[84,102,56],[222,204,160],[66,62,60]],o=r.map(d=>d.map(p=>p/255)),a=new Ze;for(let d=0;d<s-1;d+=30)for(let p=0;p<i-1;p+=30){let x=Math.min(30,i-1-p),g=Math.min(30,s-1-d),m=[],y=[],_=[],v=[],w=!1;for(let M=0;M<=g;M++)for(let b=0;b<=x;b++){let A=p+b,L=d+M,N=L*i+A,z=t[N];m.push(Z.x0+A*Z.cell,z,Z.z0+L*Z.cell);let B=t[L*i+Math.min(i-1,A+1)]-t[L*i+Math.max(0,A-1)],F=t[Math.min(s-1,L+1)*i+A]-t[Math.max(0,L-1)*i+A],J=Math.hypot(B,32,F);y.push(-B/J,32/J,-F/J);let k=o[Z.G[N]];z<0&&(k=[.42,.44,.36]),a.setRGB(k[0],k[1],k[2],yt),_.push(a.r,a.g,a.b)}let S=x+1;for(let M=0;M<g;M++)for(let b=0;b<x;b++){let A=(d+M)*i+p+b;if(t[A]<-1&&t[A+1]<-1&&t[A+i]<-1&&t[A+i+1]<-1)continue;w=!0;let L=M*S+b;v.push(L,L+S,L+1,L+1,L+S,L+S+1)}if(!w)continue;let T=new ut;T.setAttribute("position",new He(m,3)),T.setAttribute("normal",new He(y,3)),T.setAttribute("color",new He(_,3)),T.setIndex(v);let I=new ot(T,gt.ground);I.receiveShadow=!0,n.add(I)}let c=Z.ile,l=[],h=[],u=[];for(let d=0;d<c.nz;d++)for(let p=0;p<c.nx;p++){let x=c.bx+p*c.c,g=c.bz+d*c.c,m=c.H[d*c.nx+p],y=Math.min(x-Z.x0,Z.x1-x,g-Z.z0,Z.z1-g);y>0&&(m=Be(x,g)<0?-40:m-Math.min(70,6+y*.3)),l.push(x,m,g);let _=Oe((m-1500)/700,0,1),v=(p*7349+d*9151)%97/97;a.setRGB(et(.29,.36,_)+v*.035,et(.375,.33,_)+v*.035,et(.22,.28,_),yt),h.push(a.r,a.g,a.b)}for(let d=0;d<c.nz-1;d++)for(let p=0;p<c.nx-1;p++){let x=d*c.nx+p;l[x*3+1]<-30&&l[x*3+4]<-30&&l[(x+c.nx)*3+1]<-30&&l[(x+c.nx)*3+4]<-30||u.push(x,x+c.nx,x+1,x+1,x+c.nx,x+c.nx+1)}let f=new ut;f.setAttribute("position",new He(l,3)),f.setAttribute("color",new He(h,3)),f.setIndex(u),f.computeVertexNormals(),n.add(new ot(f,gt.solid))}var Wt,Xo,Yo,nl,gt,pf,Dm,NM,Um,FM,zm,el,Qs,Qc,df,zM,OM,Jr,qo,er,tl,gf,Fm,kM,Kr=Un(()=>{Si();ts();Bc();Xc();Vo();ff();Wt={wave:{value:0},time:{value:0},noise:{value:null}},Xo=300,Yo=new ii(32),nl=new ii(48),gt={},pf=n=>{let e=new Ze(n);return[e.r*255,e.g*255,e.b*255]},Dm=null,NM="if(uNuit>.05&&st<9.5&&vU.y>0.&&tx.a<.5&&L!=12.&&L!=3.&&L!=7.&&L!=14.&&L!=15.){float hf=h1(vec3(floor(q)+vec2(7.,3.),sd*3.1+floor(vWP.x*.02)));float gv=dot(tx.rgb,vec3(.33));float on=step(L==6.?.35:.64,hf)*smoothstep(.16,.03,gv);totalEmissiveRadiance+=mix(vec3(1.,.55,.22),vec3(.75,.9,1.),step(.9,hf))*on*uNuit*(.55+.9*fract(hf*17.));if(L==6.)totalEmissiveRadiance+=tx.rgb*vec3(1.,.72,.42)*step(.35,hf)*uNuit*.7;}",Um=n=>`if(uMouille>.02&&uRefOn>0.&&uRefY>.5){float dy=abs(vP.y-uRefY);vec4 mr=uRefM*vec4(vP.x,uRefY,vP.z,1.);vec2 ur=mr.xy/mr.w+(n1-.5)*vec2(.012,.03)+rv*.012;vec3 Vv=normalize(cameraPosition-vP);float fr=.06+.94*pow(1.-max(Vv.y,0.),4.);float kr=clamp((${n})*fr*1.15,0.,.85)*smoothstep(1.6,.3,dy)*smoothstep(130.,60.,length(vViewPosition));outgoingLight=mix(outgoingLight,min(texture2D(uRef,clamp(ur,.002,.998)).rgb,vec3(6.)),kr);}`;FM=`float k=floor(vK.x+.5),hh=vP.y-vK.y,fR=.92,fM=0.,bh=0.,al=0.;vec3 No=normalize(vNo);float plat=step(.7,abs(No.y));float u=mix(dot(vP.xz,vec2(No.z,-No.x)),vP.x,plat),v=mix(vP.y,vP.z,plat);
float n1=texture2D(uN,vec2(u,v)*.35).r,ng=texture2D(uN,vec2(u,v)*.031).g,fi=0.,cl=0.;if(k<1.5||k>5.5&&k<7.5){fi=texture2D(uN,mat2(.8,.6,-.6,.8)*vec2(u,v)*1.3).r;if(plat<.5)cl=texture2D(uN,vec2(u*.45,v*.04)).r;}vec3 c=vColor;
if(k<.5||k>6.5&&k<7.5){c*=(.86+.2*n1)*(k>6.5?.5:1.);float us=smoothstep(.52,.85,cl)*.26*(1.-plat)+(1.-smoothstep(0.,1.5,hh))*.2+smoothstep(.55,.75,ng)*.12+plat*.12;c*=mix(1.,1.-us,uFxBruit);c=mix(c,c*vec3(.96,.93,.84),ng*.5*uFxBruit);bh=fi*.004;}
else if(k<1.5){vec2 q=vec2(u*1.9,v*2.3);q.x+=.5*mod(floor(q.y),2.)+n1*.3;vec2 f=fract(q+(fi-.5)*.35)-.5;float jo=smoothstep(.5,.36,max(abs(f.x),abs(f.y))),hp=hash2(floor(q));c*=mix(.42,.7+.75*hp,jo)*(.6+.8*fi);c=mix(c,vec3(.5,.47,.42)*(.6+.6*n1),(1.-jo)*.35);c=mix(c,vec3(.16,.22,.07),smoothstep(.5,.7,ng+plat*.12)*.5*uFxBruit);bh=(jo*.6+fi*.5)*.06;}
else if(k<2.5){vec2 q=vec2(u/1.45,hh/3.6);al=hash2(floor(q)+3.7);vec2 f=abs(fract(q)-.5);float me=smoothstep(.47,.49,f.x)+smoothstep(.475,.49,f.y);float ds=1.-smoothstep(40.,120.,length(vViewPosition));c*=.55+.35*al+.3*fract(v*.11);c=mix(c,vec3(.6,.63,.65),clamp(me,0.,1.)*.7*ds);fR=mix(.09,.5,clamp(me,0.,1.)*ds);fM=.25;al*=1.-clamp(me,0.,1.);}
else if(k<3.5){float on=sin(u*30.);c*=.86+.14*on*(1.-smoothstep(15.,60.,length(vViewPosition)));float ru=smoothstep(.5,.75,n1*.5+ng*.55);c=mix(c,c*vec3(.85,.56,.4),ru*.5*uFxBruit);fR=.5;fM=.35;bh=on*.006;}
else if(k<4.5){vec2 q=vP.xz*1.75,s3=vec2(1.,1.7320508),a=mod(q,s3)-s3*.5,b=mod(q-s3*.5,s3)-s3*.5,g=dot(a,a)<dot(b,b)?a:b,id=q-g;vec2 ag=abs(g);float e=.5-max(ag.x,dot(ag,vec2(.5,.8660254)));float ds=length(vViewPosition),jo=mix(smoothstep(.0,.05,e),.88,smoothstep(12.,35.,ds));c*=(.72+.34*hash2(floor(id*4.+.5)))*(.78+.4*n1)*mix(.42,1.,jo);bh=jo*.012;fR=mix(.85,.3,uMouille);}
else if(k<5.5){vec2 q=vec2(u/.95,(hh+floor(u/.95)*.7)/2.1);float hp=hash2(floor(q));vec2 f=abs(fract(q)-.5);c=hp<.26?vec3(.05,.17,.5):hp<.42?vec3(.6,.62,.6):hp<.56?vec3(.62,.33,.05):hp<.7?vec3(.38,.05,.035):hp<.85?vec3(.2,.4,.55):vec3(.09,.1,.12);c*=1.-.6*max(smoothstep(.45,.49,f.x),smoothstep(.47,.49,f.y));fR=.35;}
else if(k<6.5){c*=.72+.34*n1+.2*(ng-.4);c*=mix(1.,1.-smoothstep(.5,.85,cl)*.34*(1.-plat)-smoothstep(.55,.72,ng)*.16,uFxBruit);bh=fi*.006;fR=mix(.9,.35,uMouille*plat);}
else if(k<8.5){c*=.9+.14*n1;fR=.38;fM=.05;}
else{c*=.7+.5*n1;fR=.05;fM=.1;}
diffuseColor.rgb*=c;`,zm=`attribute vec2 iW;
void tourne(inout vec3 p,inout vec3 n,float y,float a){float c=cos(a),s=sin(a);p.y-=y;p.yz=vec2(p.y*c+p.z*s,p.z*c-p.y*s);n.yz=vec2(n.y*c+n.z*s,n.z*c-n.y*s);p.y+=y;}
void marcher(inout vec3 p,inout vec3 n){if(uv.y<9.)return;float m=floor(uv.y-9.5),s=sin(iW.x),a=iW.y;
 if(m>4.5&&m<6.5){float d=m<5.5?1.:-1.;tourne(p,n,.47,-max(0.,cos(iW.x)*d*-1.)*a*1.7);tourne(p,n,.88,s*d*a);}
 else if(m>.5&&m<2.5)tourne(p,n,.88,s*(m<1.5?1.:-1.)*a);
 else if(m>2.5&&m<4.5)tourne(p,n,1.38,-s*(m<3.5?1.:-1.)*a*.75);
 else if(m>6.5){float k=max(0.,.95-p.y);p.z+=s*sign(p.x+.001)*k*k*a*.42*smoothstep(0.,.12,abs(p.x));p.x+=cos(iW.x*2.)*k*.012;}}`;el=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.s=[],this.i=[]}v(e,t,i,s,r,o,a,c,l,h,u,f){return this.p.push(e,t,i),this.n.push(s[0]*127,s[1]*127,s[2]*127),this.c.push(r[0],r[1],r[2]),this.u.push(o,a,c,l),this.s.push(h,u,f,0),this.p.length/3-1}quad(e,t,i,s){this.i.push(e,t,i,e,i,s)}mesh(e){let t=new ut;t.setAttribute("position",new He(this.p,3)),t.setAttribute("normal",new At(new Int8Array(this.n),3,!0)),t.setAttribute("color",new At(new Uint8Array(this.c),3,!0)),t.setAttribute("aU",new He(this.u,4)),t.setAttribute("aS",new At(new Uint8Array(this.s),4)),t.setIndex(this.i),t.computeBoundingSphere();let i=new ot(t,e);return i.castShadow=i.receiveShadow=!0,i.matrixAutoUpdate=!1,i}box(e,t,i,s,r,o,a,c,l=0){let h=Math.cos(l),u=Math.sin(l);for(let[f,d,p]of[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0]]){let x=d?[1,0,0]:[p,0,-f],g=d?[0,0,-1]:[0,1,0],m=[];for(let[y,_]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let v=(f+x[0]*y+g[0]*_)*s,w=(d+x[1]*y+g[1]*_)*r,S=(p+x[2]*y+g[2]*_)*o;m.push(this.v(e+v*h-S*u,t+w,i+v*u+S*h,[f*h-p*u,d,f*u+p*h],a,0,0,1,c,16,0,0))}this.quad(...m)}}},Qs=["#f2ead8","#efe0bd","#e9cfa0","#f3f1ea","#dfe7df","#cfe0e4","#a9cfd2","#f0c9ae","#e8b394","#d9d3c5","#f4e3a4","#c9d9b6","#b9c9dc","#e7d6cf","#d8a98c","#ffffff"].map(pf),Qc=["#c4c6c4","#d6d7d2","#b98a6c","#a87457","#94604a","#c8c3b8","#a5b3b8","#6796ae","#b85a48","#79a083","#c9a88a","#d0d2ce"].map(pf),df=["#e2dccf","#d3cdc0","#efeae0","#c6c1b6"].map(pf),zM=new ii(40),OM=[];Jr=[],qo=[];er=[],tl=new Map,gf=(n,e)=>Math.round(n*2)+","+Math.round(e*2);Fm=n=>n.map(e=>255*Math.pow(Oe(e,0,255)/255,2.2)),kM=[[112,112,114],[138,130,118],[160,143,120],[165,133,98],[172,162,146]]});function Gm(){let n=tm(),e=()=>({uC:tr(n),uT:Wt.time,uS:{value:Ps},uZ:ct.Z,uM:ct.M,uH:ct.H,uSc:ct.S,uG:ct.G,uNt:Fe.nuit,uGr:ct.gris,uDi:ct.disque}),t=s=>{let r=new ot(new On(1,24,16),new en({side:Mn,depthWrite:!1,fog:!1,uniforms:e(),vertexShader:WM,fragmentShader:GM(s)}));return r.frustumCulled=!1,r.renderOrder=-10,r},i=t(!1);return i.userData.env=t(!0),i}function Wm(){let n=new Uint16Array(Z.nx*Z.nz);for(let s=0;s<n.length;s++)n[s]=wp.toHalfFloat(Z.H[s]);let e=new Xn(n,Z.nx,Z.nz,Js,Yn);e.minFilter=e.magFilter=kt,e.needsUpdate=!0;let t=new en({uniforms:{uN:Wt.noise,uT:Wt.time,uD:tr(e),uS:{value:Ps},uH:ct.H,uM:ct.M,uSc:ct.S,uJ:ct.jour,uGr:ct.gris,uAir:Fe.air,uNt:Fe.nuit,uRef:Fe.ref,uRefM:Fe.refM,uRefY:Fe.refY,uRefOn:Fe.refOn,uB:{value:new dt(Z.x0-8,Z.z0-8,Z.nx*Z.cell,Z.nz*Z.cell)}},vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 p;uniform sampler2D uN,uD,uRef;uniform float uT,uJ,uGr,uAir,uNt,uRefY,uRefOn;uniform mat4 uRefM;uniform vec3 uS,uH,uM,uSc;uniform vec4 uB;void main(){vec3 v=cameraPosition-p;float D=length(v);v/=D;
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
}`}),i=new ot(new An(1,1).rotateX(-Math.PI/2),t);return i.scale.set(9e4,1,9e4),i.frustumCulled=!1,i}function Xm({renderer:n,scene:e,camera:t,sun:i,hemi:s,ciel:r}){let o=9,a=0,c=0,l=150+Math.random()*200,h=0,u=9,f=!0,d=new Nr(n),p=new ws;p.add(r.userData.env);let x=(H,ie,ce,ye)=>H.set(et(ie[0],ce[0],ye),et(ie[1],ce[1],ye),et(ie[2],ce[2],ye)),g={sunI:3.5,hemiI:1.8,expo:1},m=new D,y=new D,_=new D;function v(H){if(H<5.6||H>18.4)return Ps.set(.42,.72,.38).normalize();let ce=(Oe(H,6,18.1)-6)/12*Math.PI;return Ps.set(Math.cos(ce),Math.max(.045,Math.sin(ce)*.95),.38).normalize()}function w(H){let ie=0;for(;ie<il.length-2&&il[ie+1][0]<=H;)ie++;let ce=il[ie],ye=il[ie+1],Ye=Oe((H-ce[0])/(ye[0]-ce[0]),0,1),xe=nt=>et(ce[nt],ye[nt],Ye),Ee=a;x(ct.Z.value,ce[1],ye[1],Ye),x(ct.M.value,ce[2],ye[2],Ye),x(ct.H.value,ce[3],ye[3],Ye),x(ct.S.value,ce[4],ye[4],Ye);let Ne=xe(5);x(m,ce[6],ye[6],Ye),x(y,ce[7],ye[7],Ye);let ze=ct.M.value.dot(_.set(.25,.55,.2))*.55+ct.H.value.dot(_)*.35;_.set(ze*.94,ze,ze*1.05),ct.Z.value.lerp(_,Ee*.85),ct.M.value.lerp(_,Ee*.8),ct.H.value.lerp(_,Ee*.75),g.sunI=Ne*(1-Ee*.86),g.hemiI=xe(8)*(1+Ee*.12),g.expo=xe(9),Fe.nuit.value=Oe(xe(10)+Ee*.18,0,1),Fe.air.value=xe(11)+Ee*.0011,ct.gris.value=Ee,ct.jour.value=Oe(m.y*xe(8)/1.12,.03,.8)*(1-.78*Oe(xe(10),0,1)),i.color.setRGB(ct.S.value.x,ct.S.value.y,ct.S.value.z),i.intensity=g.sunI,s.color.setRGB(m.x,m.y,m.z),s.groundColor.setRGB(y.x,y.y,y.z),s.intensity=g.hemiI;let Ie=Oe(Ne/3.9,0,1);ct.S.value.multiplyScalar(Ie*3*(1-Ee*.8)),Fe.sunC.value.copy(ct.S.value).multiplyScalar(.5),ct.G.value.set(y.x,y.y,y.z).multiplyScalar(g.hemiI*.2),e.fog.color.setRGB(ct.H.value.x,ct.H.value.y,ct.H.value.z),n.toneMappingExposure=g.expo}let S=[[0,0],[5.7,0],[6.5,0],[8.5,0],[13,0],[16.9,0],[17.8,0],[18.5,0],[13,1],[21,1]],T=[];function I(){let H=o,ie=a;for(let[ce,ye]of S)a=ye,v(ce),w(ce),T.push(d.fromScene(p,0,.1,10).texture);a=ie,o=H,v(H),w(H),d.dispose()}function M(){if(!je.matiere||!T.length){e.environment=null;return}let H=0,ie=1e9;S.forEach(([ce,ye],Ye)=>{let xe=Math.abs(ce-o);xe=Math.min(xe,24-xe)+Math.abs(ye-(a>.5?1:0))*30,xe<ie&&(ie=xe,H=Ye)}),e.environment=T[H]}let b=1400,A=new Float32Array(b*6),L=Ft(12);for(let H=0;H<b;H++){let ie=L()*24,ce=L()*14,ye=L()*24;A.set([ie,ce,ye,ie,ce,ye],H*6)}let N=new Float32Array(b*2);for(let H=0;H<b;H++)N[H*2+1]=1;let z=new ut;z.setAttribute("position",new At(A,3)),z.setAttribute("e",new At(N,1));let B=new zr(z,new en({transparent:!0,depthWrite:!1,uniforms:{uT:Wt.time,uP:Fe.pluie,uH:ct.H,uSc:ct.S},vertexShader:"attribute float e;uniform float uT,uP;varying float vA;void main(){vec3 b=vec3(24.,14.,24.);vec3 q=position;q.y-=uT*(11.+fract(position.x*7.)*4.);q.x+=uT*1.6;vec3 o=cameraPosition-b*.5;q=o+mod(q-o,b);vA=(1.-e)*uP*smoothstep(12.,6.,length(q.xz-cameraPosition.xz));q+=vec3(-.09,.62,0.)*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:`uniform vec3 uH;varying float vA;void main(){gl_FragColor=vec4(uH*1.2+.06,vA*.5);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));B.frustumCulled=!1,B.visible=!1,B.renderOrder=6,e.add(B);let F=220,J=new Float32Array(F*3),k=new Float32Array(F*4),re=new Float32Array(F),de=[];for(let H=0;H<F;H++)de.push({t:9,d:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,s:1,g:0,c:[1,1,1],a:0});let ve=0,we=new ut;we.setAttribute("position",new At(J,3)),we.setAttribute("c",new At(k,4)),we.setAttribute("s",new At(re,1));let De=new Ao(we,new en({transparent:!0,depthWrite:!1,uniforms:{uH:ct.H,uS:ct.S,uE:tr(800),uJ:ct.jour},vertexShader:"attribute vec4 c;attribute float s;uniform float uE;varying vec4 vC;void main(){vC=c;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(uE*s/max(.4,-m.z),220.);vC.a*=smoothstep(.5,2.,-m.z);}",fragmentShader:`uniform vec3 uH,uS;uniform float uJ;varying vec4 vC;void main(){vec2 q=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(q));gl_FragColor=vec4(vC.rgb*(uH*.7+uS*.22+.02),vC.a*a*a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));De.frustumCulled=!1,De.renderOrder=5,e.add(De);let $=(H,ie,ce,ye,Ye,xe,Ee,Ne,ze,Ie,nt)=>{let Ke=de[ve=(ve+1)%F];Object.assign(Ke,{t:0,d:Ee,x:H,y:ie,z:ce,vx:ye,vy:Ye,vz:xe,s:Ne,g:ze,c:Ie,a:nt})},ue=14,Se=new Br;Se.setAttribute("position",new He([0,0,.32,-.95,0,-.05,0,0,-.2,0,0,.32,0,0,-.2,.95,0,-.05,0,.03,.42,-.07,0,-.1,.07,0,-.1,0,.02,-.1,-.12,0,-.45,.12,0,-.45],3));let ge=new vi(new Float32Array(ue*4),4),Re=new vi(new Float32Array(ue),1);Se.setAttribute("b",ge),Se.setAttribute("ca",Re),Se.instanceCount=ue;let Ue=new ot(Se,new en({side:Qt,uniforms:{uT:Wt.time,uH:ct.H,uJ:ct.jour,uAir:Fe.air},vertexShader:"attribute vec4 b;attribute float ca;uniform float uT;varying float vD,vB;void main(){vec3 q=position;float ph=uT*(6.+fract(ca*9.)*3.)+ca*20.;float bat=sin(ph)*.6*smoothstep(-.6,.5,sin(uT*.6+ca*9.))+.12;q.y+=abs(q.x)*bat;q.x*=1.-abs(bat)*.25;vB=abs(q.x);float C=cos(b.w),S=sin(b.w);q=vec3(q.x*C+q.z*S,q.y,-q.x*S+q.z*C)*.62;vec4 m=viewMatrix*vec4(b.xyz+q,1.);vD=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 uH;uniform float uJ,uAir;varying float vD,vB;void main(){gl_FragColor=vec4(mix(mix(vec3(.05,.045,.045),vec3(.11),vB)*max(uJ,.1),uH,1.-exp(-vD*uAir*3.)),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));Ue.frustumCulled=!1,e.add(Ue);let ae=Array.from({length:ue},(H,ie)=>({r:14+L()*45,h:13+L()*22,w:(.12+L()*.14)*(L()<.5?-1:1),p:L()*7,cx:(L()-.5)*70,cz:(L()-.5)*70})),me=null,X=0,ee=null,C=new ii(64),he=null;function Y(H){for(let ce of H)C.add(ce,ce[0],ce[2],ce[0],ce[2]);let ie=new ut;ie.setAttribute("position",new He(H.flatMap(ce=>[ce[0],ce[1],ce[2]]),3)),ee=new Ao(ie,new en({transparent:!0,depthWrite:!1,blending:yo,uniforms:{uNt:Fe.nuit,uE:tr(800),uAir:Fe.air},vertexShader:"uniform float uE,uAir;varying float vA;void main(){vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uE*1.5/max(1.,-m.z),2.2,90.);vA=exp(m.z*uAir*1.5)*mix(.75,1.,smoothstep(300.,30.,-m.z));}",fragmentShader:`uniform float uNt;varying float vA;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);gl_FragColor=vec4(vec3(1.,.62,.28)*(smoothstep(.5,0.,d)*smoothstep(.5,0.,d)*.55+smoothstep(.12,.03,d)*2.6)*uNt*vA,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),ee.frustumCulled=!1,ee.renderOrder=4,e.add(ee)}function j(H){let ie=document.createElement("canvas");ie.width=64,ie.height=128;let ce=ie.getContext("2d");for(let xe of[20,44]){let Ee=ce.createRadialGradient(xe,108,2,xe,80,58);Ee.addColorStop(0,"rgba(255,240,205,.95)"),Ee.addColorStop(.5,"rgba(255,225,170,.28)"),Ee.addColorStop(1,"rgba(255,225,170,0)"),ce.fillStyle=Ee,ce.fillRect(0,0,64,128)}let ye=new yi(ie);ye.colorSpace=yt;let Ye=new xi({map:ye,transparent:!0,depthWrite:!1,blending:yo,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-16});he=new _i(new An(4.6,11).rotateX(-Math.PI/2).rotateY(Math.PI).translate(0,.12,7),Ye,H),he.frustumCulled=!1,he.renderOrder=3,he.count=0,e.add(he)}let oe=0,Ae=0,Me=[],P=[],E=0,W=new Je;function te(H,{S:ie,traffic:ce,stalls:ye,h:Ye,onSlope:xe}){let Ee=ie.mode==="ride";if(je.moment==="cycle")Ee&&(o=(o+H*24/VM*(o>19||o<5?2:1))%24);else{let U=Vm[je.moment]-o;f?o=Vm[je.moment]:(U>12&&(U-=24),U<-12&&(U+=24),o=(o+Oe(U,-H*3,H*3)+24)%24)}je.pluie&&Ee?(l-=H,l<=0&&(c=c?0:1,l=c?55+Math.random()*50:260+Math.random()*260)):!je.pluie&&!le&&(c=0),le&&(le-=H,c=1,le<=0&&(le=0,c=0)),a+=Oe(c-a,-H/14,H/9),h+=Oe((a>.4?1:0)-h,-H/70,H/12),Fe.pluie.value=Ts(.35,.9,a),Fe.mouille.value=h,B.visible=Ee&&Fe.pluie.value>.01,(f||Math.abs(o-u)>.035)&&(u=o,v(o),te.pas=!0),w(o),ie.mode!=="load"&&M(),f=!1,Fe.temps.value=ie.t%1e3;let Ne=ie.x,ze=ie.z,Ie=n.getDrawingBufferSize(new _e).y/(2*Math.tan(t.fov*Math.PI/360));De.material.uniforms.uE.value=Ie,ee&&(ee.material.uniforms.uE.value=Ie,ee.visible=Fe.nuit.value>.03);let nt=Fe.nuit.value;if(nt>.02&&(oe-=H)<=0&&ee){oe=.2;let U=Ne+Math.sin(ie.a)*10,pe=ze+Math.cos(ie.a)*10,q=[...C.near(U,pe,64)].map(be=>[Math.hypot(be[0]-U,be[2]-pe),be]).sort((be,Ce)=>be[0]-Ce[0]),fe=q[6]?q[6][0]:64;for(let be=0;be<6;be++){let Ce=Fe.lampes.value[be];q[be]?Ce.set(q[be][1][0],q[be][1][1]-.15,q[be][1][2],5.5*Ts(fe+.1,fe-14,q[be][0])||0):Ce.set(0,-999,0,0)}}if(Ee?(Fe.phare.value.set(Ne+Math.sin(ie.a)*.75,ie.y+1,ze+Math.cos(ie.a)*.75),Fe.phareD.value.set(Math.sin(ie.a-ie.st*.3),-.13+Math.sin(ie.pitch),Math.cos(ie.a-ie.st*.3)).normalize()):Fe.phare.value.y=-999,he){let U=0;if(nt>.25&&Ye<200)for(let pe of ce.cars)pe.R&&Math.hypot(pe.x-Ne,pe.z-ze)<130&&U<he.instanceMatrix.count&&he.setMatrixAt(U++,xe(pe.x,pe.z,pe.a,.1));he.count=U,he.instanceMatrix.needsUpdate=!0,he.material.color.setScalar(nt*1.3)}let Ke=je.particules;if(De.visible=Ke,Ue.visible=Ke&&Ye<400&&a<.5,!Ke)return;if((Ae-=H)<=0&&(Ae=1.2,Me=[],P=[],Ee)){for(let U=0;U<6.28;U+=.2)for(let pe of[8,18,30,44]){let q=Ne+Math.cos(U)*pe,fe=ze+Math.sin(U)*pe,be=Be(q,fe);be<.35&&be>-.5&&Me.push([q,fe])}if(ye){let U=0;for(let pe of ye.h.near(Ne,ze,70))++U%9===0&&P.length<4&&P.push(pe)}}if(Ee){let U=Math.abs(ie.v);if((ie.off||ie.road&&ie.road.s.c>=3)&&U>2&&h<.3&&Math.random()<H*U*3&&$(Ne-Math.sin(ie.a)*.6+(Math.random()-.5)*.3,ie.y+.05,ze-Math.cos(ie.a)*.6,(Math.random()-.5)*.7,.35+Math.random()*.4,(Math.random()-.5)*.7,1.6,.35,1.1,[.95,.78,.58],.28),h>.5&&U>3&&Math.random()<H*U*4&&$(Ne+Math.sin(ie.a)*.6,ie.y+.05,ze+Math.cos(ie.a)*.6,(Math.random()-.5)*1.8,1+Math.random(),(Math.random()-.5)*1.8,.5,.1,.2,[1,1.05,1.1],.4),Me.length&&Math.random()<H*7){let[q,fe]=Me[Math.random()*Me.length|0];for(let be=0;be<4;be++)$(q+Math.random()*2-1,.15,fe+Math.random()*2-1,Math.random()-.5,1.1+Math.random()*1.5,Math.random()-.5,1.3,.4,.9,[1.2,1.25,1.3],.35)}for(let q of P)Math.random()<H*3.2&&$(q[0]+.5,q[1]+1.1,q[2]+.3,.25+Math.random()*.2,.75+Math.random()*.3,Math.random()*.2-.1,4.2,.28,.75,[.8,.8,.84],.17)}for(let U=0;U<F;U++){let pe=de[U];pe.t+=H;let q=pe.t/pe.d;if(q>=1){k[U*4+3]=0,re[U]=0;continue}pe.x+=(pe.vx+.25)*H,pe.z+=pe.vz*H,pe.y+=pe.vy*H,pe.d<1.5&&(pe.vy-=(pe.d<1?6:2.2)*H),J[U*3]=pe.x,J[U*3+1]=pe.y,J[U*3+2]=pe.z,re[U]=pe.s+pe.g*q,k[U*4]=pe.c[0],k[U*4+1]=pe.c[1],k[U*4+2]=pe.c[2],k[U*4+3]=pe.a*Math.min(1,q*6)*(1-q)}we.attributes.position.needsUpdate=we.attributes.c.needsUpdate=we.attributes.s.needsUpdate=!0,(me===null||Math.hypot(me-Ne,X-ze)>170)&&(me=Ne,X=ze),me=et(me,Ne,H*.05),X=et(X,ze,H*.05);let wt=Math.max(0,Be(me,X));ae.forEach((U,pe)=>{let q=U.p+ie.t*U.w,fe=me+U.cx+Math.cos(q)*U.r,be=X+U.cz+Math.sin(q)*U.r;ge.setXYZW(pe,fe,wt+U.h+Math.sin(ie.t*.3+pe)*2,be,Math.atan2(-Math.sin(q)*U.w,Math.cos(q)*U.w)),Re.setX(pe,U.p/7)}),ge.needsUpdate=Re.needsUpdate=!0}let le=0;return{update:te,preparer:I,poserLampes:Y,creerFaisceaux:j,pleuvoir:()=>{le=75},cacher:[B,De,Ue],get heure(){return o},set heure(H){o=H},regler:(H,ie,ce)=>{o=H,ie!==void 0&&(a=ie,c=ie>.5?1:0,h=ce??ie,ie>.5?le=1e6:le=0)},get pluie(){return a}}}var Ps,tr,$o,ct,il,Vm,VM,GM,WM,qm=Un(()=>{Si();ts();Kr();Bc();Vo();Ps=new D(-.62,.6,.36).normalize(),tr=n=>({value:n}),$o=(n=0,e=0,t=0)=>({value:new D(n,e,t)}),ct={Z:$o(),M:$o(),H:$o(),S:$o(),G:$o(),jour:tr(1),gris:tr(0),disque:tr(1)},il=[[0,[.005,.009,.026],[.01,.018,.045],[.022,.032,.058],[.55,.68,1],.75,[.34,.44,.8],[.2,.21,.28],1,1.32,1,1e-4],[4.9,[.006,.012,.034],[.014,.022,.055],[.035,.04,.07],[.55,.68,1],.65,[.34,.44,.8],[.2,.21,.28],1,1.32,1,12e-5],[5.6,[.03,.06,.17],[.17,.18,.3],[.56,.33,.26],[1,.45,.25],0,[.5,.52,.78],[.26,.22,.22],.9,1.18,.7,16e-5],[6.4,[.06,.15,.4],[.33,.42,.56],[.9,.62,.42],[1,.56,.3],2.2,[.62,.7,.92],[.42,.34,.27],1.25,1.06,.08,17e-5],[8,[.08,.23,.53],[.3,.53,.77],[.64,.69,.7],[1,.8,.58],3.9,[.7,.82,.98],[.56,.48,.38],1.25,1.05,0,1e-4],[11,[.085,.25,.56],[.3,.56,.8],[.54,.65,.72],[1,.9,.75],4.3,[.7,.83,.98],[.6,.52,.4],1.35,1.02,0,7e-5],[15,[.085,.25,.56],[.3,.56,.8],[.55,.65,.715],[1,.84,.62],4.2,[.7,.83,.98],[.6,.52,.4],1.35,1.04,0,7e-5],[16.8,[.07,.2,.46],[.4,.5,.61],[.9,.7,.48],[1,.66,.36],3.9,[.7,.74,.9],[.56,.44,.32],1.2,1.08,0,11e-5],[17.7,[.05,.11,.3],[.5,.36,.37],[1.02,.5,.23],[1,.44,.18],2.5,[.68,.6,.76],[.46,.32,.25],1.15,1.1,.18,15e-5],[18.4,[.022,.045,.14],[.24,.15,.24],[.56,.24,.19],[1,.32,.14],0,[.48,.44,.74],[.24,.19,.21],.85,1.2,.72,15e-5],[19.3,[.006,.012,.034],[.014,.022,.055],[.04,.04,.075],[.55,.68,1],.65,[.34,.44,.8],[.2,.21,.28],1,1.32,1,11e-5],[24,[.005,.009,.026],[.01,.018,.045],[.022,.032,.058],[.55,.68,1],.75,[.34,.44,.8],[.2,.21,.28],1,1.32,1,1e-4]],Vm={matin:7.2,jour:14.6,coucher:17.55,nuit:21},VM=1440,GM=n=>`varying vec3 d;uniform sampler2D uC;uniform float uT,uNt,uGr,uDi;uniform vec3 uS,uZ,uM,uH,uSc,uG;
float hs(vec3 p){p=fract(p*vec3(.1031,.1137,.0973));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
void main(){vec3 n=normalize(d);float h=max(n.y,0.);float s=max(dot(n,uS),0.);
vec3 hz=mix(uH,uH*vec3(1.25,.95,.8)+uSc*.04,pow(max(dot(normalize(vec3(n.x,0.,n.z)),normalize(vec3(uS.x,0.,uS.z))),0.),3.)*smoothstep(.75,.1,uS.y)*(1.-uNt));
vec3 c=mix(hz,uM,smoothstep(0.,.24,h));c=mix(c,uZ,smoothstep(.14,.9,h));
c+=uSc*(pow(s,7.)*.05+pow(s,60.)*.12)*(1.-uGr);
${n?"":`c+=uSc*mix(smoothstep(.99935,.9997,s)*12.,smoothstep(.99965,.9998,s)*5.,uNt)*uDi*(1.-uGr);
if(uNt>.05&&n.y>.02){vec3 q=n*170.,i=floor(q);float r=hs(i);vec3 o=fract(q)-.5;c+=vec3(.8,.9,1.)*step(.985,r)*smoothstep(.32,.0,length(o))*(.5+.5*sin(uT*2.+r*900.))*uNt*uNt*(1.-uGr)*smoothstep(.02,.25,n.y)*1.3;}`}
if(n.y>.015){vec2 q=n.xz/(n.y+.16);float a=texture2D(uC,q*.13+uT*.0009).a,b=texture2D(uC,q*.31-uT*.0006).a,e=texture2D(uC,(q+uS.xz*.12)*.13+uT*.0009).a;
 float k=smoothstep(mix(.25,-.35,uGr),mix(.95,.3,uGr),a*.75+b*.4)*smoothstep(.015,.16,n.y)*mix(.88,.97,uGr);
 float li=clamp(1.05-a*.55+(a-e)*.9+pow(s,4.)*.35,0.,1.);
 vec3 amb=mix(uM,uH,.5)*.9,lum=amb*.75+uSc*.26;vec3 nu=mix(amb*.78,lum,li);nu=mix(nu,amb*mix(.75,1.02,li),uGr);nu+=uSc*pow(s,12.)*.3*(1.-k)*(1.-uGr);c=mix(c,nu,k);}
${n?"c=mix(uG,c,smoothstep(-.1,.02,n.y));":""}
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,WM="varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}"});function Zm(n){let e=rl.find(t=>t.id===n);e&&(qt={...qt,id:e.id,nom:e.court||e.nom,lat:e.lat,lon:e.lon,tz:e.tz,methode:qt.choisi&&qt.methodeChoisie?qt.methode:e.m,geo:!1,choisi:!0},ol())}function Jm(n,e){let t="UTC";try{t=Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{}qt={...qt,id:"geo",nom:"ta position",lat:Math.round(n*100)/100,lon:Math.round(e*100)/100,tz:t,methode:qt.methodeChoisie?qt.methode:Math.abs(n)>35?"12":"18",geo:!0,choisi:!0},ol()}function Km(n){nr[n]&&(qt.methode=n,qt.methodeChoisie=!0,ol())}function jm(n,e){n in qt.adj&&(qt.adj[n]=Math.max(-30,Math.min(30,qt.adj[n]+e)),ol())}function $M(n){let e=n-2451545,t=Zo(357.529+.98560028*e,360),i=Zo(280.459+.98564736*e,360),s=Zo(i+1.915*Math.sin(Ti(t))+.02*Math.sin(Ti(2*t)),360),r=23.439-36e-8*e,o=Zo(sl(Math.atan2(Math.cos(Ti(r))*Math.sin(Ti(s)),Math.cos(Ti(s))))/15,24);return{dec:sl(Math.asin(Math.sin(Ti(r))*Math.sin(Ti(s)))),eqt:i/15-o}}function vf(n,e){let t=Ym[n]||(Ym[n]=new Intl.DateTimeFormat("en-US",{timeZone:n,hourCycle:"h23",weekday:"short",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})),i={};for(let s of t.formatToParts(new Date(e)))i[s.type]=s.value;return i}function ZM(n,e){let t=vf(n,e);return Math.round((Date.UTC(+t.year,+t.month-1,+t.day,+t.hour%24,+t.minute,+t.second)-Math.floor(e/1e3)*1e3)/6e4)}function JM(n,e,t,i,s){let r=nr[i.methode]||nr[18],o=i.lat,a=n,c=e;c<=2&&(a--,c+=12);let l=Math.floor(a/100),h=2-l+Math.floor(l/4),u=Math.floor(365.25*(a+4716))+Math.floor(30.6001*(c+1))+t+h-1524.5-i.lon/360,f=S=>$M(u+S/24),d=Zo(12-f(12).eqt,24)+s-i.lon/15,p=(S,T)=>{let I=Ti(f(T).dec),M=Ti(o);return sl(Math.acos((-Math.sin(Ti(S))-Math.sin(I)*Math.sin(M))/(Math.cos(I)*Math.cos(M))))/15},x=S=>{let T=f(S).dec,I=-sl(Math.atan(1/(1+Math.tan(Ti(Math.abs(o-T))))));return p(I,S)},g=d-p(.833,6),m=d+p(.833,18),y=d-p(r.f,5),_=d+p(r.i,19.5),v=24-(m-g);(!isFinite(y)||g-y>r.f/60*v)&&(y=g-r.f/60*v),(!isFinite(_)||_-m>r.i/60*v)&&(_=m+r.i/60*v);let w=i.adj||{};return{fajr:y+(w.fajr||0)/60,dhuhr:d+(1+(w.dhuhr||0))/60,asr:d+x(15.5)+(w.asr||0)/60,maghrib:m+(1+(w.maghrib||0))/60,isha:_+(w.isha||0)/60,lever:g,coucher:m}}function Qm(n=Date.now(),e=qt){let t=[];for(let i of[-1,0,1]){let s=vf(e.tz,n+i*864e5),r=+s.year,o=+s.month,a=+s.day,c=s.weekday==="Fri",l=ZM(e.tz,Date.UTC(r,o-1,a,12)),h=JM(r,o,a,e,l/60),u=Date.UTC(r,o-1,a)-l*6e4;for(let f in jr){let d=u+Math.round(h[f]*60)*6e4,p=f==="dhuhr"&&c?qM:XM[f];t.push({n:f,nom:f==="dhuhr"&&c?"Jumu\u2019a":jr[f],debut:d,fin:d+p*6e4})}}return t.sort((i,s)=>i.debut-s.debut)}function e0(n=Date.now(),e=qt){if(!e.choisi)return null;for(let t of Qm(n,e)){if(n>=t.debut&&n<t.fin)return{ferme:t};if(n>=t.debut-YM*6e4&&n<t.debut)return{bientot:t}}return null}var jr,rl,nr,XM,qM,YM,$m,xf,qt,ol,Jo,Ko,Ti,sl,Zo,Ym,t0,Qr,_f=Un(()=>{jr={fajr:"Fajr",dhuhr:"Dhuhr",asr:"Asr",maghrib:"Maghrib",isha:"Isha"},rl=[{id:"moroni",nom:"Moroni",lat:-11.7037,lon:43.2516,tz:"Indian/Comoro",m:"18"},{id:"mutsamudu",nom:"Mutsamudu",lat:-12.1675,lon:44.3994,tz:"Indian/Comoro",m:"18"},{id:"fomboni",nom:"Fomboni",lat:-12.28,lon:43.7425,tz:"Indian/Comoro",m:"18"},{id:"mamoudzou",nom:"Mamoudzou",lat:-12.7806,lon:45.2278,tz:"Indian/Mayotte",m:"18"},{id:"reunion",nom:"La R\xE9union (Saint-Denis)",court:"La R\xE9union",lat:-20.8823,lon:55.4504,tz:"Indian/Reunion",m:"18"},{id:"toulouse",nom:"Toulouse",lat:43.6047,lon:1.4442,tz:"Europe/Paris",m:"12"},{id:"marseille",nom:"Marseille",lat:43.2965,lon:5.3698,tz:"Europe/Paris",m:"12"},{id:"lyon",nom:"Lyon",lat:45.764,lon:4.8357,tz:"Europe/Paris",m:"12"},{id:"paris",nom:"Paris",lat:48.8566,lon:2.3522,tz:"Europe/Paris",m:"12"},{id:"dunkerque",nom:"Dunkerque",lat:51.0343,lon:2.3768,tz:"Europe/Paris",m:"12"}],nr={18:{f:18,i:17,nom:"18\xB0 / 17\xB0",info:"Ligue islamique mondiale, courant aux Comores"},15:{f:15,i:15,nom:"15\xB0 / 15\xB0",info:"Interm\xE9diaire"},12:{f:12,i:12,nom:"12\xB0 / 12\xB0",info:"Courant dans les mosqu\xE9es de France"}},XM={fajr:30,dhuhr:30,asr:30,maghrib:25,isha:30},qM=75,YM=10,$m="mv_lieu",xf=()=>({...rl[0],methode:"18",adj:{fajr:0,dhuhr:0,asr:0,maghrib:0,isha:0},choisi:!1}),qt=(()=>{try{let n=JSON.parse(localStorage.getItem($m));if(n&&isFinite(n.lat)&&isFinite(n.lon)&&n.tz)return{...xf(),...n,adj:{...xf().adj,...n.adj}}}catch{}return xf()})(),ol=()=>{try{localStorage.setItem($m,JSON.stringify(qt))}catch{}},Jo=()=>qt;Ko=(n=qt)=>n.geo?"heure locale":`heure de ${n.nom}`,Ti=n=>n*Math.PI/180,sl=n=>n*180/Math.PI,Zo=(n,e)=>(n-=e*Math.floor(n/e),n<0?n+e:n);Ym={};t0=(n=Date.now(),e=qt)=>Qm(n,e).find(t=>t.debut>n),Qr=(n,e=qt)=>{let t=vf(e.tz,n);return+t.hour%24+" h "+t.minute}});function Mf(n){yf=n||null,jo(),Qo("#lieu").hidden=!1}function KM(){Qo("#lieu").hidden=!0,yf&&yf()}function jo(){let n=Qo("#lieu");n.innerHTML="";let e=Jo(),t=Kt("div",{className:"lieu-in"});t.append(Kt("h2",{textContent:"O\xF9 es-tu ?"}),Kt("p",{textContent:"Le jeu fait une pause pendant chaque pri\xE8re, \xE0 l\u2019heure de ton lieu. Une bande jaune te pr\xE9vient 10 minutes avant."}));let i=Kt("p",{className:"lieu-msg"}),s=Kt("button",{className:"lieu-geo",textContent:"Utiliser ma position"});s.onclick=()=>{if(!navigator.geolocation){i.textContent="Ton appareil ne donne pas sa position. Choisis une ville.";return}i.textContent="Recherche de ta position\u2026",navigator.geolocation.getCurrentPosition(o=>{Jm(o.coords.latitude,o.coords.longitude),jo()},()=>{i.textContent="Position refus\xE9e ou introuvable. Choisis une ville dans la liste."},{timeout:12e3,maximumAge:36e5})},t.append(s,Kt("small",{textContent:"Ta position reste sur ton appareil. Elle n\u2019est envoy\xE9e nulle part."}),i);let r=Kt("div",{className:"lieu-villes"});for(let o of rl){let a=Kt("button",{textContent:o.nom});e.choisi&&e.id===o.id&&(a.className="on"),a.onclick=()=>{Zm(o.id),jo()},r.append(a)}if(t.append(r),e.choisi){let o=t0();t.append(Kt("p",{className:"lieu-etat",textContent:`Lieu : ${e.geo?"ta position":e.nom}. Prochaine pri\xE8re : ${o.nom} \xE0 ${Qr(o.debut)} (${Ko()}).`}));let a=Kt("details");a.append(Kt("summary",{textContent:"R\xE9gler les horaires sur ta mosqu\xE9e"}),Kt("p",{textContent:"Les horaires changent un peu selon les mosqu\xE9es. Choisis la m\xE9thode, puis avance ou recule chaque pri\xE8re de quelques minutes."}));let c=Kt("div",{className:"lieu-meth"});for(let h in nr){let u=Kt("button",{textContent:nr[h].nom,title:nr[h].info});e.methode===h&&(u.className="on"),u.onclick=()=>{Km(h),jo(),Qo("#lieu details").open=!0},c.append(u)}a.append(c,Kt("small",{textContent:"18\xB0/17\xB0 : Comores. 12\xB0/12\xB0 : beaucoup de mosqu\xE9es de France."}));let l=Kt("div",{className:"lieu-adj"});for(let h in jr){let u=e.adj[h]||0,f=(d,p)=>{let x=Kt("button",{textContent:d,ariaLabel:`${d==="\u2212"?"Reculer":"Avancer"} ${jr[h]} d\u2019une minute`});return x.onclick=()=>{jm(h,p),jo(),Qo("#lieu details").open=!0},x};l.append(Kt("span",{textContent:jr[h]}),f("\u2212",-1),Kt("b",{textContent:(u>0?"+":"")+u+" min"}),f("+",1))}a.append(l),t.append(a),t.append(Kt("button",{className:"lieu-ok",textContent:"C\u2019est bon",onclick:KM}))}n.append(t)}var Qo,Kt,yf,n0,i0=Un(()=>{_f();Qo=n=>document.querySelector(n),Kt=(n,e={},...t)=>{let i=Object.assign(document.createElement(n),e);return i.append(...t),i},yf=null;n0=()=>!Jo().choisi});function s0(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let y=0,_=a.length;y<_;y++){let v=a[y],w=n.attributes[v];c[v]=new w.constructor(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized);let S=n.morphAttributes[v];S&&(l[v]||(l[v]=[]),S.forEach((T,I)=>{let M=new T.array.constructor(T.count*T.itemSize);l[v][I]=new T.constructor(M,T.itemSize,T.normalized)}))}let d=e*.5,p=Math.log10(1/e),x=Math.pow(10,p),g=d*x;for(let y=0;y<r;y++){let _=i?i.getX(y):y,v="";for(let w=0,S=a.length;w<S;w++){let T=a[w],I=n.getAttribute(T),M=I.itemSize;for(let b=0;b<M;b++)v+=`${~~(I[u[b]](_)*x+g)},`}if(v in t)h.push(t[v]);else{for(let w=0,S=a.length;w<S;w++){let T=a[w],I=n.getAttribute(T),M=n.morphAttributes[T],b=I.itemSize,A=c[T],L=l[T];for(let N=0;N<b;N++){let z=u[N],B=f[N];if(A[B](o,I[z](_)),M)for(let F=0,J=M.length;F<J;F++)L[F][B](o,M[F][z](_))}}t[v]=o,h.push(o),o++}}let m=n.clone();for(let y in n.attributes){let _=c[y];if(m.setAttribute(y,new _.constructor(_.array.slice(0,o*_.itemSize),_.itemSize,_.normalized)),y in l)for(let v=0;v<l[y].length;v++){let w=l[y][v];m.morphAttributes[y][v]=new w.constructor(w.array.slice(0,o*w.itemSize),w.itemSize,w.normalized)}}return m.setIndex(h),m}var r0=Un(()=>{});function jM(n,e,t,i,s,r,o,a){for(let c=0;c<s;c++){let l=c/s,h=(c+1)/s,u=t*l*l,f=t*h*h,d=e/s;n.add(zi(et(r,o,h),et(r,o,l),d*1.04,i).toNonIndexed(),a,ne((u+f)/2,e*(l+h)/2,0,0,0,-Math.atan2(f-u,d)))}n.u.fill(-1)}function u0(n,e,t,i,s,r,o,a,c,l){let h=[],u=0,f=0,d=o;for(let m=0;m<=s;m++)h.push([u,f,d]),u+=Math.cos(d)*i/s,f+=Math.sin(d)*i/s,d-=a/s;let p=Math.cos(r),x=Math.sin(r),g=(m,y)=>{let[_,v]=h[m],w=v-Math.abs(y)*c*.32;return[t+_*p-y*c*x,e+w,_*x+y*c*p]};for(let m=0;m<s;m++)for(let y of[-1,1]){let _=[[g(m,0),m/s,.5],[g(m+1,0),(m+1)/s,.5],[g(m+1,y),(m+1)/s,.5+y*.5],[g(m,y),m/s,.5+y*.5]];for(let v of[0,1,2,0,2,3]){let[w,S,T]=_[v];n.p.push(...w),n.n.push(p*.25,.95,x*.25);let I=l?.75+.3*S:.6;n.c.push(I,I,I*.95),n.u.push(l?S*.5:-2,T)}}}function QM(n){let e=new Mt;jM(e,8.5,1.1,n?6:3,n?6:2,.24,.13,"#8b7a64");let t=n?13:6;for(let i=0;i<t;i++)u0(e,8.5,1.1,3.7+i%3*.4,n?5:2,i*2.399,.75-i/t*1.05,1.35,n?.95:.7,n);if(n)for(let i=0;i<5;i++)e.add(new sn(.16,0),"#7a8a2c",ne(1.1+Math.cos(i*1.3)*.25,8.25,Math.sin(i*1.3)*.25));if(n)for(let i=e.u.length-300*2;i<e.u.length;i++)e.u[i]=-1;return e.geo()}function e2(n){let e=new Mt;if(e.add(zi(.16,.3,3.2,n?6:3).toNonIndexed(),"#6b5844",ne(0,1.6,0)),n)for(let s=0;s<3;s++)e.add(zi(.07,.14,2.4,4).toNonIndexed(),"#6b5844",ne(Math.cos(s*2.1)*.7,3.6,Math.sin(s*2.1)*.7,Math.sin(s*2.1)*.6,0,-Math.cos(s*2.1)*.6));e.u.fill(-1);let t=Ft(3),i=[[0,5.7,0,2.3],[1.5,4.9,.6,1.7],[-1.4,5,.8,1.75],[.2,4.7,-1.6,1.7],[-.5,6.8,.2,1.4]];if(n)for(let[s,r,o,a]of i)for(let c=0;c<7;c++){let l=t()*7,h=(t()-.3)*1.5,u=Math.cos(l)*Math.cos(h),f=Math.sin(h),d=Math.sin(l)*Math.cos(h),p=new An(a*1.75,a*1.75),x=e.p.length/3;e.add(p,"#fff",ne(s+u*a*.45,r+f*a*.45,o+d*a*.45,-h*.7+t()*.5,Math.atan2(u,d),t()*6));for(let g=x;g<e.p.length/3;g++){let m=e.p[g*3]-0,y=e.p[g*3+1]-4.6,_=e.p[g*3+2],v=Math.hypot(m,y,_);e.n[g*3]=m/v,e.n[g*3+1]=y/v,e.n[g*3+2]=_/v;let w=Oe(.42+(e.p[g*3+1]-3)*.13,.4,1);e.c[g*3]=e.c[g*3+1]=e.c[g*3+2]=w,e.u[g*2]=.5+e.u[g*2]*.5}}else for(let[s,r,o,a]of[[0,5.5,0,2.9]]){let c=e.p.length/3;e.add(new sn(a,0),"#fff",ne(s,r,o,0,0,0,[1,.75,1]),.45);for(let l=c;l<e.p.length/3;l++)e.u[l*2]=-2}return e.geo()}function t2(n){let e=new Mt;e.add(zi(.1,.17,2,n?5:3).toNonIndexed(),"#8b9a52",ne(0,1,0)),e.u.fill(-1);let t=n?8:4;for(let i=0;i<t;i++){let s=e.u.length;u0(e,1.9,0,2.3,n?4:2,i*2.4,1.15-i%4*.28,1.9,.36,n);for(let r=s;r<e.u.length;r+=2)e.u[r]=-3}return e.geo()}function n2(n){let e=new Mt,t=Ft(8);if(n)for(let i=0;i<7;i++){let s=i*2.4,r=e.p.length/3;e.add(new An(1.7,1.5),"#fff",ne(Math.cos(s)*.35,.62,Math.sin(s)*.35,-.35,s,t()));for(let o=r;o<e.p.length/3;o++){e.n[o*3]=0,e.n[o*3+1]=1,e.n[o*3+2]=0;let a=Oe(.5+e.p[o*3+1]*.4,.45,1);e.c[o*3]=e.c[o*3+1]=e.c[o*3+2]=a,e.u[o*2]=.5+e.u[o*2]*.5}}else e.add(new sn(.9,0),"#fff",ne(0,.55,0,0,0,0,[1,.7,1]),.5),e.u.fill(-2);return e.geo()}function h0(n,e){let t=Ft(n*92821^e*68917),i=n*jt,s=e*jt,r=kh(i+jt/2,s+jt/2),o=[],a=[150,150,210,60,30][r]*1.5;for(let c=0;c<a;c++){let l=i+t()*jt,h=s+t()*jt,u=t(),f=.75+t()*.55,d=t()*6.28,p=t(),x=kh(l,h);if(x===4&&p>.12||x===3&&p>.25||zt(l,h)||zt(l+2,h)||zt(l-2,h)||zt(l,h+2)||zt(l,h-2))continue;let g=Be(l,h);if(g<1.2)continue;let m=cm(l,h);if(m>=0&&p*.9+.1>(m-.015)/.09)continue;let y=x===1||x===2,_=y?u<.42?0:u<.68?1:u<.82?2:3:u<.24?0:u<.5?1:u<.7?2:3;o.push([_,l,g-.1,h,f*(_===1&&y?1.25:1),d,.8+p*.4])}return o}function l2(n,e){let i=new Tn(768,1024,{type:Yn,generateMipmaps:!0,minFilter:Fn,magFilter:kt});i.texture.anisotropy=4;let s=new xi({map:e,vertexColors:!0,side:Qt,alphaTest:.4});s.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>",d0)};let r=new ws,o=new ot(al[0],s),a=new Es(-ta,ta,ta,-ta,.1,60);r.add(o);let c=new Ze,l=n.getClearAlpha(),h=n.autoClear;n.getClearColor(c),n.setClearColor(0,0),n.setRenderTarget(i),n.clear(),n.autoClear=!1;for(let u=0;u<3;u++)for(let f=0;f<4;f++){o.geometry=al[u];let d=[0,30,60,88][f]*Math.PI/180;a.position.set(0,Af+Math.sin(d)*25,Math.cos(d)*25),a.lookAt(0,Af,0),i.viewport.set(u*256,f*256,256,256),i.scissor.set(u*256,f*256,256,256),i.scissorTest=!0,n.setRenderTarget(i),n.render(r,a)}return i.scissorTest=!1,i.viewport.set(0,0,256*3,256*4),n.setRenderTarget(null),n.autoClear=h,n.setClearColor(c,l),s.dispose(),i.texture}function*p0(n,e){Tf=n;let t=nm();Ef=new Ui({map:t,vertexColors:!0,side:Qt,alphaTest:.45}),Ef.onBeforeCompile=u=>{u.uniforms.uTime=Wt.time,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`vec3 transformed=position;
#ifdef USE_INSTANCING
float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.11;float am=max(0.,position.y-1.)*.012;transformed.x+=sin(uTime*1.3+ph)*am;transformed.z+=sin(uTime*1.7+ph*1.7+position.x)*am;
#endif`),u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>",d0).replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection=1.;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;"),Ei(u,null,{emis:o0})},al=[QM(1),e2(1),t2(1),n2(1)].map(u=>s0(u)),bf=new Ui({map:l2(e,t),alphaTest:.42}),bf.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA;attribute vec2 iB;varying float vTe;`).replace("#include <beginnormal_vertex>",`vec3 cI=iA.xyz+vec3(0.,iA.w*${Af.toFixed(1)},0.);vec3 toC=normalize(cameraPosition-cI);vec3 rtB=normalize(vec3(toC.z,0.,-toC.x)+vec3(1e-5,0.,0.));vec3 upB=cross(toC,rtB);
vec3 objectNormal=normalize(rtB*position.x*.9+upB*position.y*.8+toC*.5+vec3(0.,.65,0.));`).replace("#include <begin_vertex>",`vec3 transformed=cI+(rtB*position.x+upB*position.y)*${ta.toFixed(1)}*iA.w;vTe=iB.y;float lg=floor(clamp(asin(clamp(toC.y,-1.,1.))*1.90986+.5,0.,3.));float mi=fract(iB.y*37.)>.5?1.:-1.;vMapUv=vec2((iB.x+.5+position.x*mi*.49)/3.,(lg+.5+position.y*.49)/4.);`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying float vTe;`).replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv);tx.rgb/=max(tx.a,.04);tx.a*=1.+.4*max(0.,log2(max(1e-5,length(fwidth(vMapUv)*vec2(768.,1024.)))));diffuseColor*=tx;diffuseColor.rgb*=vTe*.92;"),Ei(u,null,{emis:o0})};let i=new An(2,2),s=5,r=Math.floor(Z.x0/jt),o=Math.floor(Z.x1/jt),a=Math.floor(Z.z0/jt),c=Math.floor(Z.z1/jt),l=Math.ceil((o-r+1)/s)*Math.ceil((c-a+1)/s),h=0;for(let u=a;u<=c;u+=s)for(let f=r;f<=o;f+=s){let d=[],p=[],x=[];for(let g=u;g<u+s&&g<=c;g++)for(let m=f;m<f+s&&m<=o;m++){if(Be((m+.5)*jt,(g+.5)*jt)<-6)continue;let y=h0(m,g),_={o:d.length/4},v=Math.ceil(y.length*c2);for(let w=0;w<v;w++){let S=y[w];S[0]>2||(d.push(S[1],S[2],S[3],S[4]),p.push(S[0],S[6]))}_.n=d.length/4-_.o,x.push([m+","+g,_])}if(d.length){let g=new Br;g.index=i.index,g.setAttribute("position",i.attributes.position),g.setAttribute("normal",i.attributes.normal),g.setAttribute("uv",i.attributes.uv);let m=new vi(new Float32Array(d),4);g.setAttribute("iA",m),g.setAttribute("iB",new vi(new Float32Array(p),2)),g.instanceCount=d.length/4;let y=new mi;for(let v=0;v<d.length;v+=4)y.expandByPoint(f0.set(d[v],d[v+1]+4,d[v+2]));g.boundingSphere=y.getBoundingSphere(new gi),g.boundingSphere.radius+=9;let _=new ot(g,bf);_.boundingSphere=g.boundingSphere,_.matrixAutoUpdate=!1,n.add(_),ia.push(_);for(let[v,w]of x)w.a=m,wf.set(v,w)}yield++h/l}}function m0(n,e,t,i){let s=new Set;if(i)for(let o=Math.floor((n-t)/jt);o<=Math.floor((n+t)/jt);o++)for(let a=Math.floor((e-t)/jt);a<=Math.floor((e+t)/jt);a++){let c=Math.max(o*jt-n,0,n-(o+1)*jt),l=Math.max(a*jt-e,0,e-(a+1)*jt);Math.hypot(c,l)<t&&s.add(o+","+a)}for(let[o,a]of ea)if(!s.has(o)){for(let l of a)Tf.remove(l),l.dispose();ea.delete(o);let c=wf.get(o);c&&a0(c,!1)}let r=0;for(let o of s)if(!ea.has(o)){let a=wf.get(o);if(!a){ea.set(o,[]);continue}if(r++>1)break;let[c,l]=o.split(",").map(Number),h=[[],[],[],[]];for(let u of h0(c,l))h[u[0]].push(u);ea.set(o,h.map((u,f)=>{if(!u.length)return null;let d=new _i(al[f],Ef,u.length);return u.forEach((p,x)=>{d.setMatrixAt(x,a2(p)),d.setColorAt(x,na.setRGB(p[6],p[6]*(f===3&&p[6]>1.1?.75:1),p[6]*.95))}),d.castShadow=f<3,d.receiveShadow=!0,d.computeBoundingSphere(),Tf.add(d),d}).filter(Boolean)),a0(a,!0)}}function u2(){let n=new Mt,e=new St(1.5,.75,6.6,1,1,6).toNonIndexed(),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getZ(i)/3.3,r=s>0?1-s*s*.93:1-s*s*.12;t.setX(i,t.getX(i)*r*(t.getY(i)<0?.62:1)),t.getY(i)>0&&t.setY(i,t.getY(i)+Math.max(0,s)**2*.45)}e.computeVertexNormals(),n.add(e,"#ffffff",ne(0,.2,0)),n.add(Ai(1.15,.05,4),"#8b7a5e",ne(0,.585,-.6));for(let i of[-1.8,-.3,1.1])n.add(Ai(1.3,.07,.3),"#6b4f33",ne(0,.68,i));return n.add(Ai(.35,.8,.35),"#2a2d31",ne(0,.8,-3.35)),n.geo()}function g0(n){let e=Ft(99),t={},i=new oi(n,is("citadine"),30,190),s=new oi(n,is("minibus"),12,190),r=new oi(n,is("berline"),22,190),o=new oi(n,is("pickup"),14,190);i.car=s.car=r.car=o.car=!0;let a=["#f2f2ee","#d8d8d4","#b9bec2","#8f2f2a","#2b4a72","#3a3d40","#f2f2ee","#c9b48a","#4f7d86"],c=new Mt;c.add(zi(.09,.14,7.6,6),"#6f6355",ne(0,3.8,0)),c.add(Ai(1.5,.1,.1),"#5d5246",ne(0,7.2,0));for(let M of[-.65,0,.65])c.add(zi(.04,.05,.18,5),"#d9ded8",ne(M,7.33,0));let l=new oi(n,c.geo(),70,210),h=[];for(let M of er){if(M.c<2&&M.len>30){let b=null;for(let A=6+e()*8;A<M.len-4;A+=36){as(M,A,t);let L=M.w/2+(M.c===0?1.9:.7),N=t.x+t.dz*L,z=t.z-t.dx*L;if(zt(N,z)&1){b=null;continue}let F=Be(N,z);l.put(N,F-.1,z,Math.atan2(t.dx,t.dz),1,"#fff");let J=[N,F,z,t.dz,-t.dx];if(b)for(let k of[-.65,0,.65]){let re=null;for(let de=0;de<=4;de++){let ve=de/4,we=[et(b[0]+b[3]*k,N+J[3]*k,ve),et(b[1],F,ve)+7.3-Math.sin(ve*Math.PI)*.75,et(b[2]+b[4]*k,z+J[4]*k,ve)];re&&h.push(...re,...we),re=we}}b=J}}if(M.c<3&&M.w>3.4)for(let b=8+e()*40;b<M.len-6;b+=14+e()*(M.c===0?60:120)){as(M,b,t);let A=e()<.5?1:-1,L=M.w/2+(M.c===0?.55:.35),N=t.x+t.dz*L*A,z=t.z-t.dx*L*A,B=N*N+z*z>9025;for(let F of[-2,0,2])zt(N+t.dx*F+t.dz*A*.8,z+t.dz*F-t.dx*A*.8)&1&&(B=!1);if(B){let F=e();(F<.18?s:F<.36?o:F<.66?r:i).put(N,Math.max(Be(N,z),Be(t.x,t.z))+.14,z,Math.atan2(t.dx,t.dz)+(A>0?Math.PI:0),1,Lt(e,a))}}}let u=[],f=new oi(n,_m(),26,200);for(let M of er){if(M.c>1||M.len<40)continue;let b=M.c===0?38:62;for(let A=b*.6;A<M.len-6;A+=b){as(M,A,t);let L=M.c===0&&(A/b|0)%2?1:-1,N=M.w/2+(M.c===0?1.3:.55),z=t.x+t.dz*N*L,B=t.z-t.dx*N*L;if(zt(z,B)&1)continue;let F=Be(z,B),J=Math.atan2(-t.dz*L,t.dx*L);f.put(z,F-.1,B,J,1,"#fff"),u.push([z+Math.sin(J)*1.5,F+6.5,B+Math.cos(J)*1.5])}}let d=new ut;d.setAttribute("position",new He(h,3));let p=new To({color:"#1c1c1e",transparent:!0,depthWrite:!1});p.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("void main() {","varying float vD;void main(){").replace("#include <fog_vertex>",`#include <fog_vertex>
vD=-mvPosition.z;`),M.fragmentShader=M.fragmentShader.replace("void main() {","varying float vD;void main(){if(vD>170.)discard;").replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a*=.75*smoothstep(170.,20.,vD);`)};let x=new zr(d,p);x.frustumCulled=!1,x.visible=!1,n.add(x);let g=new Mt;g.add(Ai(2.1,.08,1.1),"#8a6a48",ne(0,.78,0));for(let M of[-.95,.95])for(let b of[-.45,.45])g.add(Ai(.06,.78,.06),"#6b5036",ne(M,.39,b));let m=Ft(4),y=["#d8432f","#e79a2b","#f0cf3a","#6da23a","#8a4a2a","#c7b98a","#3f7d3a"];for(let M=0;M<15;M++)g.add(new sn(.13+m()*.07,0),Lt(m,y),ne(-.88+M%5*.44,.92,-.32+(M/5|0)*.32));for(let M of[-1.1,1.1])g.add(zi(.025,.025,2.3,4),"#77706a",ne(M,1.15,-.55));for(let M of[-1.1,1.1])g.add(zi(.025,.025,2,4),"#77706a",ne(M,1,.75));g.add(Ai(2.7,.04,1.9),"#ffffff",ne(0,2.17,.1,.21));let _=new oi(n,g.geo(),90,150),v=new Mt;v.add(Ai(1.7,.08,1.1),"#8a6a48",ne(0,.62,0));for(let M of[-.75,.75])for(let b of[-.45,.45])v.add(Ai(.06,.62,.06),"#6b5036",ne(M,.31,b));for(let M=0;M<12;M++)v.add(new sn(.12+m()*.07,0),Lt(m,y),ne(-.66+M%4*.44,.76,-.32+(M/4|0)*.32));v.add(zi(.03,.03,2.3,5),"#77706a",ne(.2,1.15,-.75)),v.add(new qs(1.55,.52,8,1,!0),"#ffffff",ne(.2,2.35,-.35,.1)),v.add(new qs(1.54,.5,8,1,!0).scale(-1,1,1),"#b9b9b9",ne(.2,2.33,-.35,.1));for(let M=0;M<8;M++){let b=(M+.5)*Math.PI/4;v.add(Ai(1.17,.2,.02),M%2?"#ffffff":"#d8d4c8",ne(.2+Math.sin(b)*1.43,2.02-Math.cos(b)*.1,-.35+Math.cos(b)*1.43,0,b))}let w=new oi(n,v.geo(),80,150);for(let[M,b,A,L]of Z.pois){if(M!=="m")continue;let N=/volo/i.test(b)?240:/march/i.test(b)?50:16,z=N>100?105:55;for(let B=0,F=0;B<N*14&&F<N;B++){let J=e()*6.28,k=8+Math.sqrt(e())*z,re=A+Math.cos(J)*k,de=L+Math.sin(J)*k;if(zt(re,de)&3)continue;let ve=Pn(re,de,26,2);!ve||ve.d<ve.s.w/2+1.5||((e()<.45?w:_).put(re,Be(re,de),de,Math.atan2(ve.x-re,ve.z-de),1,Lt(e,["#3f7fc0","#e06a3a","#f1ead6","#3f9a6a","#e2c43e","#c9405a","#e8e4da"])),F++)}}let S=new oi(n,u2(),60,700,!1);S.boat=!0;for(let M=0,b=0;M<9e3&&b<150;M++){let A=e()*6.28,L=Math.sqrt(e())*(M<2500?330:3800),N=(M<2500?-150:-300)+Math.cos(A)*L,z=(M<2500?-60:0)+Math.sin(A)*L,B=Be(N,z);B>-.9||B<-(M<2500?6:3)||(S.put(N,0,z,e()*6.28,.8+e()*.5,Lt(e,["#f3f1ea","#3d86b8","#e8c94a","#c9493a","#4ba08a","#f3f1ea"])),b++)}let T=new Mt;for(let[M,b,A]of Z.tanks)T.add(zi(A,A,8,20),"#e4e4de",ne(M,Be(M,b)+3.6,b));for(let M of Z.piers)for(let b=2;b<M.length;b+=2){let A=Math.hypot(M[b]-M[b-2],M[b+1]-M[b-1]);A>1&&T.add(Ai(3.4,3.2,A+2),"#a29d92",ne((M[b]+M[b-2])/2,.35,(M[b+1]+M[b-1])/2,0,Math.atan2(M[b]-M[b-2],M[b+1]-M[b-1])))}if(T.p.length){let M=new ot(T.geo(),gt.solid);M.castShadow=M.receiveShadow=!0,n.add(M)}let I=new oi(n,vm(),7,900,!1);for(let M=0,b=0;M<4e3&&b<6;M++){let A=e()*6.28,L=60+e()*260,N=-120+Math.cos(A)*L,z=-40+Math.sin(A)*L,B=Be(N,z);if(B>-1.2||B<-9)continue;let F=!0;for(let J of I.h.near(N,z,40))Math.hypot(J[0]-N,J[2]-z)<32&&(F=!1);F&&(I.put(N,0,z,e()*6.28,.85+e()*.35,Lt(e,["#ffffff","#e9d9c4","#d8c4a8"])),b++)}return Rf.push(i,s,l,_,S,r,o,f,I,w),{pools:Rf,wires:x,boats:S.m,dhows:I.m,stalls:_,lampes:u}}function x0(n,e,t){if(!(!t&&Math.hypot(n-c0,e-l0)<14)){c0=n,l0=e;for(let i of Rf)i.update(n,e)}}function ll(n,e,t,i,s=1.25,r=.74){let o=Math.sin(t),a=Math.cos(t),c=Be(n+o*s,e+a*s),l=Be(n-o*s,e-a*s),h=Be(n+a*r,e-o*r),u=Be(n-a*r,e+o*r);return ne(n,(c+l+h+u)/4+i,e,-Math.atan2(c-l,2*s),t,Math.atan2(h-u,2*r))}var Ai,zi,Ef,bf,jt,wf,ea,Tf,al,i2,s2,r2,f0,o2,na,Sf,a2,c2,ta,Af,d0,o0,ia,a0,oi,Rf,h2,f2,c0,l0,cl,d2,Cf=Un(()=>{Si();ts();Bc();Kr();Xc();r0();Vo();jh();Kr();Ai=(n,e,t)=>new St(n,e,t),zi=(n,e,t,i=6)=>new Zt(n,e,t,i,1);jt=128,wf=new Map,ea=new Map;i2=new Je,s2=new $t,r2=new Xt,f0=new D,o2=new D,na=new Ze,Sf=new Je().makeScale(0,0,0),a2=n=>i2.compose(f0.set(n[1],n[2],n[3]),s2.setFromEuler(r2.set(0,n[5],0)),o2.set(n[4],n[4]*(.85+n[6]*.2),n[4])),c2=.5,ta=6,Af=5.2,d0="if(vMapUv.x>-.05){vec4 tx=texture2D(map,vMapUv);tx.a*=1.+.35*max(0.,log2(max(1e-5,length(fwidth(vMapUv)*512.))));diffuseColor*=tx;}else if(vMapUv.x<-2.5)diffuseColor.rgb*=vec3(.3,.45,.12);else if(vMapUv.x<-1.5)diffuseColor.rgb*=vec3(.17,.255,.085);",o0="totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.15,1.3,.35)*uSunC*(pow(max(dot(normalize(-vViewPosition),uSunV),0.),3.)*.5+.05)*uFxSss;";ia=[],a0=(n,e)=>{if(!n.a||!n.n)return;let t=n.a.array;if(e){n.b=new Float32Array(n.n);for(let i=0;i<n.n;i++)n.b[i]=t[(n.o+i)*4+3],t[(n.o+i)*4+3]=0}else if(n.b){for(let i=0;i<n.n;i++)t[(n.o+i)*4+3]=n.b[i];n.b=null}n.a.addUpdateRange(n.o*4,n.n*4),n.a.needsUpdate=!0};oi=class{constructor(e,t,i,s,r=!0){this.h=new ii(64),this.R=s,this.max=i,this.m=new _i(t,gt.solid,i),this.m.frustumCulled=!1,this.m.castShadow=r,this.m.receiveShadow=!0;for(let o=0;o<i;o++)this.m.setColorAt(o,na.set("#fff"));this.m.count=0,e.add(this.m),this.n=0,this.fresh=!1}put(e,t,i,s,r,o){this.h.add([e,t,i,s,r,o],e,i,e,i),this.n++,this.fresh=!0}update(e,t){let i=[];for(let r of this.h.near(e,t,this.R)){let o=(r[0]-e)**2+(r[2]-t)**2;o<this.R*this.R&&i.push([o,r])}i.sort((r,o)=>r[0]-o[0]);let s=Math.min(this.max,i.length);for(let r=0;r<s;r++){let o=i[r][1];this.m.setMatrixAt(r,this.car?ll(o[0],o[2],o[3],.15):ne(o[0],o[1],o[2],0,o[3],0,o[4])),this.m.setColorAt(r,na.set(o[5]||"#fff"))}this.m.count=s,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}},Rf=[];h2=["#b8283a","#e08a1e","#2f7fb5","#2f8a5b","#8a3f86","#e6c33a","#d65a86","#1f4f8a","#f0ece0","#7a2f2a","#35a3a0"],f2=["#f2efe8","#c23a30","#2f6aa8","#e2b53c","#3c8a5a","#2c2c30","#f2efe8","#9ac0d8"];c0=1e9,l0=1e9;cl=class{constructor(e){this.r=Ft(17),this.cars=[],this.ppl=[];let t=(s,r)=>{let o=new _i(s,gt.solid,r);return o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,e.add(o),o};this.mc=[t(is("berline"),8),t(is("minibus"),7),t(is("citadine"),6),t(is("pickup"),4)];let i=(s,r)=>{let o=t(s,r);return o.material=gt.gens,o.customDepthMaterial=gt.gensOmbre,s.setAttribute("iW",o.pas=new vi(new Float32Array(r*2),2)),o};this.mp=[i(pm(),14),i(dm(),18),i(gm(),18),i(xm(),6)],this.mc.forEach((s,r)=>{for(let o=0;o<s.count;o++)this.cars.push({m:s,i:o,t:r}),s.setColorAt(o,na.set(Lt(this.r,["#f2f2ee","#e9e4d2","#f2f2ee","#c2c6c8","#9c2f28","#2d4b73","#d8b23a"])))}),this.mp.forEach((s,r)=>{for(let o=0;o<s.count;o++)this.ppl.push({m:s,i:o,t:r}),s.setColorAt(o,na.set(r===0?Lt(this.r,["#f6f3ea","#f6f3ea","#e2dccb","#cdd6d8"]):Lt(this.r,r===1?f2:h2)))})}spawn(e,t,i,s,r){let o=e.cand,a=this.cand(t,i,s);if(!a.length){e.R=null;return}for(let c=0;c<8;c++){let l=a[this.r()*a.length|0];if(e.car&&l.c>1)continue;let h=Math.hypot(l.ax-t,l.az-i);if(!(h>s||h<(r?e.car?26:5:e.car?90:55))){e.R=l.r,e.s=l.r.cum[l.i],e.dir=this.r()<.5?1:-1,e.v=0,e.top=e.car?5.5+this.r()*4:.8+this.r()*.7,e.side=this.r()<.5?1:-1,e.off=this.r()*.8,e.ph=this.r()*7,e.stand=!e.car&&this.r()<.22;return}}e.R=null}cand(e,t,i){return this.cc&&Math.hypot(e-this.cx,t-this.cz)<30&&this.cr===i?this.cc:(this.cx=e,this.cz=t,this.cr=i,this.cc=[...d2(e,t,i)].filter(s=>s.c<4||s.c===4))}update(e,t,i,s,r,o){let a={};for(let c of this.cars){if(c.car=!0,(!c.R||Math.hypot(c.x-t,c.z-i)>260)&&(c.R||o||this.r()<.03)&&this.spawn(c,t,i,240,o),!c.R){c.m.setMatrixAt(c.i,Sf),c.x=1e6,c.z=1e6;continue}let l=c.top*(c.R.c===0?1.25:.8);as(c.R,c.s,a);let h=a.dx*c.dir,u=a.dz*c.dir,f=(y,_,v)=>{let w=y-c.x,S=_-c.z,T=w*h+S*u,I=Math.abs(w*u-S*h);T>0&&T<v&&I<1.7&&(l=Math.min(l,Math.max(0,(T-4.4)*1.1)))};if(c.x<1e5){let y=l;f(r.x,r.z,14),c.att=l<y&&c.v<.6?(c.att||0)+e:Math.max(0,(c.att||0)-e*.35),c.ev=(c.ev||0)+Oe((c.att>2?2.3:0)-(c.ev||0),-e*.9,e*1.1),c.ev>.6&&l<1&&(l=1);for(let _ of this.cars)_!==c&&_.R&&Math.abs(_.x-c.x)<14&&Math.abs(_.z-c.z)<14&&(Math.cos(_.a-c.a)>.2||_.i<c.i)&&f(_.x,_.z,12)}if(c.v+=Oe(l-c.v,-9*e,2.6*e),c.s+=c.v*c.dir*e,c.s<=0||c.s>=c.R.len){let y=c.s<=0?0:c.R.p.length/2-1,_=(tl.get(gf(c.R.p[y*2],c.R.p[y*2+1]))||[]).filter(([v,w])=>v!==c.R&&v.c<2);if(_.length){let[v,w]=Lt(this.r,_);c.R=v,c.s=v.cum[w],c.dir=w===0?1:w===v.p.length/2-1?-1:this.r()<.5?1:-1}else c.dir*=-1,c.s=Oe(c.s,.01,c.R.len-.01)}as(c.R,c.s,a);let d=Math.min(c.R.w*.25,1.9)+(c.ev||0);c.ev>0&&zt(a.x-a.dz*c.dir*(d+1),a.z+a.dx*c.dir*(d+1))&1&&(d-=c.ev);let p=a.x-a.dz*c.dir*d,x=a.z+a.dx*c.dir*d,g=Math.atan2(a.dx*c.dir,a.dz*c.dir);(c.x>1e5||c.x===void 0||Math.hypot(p-c.x,x-c.z)>14)&&(c.x=p,c.z=x,c.a=g);let m=1-Math.exp(-5*e);c.x+=(p-c.x)*m,c.z+=(x-c.z)*m,c.a+=Math.atan2(Math.sin(g-c.a),Math.cos(g-c.a))*m,c.m.setMatrixAt(c.i,ll(c.x,c.z,c.a,.18))}for(let c of this.ppl){if((!c.R||Math.hypot(c.x-t,c.z-i)>130)&&(c.R||o||this.r()<.05)&&this.spawn(c,t,i,120,o),!c.R){c.m.setMatrixAt(c.i,Sf),c.x=1e6,c.z=1e6;continue}let l=Math.hypot((c.x||1e6)-r.x,(c.z||1e6)-r.z);c.stand||(c.s+=c.top*c.dir*e),(c.s<=0||c.s>=c.R.len)&&(c.dir*=-1,c.s=Oe(c.s,.01,c.R.len-.01)),as(c.R,c.s,a);let h=c.R.w/2+(c.R.c===0?.3:-.35)+c.off*.6;l<4&&(h+=.8*(4-l)/4),c.d=c.d===void 0?h:c.d+(h-c.d)*Math.min(1,e*3),c.x=a.x+a.dz*c.side*c.d,c.z=a.z-a.dx*c.side*c.d;let u=c.stand?Math.atan2(-a.dz*c.side,a.dx*c.side):Math.atan2(a.dx*c.dir,a.dz*c.dir);c.pas=(c.pas||c.ph)+(c.stand?0:c.top*e*4.4);let f=c.stand?0:Math.abs(Math.sin(c.pas));c.m.pas.setXY(c.i,c.pas%6.2832,c.stand?0:Oe(c.top*.42,.3,.6)),c.m.setMatrixAt(c.i,zt(c.x,c.z)===1?Sf:ne(c.x,Be(c.x,c.z)+.1-f*.018,c.z,0,u,0,(c.t===0?1.03:c.t===1?1:.97)*(.94+c.ph%1*.1)))}for(let c of[...this.mc,...this.mp])c.instanceMatrix.needsUpdate=!0;for(let c of this.mp)c.pas.needsUpdate=!0}},d2=(n,e,t)=>nl.near(n,e,t)});function p2(){try{let n=JSON.parse(localStorage.getItem(y0));if(n&&n.v===_0&&Array.isArray(n.panier)){let e={...fl(),...n,stats:{...fl().stats,...n.stats}};e.argent=hl(e.argent);for(let t of e.entreprises)if(t.caisse!==void 0&&(t.caisse=hl(t.caisse)),t.prix)for(let i in t.prix)t.prix[i]=Math.max(ir,hl(t.prix[i]));return e}}catch{}return fl()}function sa(){if(no){no=!1;try{localStorage.setItem(y0,JSON.stringify($e))}catch{}}}function m2(){let n=new Date;return n.getFullYear()*1e3+Math.floor((n-new Date(n.getFullYear(),0,1))/864e5)}function ul(n){let e=xn[n];if(!e||e.perdu)return 0;let t=m2()*31+[...n].reduce((s,r)=>s*33+r.charCodeAt(0)|0,7),i=Ft(t)();return Math.max(ir,hl(e.p*(.85+i*.3)))}function g2(){let n={},e=()=>new Mt,t=(o,a,c,l=8)=>new Zt(o,a,c,l),i=(o,a,c)=>new St(o,a,c),s=(o,a=8,c=6)=>new On(o,a,c),r=e();r.add(t(.045,.045,.24),"#a9d8ea",ne(0,.045,0,0,0,Math.PI/2)),r.add(t(.018,.018,.04),"#1e5fd0",ne(.14,.045,0,0,0,Math.PI/2)),n.bouteille=r,r=e(),r.add(t(.033,.033,.12,10),"#c8302c",ne(0,.033,0,0,0,Math.PI/2)),r.add(t(.034,.034,.012,10),"#d9d9d9",ne(.06,.033,0,0,0,Math.PI/2)),n.canette=r,r=e(),r.add(i(.5,.06,.62),"#b98b55",ne(0,.03,0)),r.add(i(.48,.01,.02),"#8d6637",ne(0,.062,0)),n.carton=r,r=e(),r.add(t(.04,.04,.22),"#2f6b3a",ne(0,.04,0,0,0,Math.PI/2)),r.add(t(.016,.022,.07),"#2f6b3a",ne(.14,.04,0,0,0,Math.PI/2)),n.verre=r,r=e(),r.add(i(.55,.04,.8),"#ece4cc",ne(0,.02,0,0,.3,0)),r.add(i(.3,.005,.2),"#c0392b",ne(0,.043,0,0,.3,0)),n.sac=r,r=e(),r.add(i(.62,.05,.34),"#7a4a2a",ne(0,.08,0,.1,0,.08)),r.add(t(.02,.02,.9,5),"#5d3a22",ne(.05,.04,.1,0,.6,Math.PI/2)),r.add(i(.25,.2,.03),"#8a5532",ne(-.2,.1,-.1,.2,.4,0)),n.ferraille=r,r=e(),r.add(new Mi(.3,.1,8,18),"#1f1f1f",ne(0,.1,0,Math.PI/2)),n.pneu=r,r=e();for(let o=0;o<4;o++)r.add(t(.025,.03,.9,5),"#7a5a3a",ne(0,.03+o%2*.04,-.1+o*.07,0,.2*o,Math.PI/2));n.bois=r,r=e(),r.add(s(.06),"#e3a22c",ne(0,.06,0,0,0,0,[1,.85,1.3])),r.add(s(.03),"#6e9a2c",ne(0,.09,.05)),n.mangue=r,r=e(),r.add(s(.11,10,8),"#6e5232",ne(0,.1,0,0,0,0,[1,.9,1.1])),n.coco=r,r=e(),r.add(i(.11,.025,.09),"#4a2e1a",ne(0,.013,0)),n.portefeuille=r,r=e(),r.add(i(.075,.012,.15),"#151515",ne(0,.006,0)),r.add(i(.065,.002,.13),"#27445a",ne(0,.013,0)),n.telephone=r;for(let o in n)n[o]=n[o].geo();return n}function M0(n){let{scene:e,S:t,keys:i,toast:s,places:r}=n,o=g2(),a={},c=[],l=0,h=null,u=null,f=null,d=!1,p=0;for(let ae in xn){let me=new _i(o[ae],gt.solid,24);me.count=0,me.castShadow=!1,me.receiveShadow=!0,me.frustumCulled=!1,e.add(me),a[ae]=me}let x=new _i(new vc(.11,0),new xi({color:"#f3c659"}),40);x.count=0,x.frustumCulled=!1,e.add(x);let g=r.find(ae=>/Volo/.test(ae.n)),m=Z.pois.filter(ae=>ae[0]==="q"&&ae[1]!=="Moroni"),y=Object.keys(xn),_=y.reduce((ae,me)=>ae+xn[me].w,0),v=Math.random,w=()=>{let ae=v()*_;for(let me of y)if(ae-=xn[me].w,ae<=0)return me;return"bouteille"};function S(ae){for(let me=0;me<6;me++){let X=v()*6.283,ee=ae?18+v()*150:90+v()*90,C=t.x+Math.cos(X)*ee,he=t.z+Math.sin(X)*ee,Y=Pn(C,he,30,2);if(!Y)continue;let j=v()<.5?1:-1,oe=Math.hypot(Y.s.dx,Y.s.dz)||1,Ae=Y.s.dz/oe,Me=-Y.s.dx/oe,P=Y.s.w/2+.4+v()*.9,E=Y.x+Ae*P*j,W=Y.z+Me*P*j;if(zt(E,W)&1||zt(E+.6,W)&1||zt(E,W+.6)&1)continue;let te=Be(E,W);if(te<.8||c.some(ie=>Math.abs(ie.x-E)<4&&Math.abs(ie.z-W)<4))continue;let le=w(),H={t:le,x:E,y:te,z:W,ry:v()*6.28};if(xn[le].perdu){let ie=m.length?m[v()*m.length|0]:null;H.owner={nom:v0[v()*v0.length|0],q:ie?ie[1]:"Moroni",x:ie?ie[2]:g.x,z:ie?ie[3]:g.z}}c.push(H);return}}let T=new Je,I=new $t,M=new D,b=new D(1,1,1),A=new Xt;function L(ae){let me={};for(let ee in a)me[ee]=0;let X=0;for(let ee of c){let C=Math.hypot(ee.x-t.x,ee.z-t.z);if(C>120)continue;let he=a[ee.t];me[ee.t]>=24||(T.compose(M.set(ee.x,ee.y,ee.z),I.setFromEuler(A.set(0,ee.ry,0)),b.set(1,1,1)),he.setMatrixAt(me[ee.t]++,T),C<45&&X<40&&(T.compose(M.set(ee.x,ee.y+.85+Math.sin(ae*2.4+ee.x)*.08,ee.z),I.setFromEuler(A.set(0,ae*1.6,0)),b.set(1,1.4,1)),x.setMatrixAt(X++,T)))}for(let ee in a)a[ee].count=me[ee],a[ee].instanceMatrix.needsUpdate=!0;x.count=X,x.instanceMatrix.needsUpdate=!0}let N=to("#eco"),z=to("#act"),B=to("#guide");function F(){N.innerHTML="",N.append(xt("span",{className:"eco-a",textContent:In($e.argent)}),xt("span",{className:"eco-b",textContent:"Bien "+$e.bien}),Ln(`Panier ${$e.panier.length}/${Pf}`,()=>ve("panier"),"eco-p"));let ae=["Ramasse des objets au bord des rues : ralentis pr\xE8s d\u2019un rep\xE8re dor\xE9, puis touche E.","Va au march\xE9 Volo-Volo (touche M pour la carte).","Vends ton panier au march\xE9.",`Ouvre ton \xE9tal : il faut ${In(Is.argent)} et ${Is.bien} de Bien.`];$e.guide<4?(B.hidden=!1,B.innerHTML="",B.append(xt("b",{textContent:`\xC9tape ${$e.guide+1} sur 4`})," ",ae[$e.guide])):B.hidden=!0}let J=ae=>{$e.guide===ae&&($e.guide=ae+1,Oi(),F(),$e.guide===4&&s("Bravo !","Ton \xE9tal est ouvert. Reviens encaisser tes ventes."))};function k(ae){if($e.panier.length>=Pf){s("Panier plein","Va vendre au march\xE9 Volo-Volo.");return}c.splice(c.indexOf(ae),1);let me=xn[ae.t];$e.panier.push(ae.owner?{t:ae.t,owner:ae.owner}:{t:ae.t}),$e.stats.ramasses++,me.d&&$e.bien++,Oi(),F(),J(0),ae.owner?s(`${me.nom} de ${ae.owner.nom}`,`Il ne se vend pas. ${ae.owner.nom} habite \xE0 ${ae.owner.q} : va le lui rendre (voir la carte).`):s(me.nom+(me.d?" \xB7 +1 Bien":""),me.d?"Dans ton panier. La rue est plus propre.":`Dans ton panier. Prix au march\xE9 : environ ${In(ul(ae.t))}.`)}function re(ae){let me=$e.panier[ae];$e.panier.splice(ae,1),$e.bien+=8,$e.stats.rendus++,Oi(),F(),s(`${me.owner.nom} te remercie !`,`Tu as rendu son ${xn[me.t].nom.toLowerCase()}. +8 Bien.`)}function de(ae,me){let X=0,ee=0;for(let C=$e.panier.length-1;C>=0&&ee<me;C--)$e.panier[C].t===ae&&!$e.panier[C].owner&&($e.panier.splice(C,1),X+=ul(ae),ee++);ee&&($e.argent+=X,$e.stats.vendus+=ee,$e.stats.gagne+=X,Oi(),F(),J(2),$())}function ve(ae){f=ae,d=!0;for(let me in i)i[me]=0;to("#ecop").hidden=!1,$()}function we(){f=null,d=!1,to("#ecop").hidden=!0,sa()}let De=!1;function $(){let ae=to("#ecop");ae.innerHTML="";let me=xt("div",{className:"ecop-in"});ae.append(me);let X=(C,he)=>{me.append(xt("div",{className:"ecop-h"},xt("h2",{textContent:C}),Ln("Fermer",we,"ecop-x"))),he&&me.append(xt("p",{textContent:he}))},ee=()=>{let C={};for(let he of $e.panier)he.owner||(C[he.t]=(C[he.t]||0)+1);return C};if(f==="panier"){X(`Ton panier (${$e.panier.length}/${Pf})`),$e.panier.length||me.append(xt("p",{textContent:"Il est vide. Ramasse des objets au bord des rues."}));let C=ee();for(let he in C)me.append(xt("div",{className:"ecop-l"},xt("span",{textContent:`${C[he]} \xD7 ${C[he]>1?xn[he].pl:xn[he].nom}`}),xt("small",{textContent:`environ ${In(ul(he))} pi\xE8ce`})));$e.panier.forEach(he=>{he.owner&&me.append(xt("div",{className:"ecop-l perdu"},xt("span",{textContent:`${xn[he.t].nom} de ${he.owner.nom}`}),xt("small",{textContent:`\xC0 rendre \xE0 ${he.owner.q}`})))}),me.append(xt("p",{className:"ecop-s",textContent:`Argent : ${In($e.argent)} \xB7 Bien : ${$e.bien} \xB7 Objets ramass\xE9s : ${$e.stats.ramasses} \xB7 Objets rendus : ${$e.stats.rendus}`})),De?me.append(xt("div",{className:"ecop-conf"},xt("p",{textContent:"Tout effacer et recommencer de z\xE9ro ? Ton argent, ton Bien, ton panier et ton \xE9tal seront perdus."}),Ln("Oui, tout effacer",()=>{$e=fl(),no=!0,sa(),De=!1,we(),Se(),F(),s("Nouvelle partie","Bonne route !")},"ecop-danger"),Ln("Non, je garde ma partie",()=>{De=!1,$()}))):me.append(Ln("Recommencer",()=>{De=!0,$()},"ecop-reset"));return}if(f==="marche"){X("March\xE9 Volo-Volo","Les prix changent un peu chaque jour.");let C=ee(),he=0;Object.keys(C).length||me.append(xt("p",{textContent:"Tu n\u2019as rien \xE0 vendre. Ramasse des objets au bord des rues."}));for(let j in C){let oe=ul(j);he+=oe*C[j],me.append(xt("div",{className:"ecop-l"},xt("span",{textContent:`${C[j]} \xD7 ${C[j]>1?xn[j].pl:xn[j].nom}`}),xt("small",{textContent:`${In(oe)} pi\xE8ce`}),Ln("Vendre 1",()=>de(j,1)),Ln("Tout",()=>de(j,99))))}he&&me.append(Ln(`Tout vendre : ${In(he)}`,()=>{for(let j in C)de(j,99)},"ecop-go")),$e.panier.some(j=>j.owner)&&me.append(xt("p",{className:"ecop-s",textContent:"Les objets perdus ne se vendent pas : rends-les \xE0 leur propri\xE9taire."}));let Y=ra();if(Y)me.append(Ln(`G\xE9rer ton \xE9tal \xAB ${Y.nom} \xBB`,()=>{f="etal",$()},"ecop-go"));else{let j=$e.argent>=Is.argent&&$e.bien>=Is.bien;if(me.append(xt("h3",{textContent:"Ouvrir ton \xE9tal"}),xt("p",{textContent:`Il faut ${In(Is.argent)} et ${Is.bien} de Bien. Tu as ${In($e.argent)} et ${$e.bien} de Bien.`})),j){let oe=xt("input",{type:"text",maxLength:24,placeholder:"Invente un nom pour ton \xE9tal",className:"ecop-in-nom"});me.append(oe,xt("small",{textContent:"Invente un nom : pas celui d\u2019un vrai commerce."}),Ln(`Acheter l\u2019\xE9tal : ${In(Is.argent)}`,()=>{let Ae=oe.value.trim().replace(/\s+/g," ");if(Ae.length<2){oe.focus(),oe.placeholder="\xC9cris un nom d\u2019au moins 2 lettres";return}$e.argent-=Is.argent,$e.entreprises.push({type:"etal",nom:Ae,stock:{},prix:Object.fromEntries(Object.entries(eo).map(([Me,P])=>[Me,P.r])),caisse:0,ventes:0,acc:{}}),Oi(),Se(),F(),J(3),f="etal",$()},"ecop-go"))}}return}if(f==="etal"){let C=ra();X(`Ton \xE9tal \xAB ${C.nom} \xBB`,"Ach\xE8te du stock chez le grossiste, fixe tes prix. Un prix juste attire les clients et te donne du Bien ; trop cher, ils partent.");for(let he in eo){let Y=eo[he],j=C.stock[he]||0,oe=C.prix[he],Ae=oe/Y.r,Me=Ae<=1.15?["Prix juste","ok"]:Ae<=1.45?["Un peu cher","moy"]:["Trop cher","ko"];me.append(xt("div",{className:"ecop-l etal"},xt("span",{textContent:`${Y.nom} \xB7 stock ${j}`}),xt("small",{className:Me[1],textContent:`${In(oe)} \xB7 ${Me[0]}`}),Ln("\u221225",()=>{C.prix[he]=Math.max(ir,oe-ir),Oi(),$()}),Ln("+25",()=>{C.prix[he]=oe+ir,Oi(),$()}),Ln(`+10 (${In(Y.a*10)})`,()=>{if($e.argent<Y.a*10){s("Pas assez d\u2019argent",`Il faut ${In(Y.a*10)}.`);return}$e.argent-=Y.a*10,C.stock[he]=j+10,Oi(),F(),$()})))}me.append(xt("p",{className:"ecop-s",textContent:`Ventes : ${C.ventes} \xB7 Dans la caisse : ${In(C.caisse)}`})),C.caisse>0&&me.append(Ln(`Encaisser ${In(C.caisse)}`,()=>{$e.argent+=C.caisse,$e.stats.gagne+=C.caisse,C.caisse=0,Oi(),F(),$()},"ecop-go")),me.append(Ln("Retour au march\xE9",()=>{f="marche",$()}))}}let ue=null;function Se(){ue&&(e.remove(ue),ue=null);let ae=ra();if(!ae||!g||!g.pose)return;let[me,X,ee]=g.pose,C=me+Math.cos(ee)*3.4,he=X-Math.sin(ee)*3.4;zt(C,he)&1&&(C=me-Math.cos(ee)*3.4,he=X+Math.sin(ee)*3.4);let Y=new Mt;Y.add(new St(2.4,.08,1.1),"#8a6a48",ne(0,.8,0));for(let te of[-1.1,1.1])for(let le of[-.45,.45])Y.add(new St(.07,.8,.07),"#6b5036",ne(te,.4,le));for(let te of[-1.2,1.2])Y.add(new Zt(.03,.03,2.4,5),"#77706a",ne(te,1.2,-.5));Y.add(new St(2.8,.05,1.9),"#1f7a4d",ne(0,2.4,0,.2));let j=["#e3a22c","#f0cf3a","#6e5232","#c7a46a","#e06a3a"];for(let te=0;te<12;te++)Y.add(new sn(.12,0),j[te%5],ne(-.9+te%6*.36,.92,-.2+(te/6|0)*.36));let oe=new ei,Ae=new ot(Y.geo(),gt.solid);Ae.castShadow=!0,oe.add(Ae);let Me=document.createElement("canvas");Me.width=512,Me.height=96;let P=Me.getContext("2d");P.fillStyle="#f3c659",P.fillRect(0,0,512,96),P.fillStyle="#1c2a30",P.font='800 46px Figtree,"Segoe UI",sans-serif',P.textAlign="center",P.textBaseline="middle",P.fillText(ae.nom,256,50,480);let E=new yi(Me);E.colorSpace=yt;let W=new ot(new An(2.4,.45),new xi({map:E,side:Qt}));W.position.set(0,2.05,.56),oe.add(W),oe.position.set(C,Be(C,he),he),oe.rotation.y=ee+Math.PI,e.add(oe),ue=oe,ae.x=C,ae.z=he}Se(),document.addEventListener("keydown",ae=>{if(!document.querySelector("#priere:not([hidden]),#lieu:not([hidden])")){if(d){ae.code==="Escape"&&(we(),ae.preventDefault()),ae.stopPropagation();return}ae.code==="KeyE"&&!ae.repeat&&t.mode==="ride"&&(ae.preventDefault(),ae.stopPropagation(),ge())}},!0),z.onclick=()=>ge();function ge(){h&&(h.k==="item"?k(h.it):h.k==="rendre"?re(h.i):ve(h.k))}function Re(ae,me){if(t.mode!=="ride"){z.hidden=!0;return}if(l-=ae,l<=0){l=.4;for(let j=c.length-1;j>=0;j--)Math.hypot(c[j].x-t.x,c[j].z-t.z)>240&&c.splice(j,1);for(let j=0;j<3&&c.length<34;j++)S(c.length<12)}L(me);let X=ra();if(X)for(let j in eo){if(!(X.stock[j]||0))continue;let Ae=X.prix[j]/eo[j].r,Me=Ae<=1?1+(1-Ae)*1.5:Math.exp(-3.4*(Ae-1));for(X.acc[j]=(X.acc[j]||0)+ae/60*1.3*Me;X.acc[j]>=1&&X.stock[j]>0;)X.acc[j]-=1,X.stock[j]--,X.caisse+=X.prix[j],X.ventes++,Ae<=1.15&&($e.bienFrac+=.2,$e.bienFrac>=1&&($e.bienFrac-=1,$e.bien++,F())),Oi();Ae>1.6&&Math.random()<ae/90&&s("Les clients repartent",`Ton prix est trop \xE9lev\xE9 pour : ${eo[j].nom.toLowerCase()}.`)}let ee=Math.abs(t.v);h=null;let C="",he=null,Y=2.7;for(let j of c){let oe=Math.hypot(j.x-t.x,j.z-t.z);oe<Y&&(Y=oe,he=j)}if(he)ee>2.8?C=`Ralentis pour ramasser : ${xn[he.t].nom.toLowerCase()}`:(h={k:"item",it:he},C=`Ramasser : ${xn[he.t].nom.toLowerCase()}`);else{let j=$e.panier.findIndex(oe=>oe.owner&&Math.hypot(oe.owner.x-t.x,oe.owner.z-t.z)<45);if(j>=0){let oe=$e.panier[j];ee<2.8?(h={k:"rendre",i:j},C=`Rendre le ${xn[oe.t].nom.toLowerCase()} \xE0 ${oe.owner.nom}`):C=`Ralentis : ${oe.owner.nom} est par ici`}else g&&Math.hypot(g.x-t.x,g.z-t.z)<120&&(J(1),ee<2.8?(h={k:"marche"},C="March\xE9 Volo-Volo : vendre"):C="Ralentis pour entrer au march\xE9")}z.hidden=!C,C&&(z.textContent=C+(h?" (E)":""),z.classList.toggle("off",!h)),p+=ae,p>5&&(p=0,sa())}return addEventListener("pagehide",()=>{no=!0,sa()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(no=!0,sa())}),F(),{update:Re,bloque:()=>d,marques:()=>{let ae=[];for(let X of $e.panier)X.owner&&ae.push({x:X.owner.x,z:X.owner.z,n:`${X.owner.nom} (${xn[X.t].nom.toLowerCase()})`,c:"#f3c659"});let me=ra();return me&&me.x!==void 0&&ae.push({x:me.x,z:me.z,n:`Ton \xE9tal \xAB ${me.nom} \xBB`,c:"#1f7a4d"}),ae},fermer:we,items:c,agir:ge,ouvrir:ve}}var xn,eo,Is,v0,ir,hl,Pf,_0,y0,fl,$e,no,Oi,ra,In,to,xt,Ln,b0=Un(()=>{Si();ts();Kr();Cf();xn={bouteille:{nom:"Bouteille en plastique",pl:"Bouteilles en plastique",p:25,w:20,d:1},canette:{nom:"Canette",pl:"Canettes",p:25,w:16,d:1},carton:{nom:"Carton",pl:"Cartons",p:50,w:12,d:1},verre:{nom:"Bouteille en verre",pl:"Bouteilles en verre",p:25,w:8,d:1},sac:{nom:"Sac de riz vide",pl:"Sacs de riz vides",p:50,w:6,d:1},ferraille:{nom:"Ferraille",pl:"Ferraille",p:150,w:6,d:1},pneu:{nom:"Vieux pneu",pl:"Vieux pneus",p:200,w:2,d:1},bois:{nom:"Bois sec",pl:"Bois sec",p:50,w:8,d:0},mangue:{nom:"Mangue tomb\xE9e",pl:"Mangues tomb\xE9es",p:75,w:8,d:0},coco:{nom:"Noix de coco",pl:"Noix de coco",p:125,w:6,d:0},portefeuille:{nom:"Portefeuille",pl:"Portefeuilles",p:0,w:.8,perdu:1},telephone:{nom:"T\xE9l\xE9phone",pl:"T\xE9l\xE9phones",p:0,w:.7,perdu:1}},eo={mangues:{nom:"Mangues",a:50,r:75},bananes:{nom:"Bananes",a:25,r:50},cocos:{nom:"Noix de coco",a:100,r:150},mkatra:{nom:"Mkatra (galettes)",a:50,r:100},jus:{nom:"Jus de fruits",a:100,r:175}},Is={argent:5e3,bien:25},v0=["Said","Ali","Fatima","Mariama","Ahmed","Zaharia","Mohamed","Anrifa","Ibrahim","Nassur","Echata","Youssouf","Halima","Abdou","Rachida","Moussa","Faouzia","Hamada"],ir=25,hl=n=>Math.max(0,Math.round(n/ir)*ir),Pf=12,_0=1,y0="mv_eco",fl=()=>({v:_0,argent:0,bien:0,bienFrac:0,panier:[],entreprises:[],guide:0,stats:{ramasses:0,rendus:0,vendus:0,gagne:0}}),$e=p2();no=!1,Oi=()=>{no=!0};ra=()=>$e.entreprises.find(n=>n.type==="etal");In=n=>Math.round(n).toLocaleString("fr-FR")+" KMF";to=n=>document.querySelector(n),xt=(n,e={},...t)=>{let i=Object.assign(document.createElement(n),e);return i.append(...t),i},Ln=(n,e,t="")=>{let i=xt("button",{textContent:n,className:t});return i.onclick=e,i}});var B2=V0(()=>{Si();ts();Vo();qm();ff();Kr();Xc();_f();i0();b0();Cf();var lt=n=>document.querySelector(n),rr=new URLSearchParams(location.search),x2=matchMedia("(pointer:coarse)").matches,Ls=(n,e)=>{lt("#bar i").style.width=(n*100).toFixed(1)+"%",e&&(lt("#step").textContent=e)},v2=new Ze("#c4d3dc"),En,hn,tt,Ot,ua,ml,ls,ma,Bi,io,If,Hi,Ri,O={mode:"load",x:0,z:0,a:0,v:0,st:0,lx:0,ly:0,ped:0,wheel:0,y:0,pitch:0,roll:0,t:0,dist:0},vl=[{pr:1.6,sh:2048,R:230},{pr:1.25,sh:1536,R:200},{pr:1,sh:1536,R:170},{pr:.85,sh:1024,R:140},{pr:.7,sh:1024,R:110},{pr:.62,sh:0,R:80}],Bt=x2?2:devicePixelRatio>1?1:2,aa=0,ca=0,dl=0;try{let n=+localStorage.getItem("mv_q2");localStorage.getItem("mv_q2")!==null&&n>=0&&n<6&&(Bt=n)}catch{}rr.has("q")&&(Bt=+rr.get("q"));function _l(n){Bt=Oe(n,0,5);let e=vl[Bt];En.setPixelRatio(Math.min(e.pr,devicePixelRatio*(e.pr<1?e.pr:1))),D0(),e.sh!==Ot.shadow.mapSize.x&&e.sh&&(Ot.shadow.mapSize.set(e.sh,e.sh),Ot.shadow.map?.dispose(),Ot.shadow.map=null),Ot.castShadow=!!e.sh&&O.mode!=="load",Ot.shadow.needsUpdate=!0,!je.perso&&Ri&&(Object.assign(je,zc(Bt)),Xr(),gl("*"));try{localStorage.setItem("mv_q2",Bt)}catch{}}var Lf=0,pl=0,S0={};function _2(n){if(O.mode!=="ride"||document.hidden||rr.has("q")){pl=5,aa=ca=0;return}if((pl-=n)>0||(aa+=Math.min(n,.1),++ca<50))return;let e=aa/ca;aa=ca=0,e>1/28?(dl=0,++Lf>1&&Bt<5&&(Lf=0,S0[Bt]=O.t,_l(Bt+1),pl=1.5)):(Lf=0,e<1/38&&Bt>0&&!(O.t-S0[Bt-1]<120)?++dl>5&&(dl=0,_l(Bt-1),pl=1.5):dl=0)}function D0(){let n=innerWidth,e=innerHeight;En.setSize(n,e,!1),tt.aspect=n/e,tt.fov=n<e?82:68,tt.updateProjectionMatrix()}function y2(){let n=new ei,e=new ei,t=new Mt,i=new Mt,s="#1b1b1d",r="#c9ccd0",o="#1f7a4d",a="#8d6247",c="#f1ede2",l=new Co([[-.33,.03,-.13],[-.24,.035,-.04],[-.1,.02,.02],[0,0,.03],[.1,.02,.02],[.24,.035,-.04],[.33,.03,-.13]].map(p=>new D(...p)));t.add(new _c(l,30,.0125,8),r),t.add(new Zt(.021,.021,.12,10),s,ne(0,-.04,.03)),t.add(new St(.05,.045,.07),s,ne(0,0,.03));for(let p of[-1,1]){let x=ne(p*.3,.034,-.095,0,p*-.72,0),g=(m,y,_)=>t.add(m,y,x.clone().multiply(_));g(new Zt(.018,.018,.13,10),s,ne(0,0,-.02,Math.PI/2)),g(new St(.012,.01,.13),r,ne(-p*.012,-.018,.06,.12,-p*.25)),g(new On(.045,12,9),a,ne(0,.014,-.028,0,0,0,[.92,.62,1.12]));for(let m=0;m<4;m++)g(new ni(.0115,.034,3,7),a,ne(p*.024-p*.004,.004,-.062+m*.023,0,0,p*.55));g(new ni(.0125,.036,3,7),a,ne(-p*.022,.004,.012,Math.PI/2,-p*.4,0)),t.add(new Zt(.036,.075,.95,14),c,ne(p*.375,-.045,-.61,Math.PI/2-.12,-p*.12,0)),t.add(new Zt(.03,.034,.06,10),a,ne(p*.325,.03,-.15,Math.PI/2-.12,-p*.2,0))}t.add(new Zt(.026,.026,.02,16),"#b9bcc0",ne(.09,.045,.02)),t.add(new On(.026,14,7,0,7,0,1.5),"#d8dadd",ne(.09,.052,.02)),t.add(new St(.2,.12,.012),"#8a5a34",ne(0,-.12,.13));for(let p=0;p<4;p++){t.add(new St(.34,.012,.012),"#9c6b3f",ne(0,-.06-p*.045,.33)),t.add(new St(.34,.012,.012),"#9c6b3f",ne(0,-.06-p*.045,.11));for(let x of[-1,1])t.add(new St(.012,.012,.22),"#8a5a34",ne(x*.17,-.06-p*.045,.22))}for(let p=0;p<9;p++)for(let x of[.11,.33])t.add(new St(.01,.17,.01),"#8a5a34",ne(-.16+p*.04,-.13,x));t.add(new St(.33,.01,.22),"#7a4e2c",ne(0,-.21,.22)),t.add(new sn(.055,1),"#d98a2b",ne(-.07,-.15,.2)),t.add(new sn(.055,1),"#c9a63a",ne(.03,-.16,.25)),t.add(new sn(.05,1),"#d98a2b",ne(.08,-.16,.17));for(let p of[-1,1])t.add(new Zt(.012,.012,.7,7),o,ne(p*.055,-.42,.17,-.3,0,0,[1,1.2,1]));e.add(new ot(t.geo(),gt.solid)),e.position.set(0,1.14,.72);let h=new ei,u=.335;i.add(new Mi(u,.021,7,36),s),i.add(new Mi(u-.024,.009,5,36),r);for(let p=0;p<14;p++)i.add(new St(.003,u*2-.05,.003),r,ne(0,0,0,0,0,p*Math.PI/14));let f=new ot(i.geo(),gt.solid);f.rotation.y=Math.PI/2,h.add(f),h.position.set(0,-.8,.36),e.add(h);let d=new Mt;return d.add(new Zt(.017,.017,.75,8),o,ne(0,.8,.28,1.25)),n.add(new ot(d.geo(),gt.solid)),n.add(e),n.traverse(p=>{p.isMesh&&(p.castShadow=!0)}),n.userData={bar:e,w:h},n}var an={},fn=null,Kn=null,Hf=!1;function M2(){addEventListener("keydown",r=>{r.metaKey||r.ctrlKey||(an[r.code]=1,/Arrow|Space/.test(r.code)&&r.preventDefault(),ha(),r.code==="KeyM"&&R0(),r.code==="KeyP"&&Ri&&(Ri.ouvert()?Ri.fermer():Ri.ouvrir()),r.code==="Escape"&&Ri&&Ri.fermer(),r.code==="Escape"&&(lt("#map").hidden=!0),r.code==="KeyR"&&A2(),w0())}),addEventListener("keyup",r=>an[r.code]=0),addEventListener("blur",()=>{for(let r in an)an[r]=0});let n=lt("#view"),e=lt("#stick"),t=lt("#stick i");n.addEventListener("pointerdown",r=>{ha(),n.setPointerCapture(r.pointerId),r.pointerType!=="mouse"&&!fn&&r.clientX<innerWidth*.55?(fn={id:r.pointerId,x:r.clientX,y:r.clientY,dx:0,dy:0},e.style.left=r.clientX+"px",e.style.top=r.clientY+"px",e.classList.add("on"),w0()):Kn||(Kn={id:r.pointerId,x:r.clientX,y:r.clientY})}),n.addEventListener("pointermove",r=>{if(fn&&r.pointerId===fn.id){let o=(r.clientX-fn.x)/56,a=(r.clientY-fn.y)/56,c=Math.max(1,Math.hypot(o,a));fn.dx=o/c,fn.dy=a/c,t.style.transform=`translate(${fn.dx*44}px,${fn.dy*44}px)`}else Kn&&r.pointerId===Kn.id&&(O.lx=Oe(O.lx-(r.clientX-Kn.x)*.0045,-2.7,2.7),O.ly=Oe(O.ly-(r.clientY-Kn.y)*.0035,-.7,.9),Kn.x=r.clientX,Kn.y=r.clientY,Kn.t=1)});let i=r=>{fn&&r.pointerId===fn.id&&(fn=null,e.classList.remove("on"),e.style.left=e.style.top="",t.style.transform=""),Kn&&r.pointerId===Kn.id&&(Kn=null)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i);let s=lt("#brake");s.onpointerdown=r=>{Hf=!0,s.setPointerCapture(r.pointerId)},s.onpointerup=s.onpointercancel=()=>Hf=!1,n.addEventListener("contextmenu",r=>r.preventDefault()),lt("#mini").onclick=R0,lt("#close").onclick=()=>lt("#map").hidden=!0,lt("#snd").onclick=()=>{ha(),Dt.on=!Dt.on,lt("#snd").textContent=Dt.on?"Son activ\xE9":"Son coup\xE9"},addEventListener("resize",D0)}var E0=0,w0=()=>{O.mode==="ride"&&!E0&&(E0=1,setTimeout(()=>lt("#help").classList.add("off"),3500))},Dt={on:!0};function ha(){if(Dt.c){Dt.c.state==="suspended"&&Dt.c.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;let e=Dt.c=new n,t=e.createBuffer(1,e.sampleRate*4,e.sampleRate),i=t.getChannelData(0),s=0;for(let o=0;o<i.length;o++)s=s*.96+(Math.random()*2-1)*.2,i[o]=s;let r=(o,a,c)=>{let l=e.createBufferSource(),h=e.createBiquadFilter(),u=e.createGain();return l.buffer=t,l.loop=!0,h.type=o,h.frequency.value=a,h.Q.value=c,u.gain.value=0,l.connect(h).connect(u).connect(e.destination),l.start(0,Math.random()*3),{g:u.gain,f:h.frequency}};Dt.wind=r("bandpass",420,.5),Dt.sea=r("lowpass",520,.3),Dt.tyre=r("highpass",1500,.4),Dt.pluie=r("highpass",900,.2)}var Gf=0;function b2(n){if(!Dt.wind)return;let e=Dt.c.currentTime,t=Dt.on&&O.mode==="ride"?1:0,i=Math.abs(O.v);Dt.wind.g.setTargetAtTime(t*(.015+i*i*.0022),e,.2),Dt.wind.f.setTargetAtTime(300+i*45,e,.2),Dt.tyre.g.setTargetAtTime(t*i*.007*(O.off?2.2:1),e,.1),Dt.pluie.g.setTargetAtTime(t*Fe.pluie.value*.16,e,.6),Dt.sea.g.setTargetAtTime(t*(.03+.42*Gf*(.62+.38*Math.sin(n*.7))),e,.3)}var Df=.42;function S2(){let n=0;for(let e=0;e<3;e++){let t=!1;for(let i of Yo.near(O.x,O.z,2)){let s=i.length,r=1e9,o=0,a=0;for(let g=0;g<s;g+=2){let m=(g+2)%s,y=i[m]-i[g],_=i[m+1]-i[g+1],v=Oe(((O.x-i[g])*y+(O.z-i[g+1])*_)/(y*y+_*_||1),0,1),w=i[g]+y*v,S=i[g+1]+_*v,T=Math.hypot(O.x-w,O.z-S);T<r&&(r=T,o=w,a=S)}let c=zo(i,O.x,O.z);if(!c&&r>=Df)continue;let l=(O.x-o)/(r||1),h=(O.z-a)/(r||1);c&&(l=-l,h=-h),O.x=o+l*Df,O.z=a+h*Df,t=!0;let u=Math.sin(O.a)*l+Math.cos(O.a)*h;n=Math.max(n,-u*Math.sign(O.v||1));let f=-h,d=l,p=Math.sign(f*Math.sin(O.a)+d*Math.cos(O.a))||1,x=Math.atan2(f*p,d*p);O.a+=Math.atan2(Math.sin(x-O.a),Math.cos(x-O.a))*.09}if(!t)break}n>.15&&(O.v*=1-Oe(n,0,.9)*.5)}function E2(n){let e=an.ArrowUp||an.KeyW?1:0,t=an.ArrowDown||an.KeyS?1:0,i=(an.ArrowRight||an.KeyD?1:0)-(an.ArrowLeft||an.KeyA?1:0);fn&&(e=Oe(-fn.dy*1.3+.15,0,1),t=fn.dy>.55?1:0,i=Math.sign(fn.dx)*Math.max(0,Math.abs(fn.dx)-.12)/.88);let s=an.Space||Hf,r=an.ShiftLeft||an.ShiftRight;O.st+=(i-O.st)*(1-Math.exp(-n*(i?4.5:8)));let o=O.road=Pn(O.x,O.z,14,4);O.off=!o||o.d>o.s.w/2+1.6;let a=Math.sin(O.a),c=Math.cos(O.a),l=(Be(O.x+a*1.4,O.z+c*1.4)-Be(O.x-a*1.4,O.z-c*1.4))/2.8,h=(r?15:9.5)*(O.off?.6:1)*Oe(1-l*2.2,.42,1.5);e&&(O.v+=(O.v<h?3.4*e*(1-Math.max(0,O.v)/h)+1*e:0)*n),O.v-=Oe(l,-.25,.25)*3.2*n*(O.v>.4?1:0),O.v-=O.v*(e?.02:.16)*n+(O.off?Math.sign(O.v)*.35*n:0),s||t&&O.v>.2?O.v-=Math.sign(O.v)*Math.min(Math.abs(O.v),9*n):t&&(O.v=Math.max(-1.6,O.v-2.4*n)),!e&&!t&&Math.abs(O.v)<.12&&(O.v=0),O.v=Math.min(O.v,19);let u=Math.abs(O.v);O.a-=O.st*Math.sign(O.v||1)*1.75*Math.min(1,u/2.2+(i&&u<.6?.42:0))/(1+u*.115)*n;for(let _ of ma.cars){if(!_.R)continue;let v=O.x-_.x,w=O.z-_.z;if(v*v+w*w>16)continue;let S=Math.cos(_.a),T=Math.sin(_.a),I=v*S-w*T,M=v*T+w*S;if(Math.abs(I)<1.2&&Math.abs(M)<2.5){let b=1.2-Math.abs(I),A=2.5-Math.abs(M);if(b<A){let L=Math.sign(I||1)*b;O.x+=L*S,O.z-=L*T}else{let L=Math.sign(M||1)*A;O.x+=L*T,O.z+=L*S}O.v*=.6}}let f=O.x,d=O.z;O.x+=Math.sin(O.a)*O.v*n,O.z+=Math.cos(O.a)*O.v*n,S2();let p=26;(O.x<Z.x0+p||O.x>Z.x1-p||O.z<Z.z0+p||O.z>Z.z1-p)&&(O.x=Oe(O.x,Z.x0+p,Z.x1-p),O.z=Oe(O.z,Z.z0+p,Z.z1-p),O.v*=.8,yl("Fin de la zone","Le reste de Ngazidja viendra plus tard. Fais demi-tour.")),Be(O.x,O.z)<.25&&(O.x=f,O.z=d,O.v*=-.25,yl("C\u2019est la mer !","Le v\xE9lo ne flotte pas.")),O.dist+=Math.abs(O.v)*n,O.wheel+=O.v*n/.335,e&&(O.ped+=n*(3+u*.55));let x=.55,g=Be(O.x+a*x,O.z+c*x),m=Be(O.x-a*x,O.z-c*x),y=(g+m)/2+(O.off?.05:.17);O.y=Math.abs(O.y-y)>3?y:et(O.y,y,1-Math.exp(-n*16)),O.pitch=et(O.pitch,Math.atan2(g-m,x*2),1-Math.exp(-n*7)),O.roll=et(O.roll,O.st*Math.min(.24,u*.026),1-Math.exp(-n*6)),!Kn&&u>1&&(O.lx*=Math.exp(-n*1.5),O.ly*=Math.exp(-n*1.5))}var T0=new Xt(0,0,0,"YXZ");function U0(n,e){let t=Math.sin(O.ped*2)*.008*Oe(O.v/5,0,1),i=O.off?Math.sin(O.dist*7)*.006:0;n.set(O.x-Math.sin(O.a)*.12,O.y+1.63+t+i,O.z-Math.cos(O.a)*.12),T0.set(O.pitch*.8-.17+O.ly,O.a+Math.PI+O.lx,-O.roll*.75+Math.sin(O.ped)*.004),e.setFromEuler(T0)}function w2(){let n=ls.userData;ls.position.set(O.x,O.y,O.z),ls.rotation.set(-O.pitch,O.a,O.roll*.8,"YXZ"),n.bar.rotation.y=-O.st*.38,n.w.children[0].rotation.set(0,Math.PI/2,0),n.w.rotation.x=O.wheel}var fa=new D,oa=new D,Uf=new $t,Nf=new $t,Bn=null;function da(n,e,t,i,s=0){O.x=n,O.z=e,O.a=t,O.v=O.st=O.lx=O.ly=O.roll=O.pitch=0,O.y=Be(n,e)+.17,Bn={t:0,dur:i,arc:s,p:tt.position.clone(),q:tt.quaternion.clone()},O.mode="fly",ls.visible=!1,document.body.classList.remove("riding")}function T2(n){Bn.t+=Math.min(n,.05);let e=Oe(Bn.t/Bn.dur,0,1),t=e*e*e*(e*(e*6-15)+10);U0(oa,Nf);let i=Ts(0,.86,e),s=Bn.p.y,r=oa.y+(s-oa.y)*Math.pow(1-t,1.35)+Math.sin(e*Math.PI)**2*Bn.arc;tt.position.set(et(Bn.p.x,oa.x,i),r,et(Bn.p.z,oa.z,i));let o=Be(tt.position.x,tt.position.z)+et(14,1.4,Ts(.8,1,e));tt.position.y<o&&(tt.position.y=o),fa.set(O.x+Math.sin(O.a)*14,O.y+1.2,O.z+Math.cos(O.a)*14);let a=new Je().lookAt(tt.position,fa,tt.up);Uf.setFromRotationMatrix(a),tt.position.distanceTo(fa)<6&&Uf.copy(Nf);let c=Ts(0,.35,e);tt.quaternion.copy(Bn.q).slerp(Uf,c).slerp(Nf,Ts(.72,1,e)),e>=1&&(O.mode="ride",Bn=null,ls.visible=!0,document.body.classList.add("riding"),aa=ca=0)}function N0(n,e,t,i){let s=i===0&&Pn(n,e,170,0)||Pn(n,e,160,1)||Pn(n,e,400,2);if(!s)return[n,e,t||0];let r=Math.atan2(s.s.dx,s.s.dz);t===void 0&&s.d>3&&(t=Math.atan2(n-s.x,e-s.z)),t!==void 0&&Math.cos(r-t)<0&&(r+=Math.PI);let o=Math.min(1.6,s.s.w*.22);return[s.x-Math.cos(r)*o,s.z+Math.sin(r)*o,r]}function kf(n,e,t,i){lt("#map").hidden=!0,ha();let[s,r,o]=N0(n,e,t,i),a=Math.hypot(s-O.x,r-O.z);da(s,r,o,Oe(2.6+a/900,3,6.5),Oe(a*.35,60,900))}function A0(n){lt("#map").hidden=!0,ha();let e=Math.hypot(n[0]-O.x,n[1]-O.z);da(...n,Oe(2.6+e/900,3,6.5),Oe(e*.35,60,900))}function A2(){if(O.mode!=="ride")return;let[n,e,t]=N0(O.x,O.z,O.a);O.x=n,O.z=e,O.a=t,O.v=0}var on=3,cs;function R2(){let n=cs=document.createElement("canvas");n.width=Math.ceil((Z.x1-Z.x0)/on),n.height=Math.ceil((Z.z1-Z.z0)/on);let e=n.getContext("2d"),t=Z.nx,i=new ImageData(Z.nx,Z.nz),s=[[222,211,189],[176,190,132],[128,160,102],[240,224,180],[120,112,104]];for(let a=0;a<Z.H.length;a++){let c=Z.H[a],l=c<0?[92,160,186]:s[Z.G[a]],h=c<0?1+Math.max(c,-20)*.012:Oe(1+((Z.H[a+1]||c)-c)*.05,.8,1.15);i.data.set([l[0]*h,l[1]*h,l[2]*h,255],a*4)}let r=document.createElement("canvas");r.width=t,r.height=Z.nz,r.getContext("2d").putImageData(i,0,0),e.drawImage(r,-Z.cell/on/2,-Z.cell/on/2,t*Z.cell/on,Z.nz*Z.cell/on);let o=lm();o&&e.drawImage(o.img,(o.x0-Z.x0)/on,(o.z0-Z.z0)/on,o.size/on,o.size/on),e.lineCap=e.lineJoin="round";for(let[a,c]of[[1,"#5b4f3e"],[0,"#fffdf5"]])for(let l of er)if(!(l.c>2)){e.strokeStyle=!a&&l.c===0?"#f6cf6b":c,e.lineWidth=[3.6,2,1.2][l.c]+a*1.2,e.beginPath();for(let h=0;h<l.p.length;h+=2)e.lineTo((l.p[h]-Z.x0)/on,(l.p[h+1]-Z.z0)/on);e.stroke()}}function C2(){let n=lt("#mini"),e=n.getContext("2d"),t=n.width;e.save(),e.fillStyle="#5ca0ba",e.fillRect(0,0,t,t),e.translate(t/2,t*.62),e.rotate(O.a-Math.PI),e.scale(1.5,1.5),e.drawImage(cs,-(O.x-Z.x0)/on,-(O.z-Z.z0)/on),e.restore(),e.fillStyle="#c0392b",e.strokeStyle="#fff",e.lineWidth=3,e.beginPath(),e.moveTo(t/2,t*.62-13),e.lineTo(t/2+9,t*.62+9),e.lineTo(t/2,t*.62+4),e.lineTo(t/2-9,t*.62+9),e.closePath(),e.stroke(),e.fill()}var F0;function R0(){if(O.mode!=="ride")return;lt("#map").hidden=!1;let n=lt("#big"),e=n.getBoundingClientRect(),t=Math.min(2,devicePixelRatio);n.width=e.width*t,n.height=e.height*t;let i=n.getContext("2d"),s=Math.min(n.width/cs.width,n.height/cs.height),r=(n.width-cs.width*s)/2,o=(n.height-cs.height*s)/2;F0={k:s,ox:r,oy:o,d:t},i.fillStyle="rgb(70,122,141)",i.fillRect(0,0,n.width,n.height),i.drawImage(cs,r,o,cs.width*s,cs.height*s);let a=h=>r+(h-Z.x0)/on*s,c=h=>o+(h-Z.z0)/on*s;i.font=`600 ${12*t}px Figtree,"Segoe UI",sans-serif`,i.textAlign="center",i.lineJoin="round";let l=[];for(let h of ai){let u=a(h.x),f=c(h.z);i.fillStyle="#c0392b",i.strokeStyle="#fff",i.lineWidth=2*t,i.beginPath(),i.arc(u,f,5*t,0,7),i.fill(),i.stroke();let d=i.measureText(h.n).width,p=[u-d/2,f-20*t,u+d/2,f-6*t];l.some(x=>p[0]<x[2]&&p[2]>x[0]&&p[1]<x[3]&&p[3]>x[1])||(l.push(p),i.lineWidth=3.5*t,i.strokeText(h.n,u,f-9*t),i.fillStyle="#2b2620",i.fillText(h.n,u,f-9*t))}if(io)for(let h of io.marques()){let u=a(h.x),f=c(h.z);i.fillStyle=h.c,i.strokeStyle="#1c2a30",i.lineWidth=2.5*t,i.beginPath(),i.arc(u,f,7*t,0,7),i.fill(),i.stroke(),i.lineWidth=3.5*t,i.strokeStyle="#fff",i.strokeText(h.n,u,f+22*t),i.fillStyle="#2b2620",i.fillText(h.n,u,f+22*t)}i.save(),i.translate(a(O.x),c(O.z)),i.rotate(Math.PI-O.a),i.fillStyle="#17324a",i.strokeStyle="#fff",i.beginPath(),i.moveTo(0,-11*t),i.lineTo(7*t,8*t),i.lineTo(0,4*t),i.lineTo(-7*t,8*t),i.closePath(),i.stroke(),i.fill(),i.restore()}var ai=[];function P2(){let n=(a,c,l,h)=>{let u=Z.pois.find(f=>c.test(f[1]));u&&ai.push({n:a,x:u[2],z:u[3],look:l,info:h})};n("Ancienne Mosqu\xE9e du Vendredi",/^Ancienne Mosqu/,void 0,"Au bord du vieux port, elle remonte \xE0 1427."),n("Grande Mosqu\xE9e",/^Grande Mosquée$/,void 0,"La nouvelle mosqu\xE9e du Vendredi (1998), au pied de la m\xE9dina.");let e=Jr.find(a=>a.k===21),t=ai.find(a=>a.n==="Grande Mosqu\xE9e");e&&t&&(t.x=e.cx,t.z=e.cz),n("March\xE9 Volo-Volo",/Volovolo/i,void 0,"Le grand march\xE9 de Moroni.");let i=(a,c)=>{for(let l of[-2,0,2])for(let h of[-2,0,2])if(zt(a+l,c+h)&1)return!1;return Be(a,c)>.8},s=(a,c,l,h=34)=>{let u=null;for(let f=h;f>8&&!u;f-=2)for(let d of[0,.12,-.12,.25,-.25,.4,-.4,.6,-.6]){let[p,x]=c.monde(d*c.w,c.d/2+f);if(!i(p,x))continue;let g=!0;for(let m=2;m<f-6&&g;m+=2)for(let y of[-.22,0,.22]){let[_,v]=c.monde(d*c.w*(1-m/f*.5)+y*m,c.d/2+f-m);zt(_,v)&1&&(g=!1)}if(g){u=[p,x];break}}u||(u=c.monde(0,c.d/2+12)),ai.push({n:a,x:c.x,z:c.z,info:l,pose:[...u,Math.atan2(c.x-u[0],c.z-u[1])]})};s("Place Badjanani",{x:25,z:38,d:0,monde:()=>[25,20]},"Le c\u0153ur de la m\xE9dina, l\xE0 o\xF9 se f\xEAtent les grands mariages.",0),ai[ai.length-1].pose=[27,19,Math.atan2(17.5-27,32)],s("Place de France",wi.banqueFrance,"Le rond-point des banques, au centre-ville."),s("Banque centrale",wi.banqueCentrale,"",34),s("Palais de Justice",wi.justice,"",34),s("Mus\xE9e des Comores",wi.musee,"L\u2019histoire et les objets de l\u2019archipel.",34),s("H\xF4pital El Maarouf",wi.hopital,"Le nouvel h\xF4pital, avec son toit en vague.",84),s("Palais du Peuple",wi.palaisPeuple,"La grande salle des assembl\xE9es, \xE0 Hamramba.",70),s("Palais Kavhiridjewo",wi.kavhiridjewo,"Les ruines du palais des sultans du Bambao, \xE0 Iconi.",34),n("Universit\xE9",/^Université des Comores/),n("Corniche",/^Café de la Corniche/,void 0,"La route du bord de mer."),n("Gare du Nord",/^Gare du Nord/),n("Itsandra",/Itsandra Sim|^Sim Sim/,void 0,"Le village voisin, avec sa plage."),n("Iconi",/Poste d.Iconi/,void 0,"L\u2019ancienne capitale du Bambao."),n("Mvouni",/^Mvouni/),n("Hamramba",/^École Française/);let r=ai.find(a=>/Volo/.test(a.n));if(r){let a=-1;for(let c=0;c<6.28;c+=.1)for(let l=10;l<125;l+=12){let h=Pn(r.x+Math.cos(c)*l,r.z+Math.sin(c)*l,9,1);if(h)for(let u of[0,Math.PI]){let f=Math.atan2(h.s.dx,h.s.dz)+u,d=h.x-Math.cos(f)*1.2,p=h.z+Math.sin(f)*1.2,x=0;for(let g of Bi.pools[3].h.near(d,p,50)){let m=g[0]-d,y=g[2]-p,_=Math.hypot(m,y);_<48&&(m*Math.sin(f)+y*Math.cos(f))/_>.8&&!(zt(d+m/2,p+y/2)&1)&&(x+=1.5-_/48)}x>a&&(a=x,r.pose=[d,p,f])}}}let o=lt("#list");for(let a of ai){let c=document.createElement("button");c.textContent=a.n,c.onclick=()=>a.pose?A0(a.pose):kf(a.x,a.z,a.look,a.info?0:1),o.append(c)}lt("#big").onclick=a=>{let c=a.target.getBoundingClientRect(),l=F0,h=((a.clientX-c.left)*l.d-l.ox)/l.k*on+Z.x0,u=((a.clientY-c.top)*l.d-l.oy)/l.k*on+Z.z0;if(!(h<Z.x0||h>Z.x1||u<Z.z0||u>Z.z1)){for(let f of ai)if(Math.hypot(f.x-h,f.z-u)<14*l.d/l.k*on){if(f.pose)return A0(f.pose);h=f.x,u=f.z;break}kf(h,u)}}}var C0,Ff="";function yl(n,e){if(Ff===n)return;Ff=n;let t=lt("#toast");t.innerHTML="";let i=document.createElement("b");i.textContent=n,t.append(i,e||""),t.classList.add("on"),clearTimeout(C0),C0=setTimeout(()=>{t.classList.remove("on"),setTimeout(()=>Ff="",4e3)},4200)}var P0=new Set,zf=0;function I2(n){if(zf+=n,lt("#kmh").textContent=Math.round(Math.abs(O.v)*3.6),zf<.12)return;zf=0,C2();let e=O.road,t="",i=750;for(let o of Z.pois)if(o[0]==="q"){let a=Math.hypot(o[2]-O.x,o[3]-O.z);a<i&&o[1]!=="Moroni"&&(i=a,t=o[1])}let s=e&&e.s.n?e.s.n:"";lt("#street").textContent=s||t||"Moroni",lt("#area").textContent=s&&t?t:s?"Moroni":"";for(let o of ai)o.info&&!P0.has(o.n)&&Math.hypot(o.x-O.x,o.z-O.z)<60&&(P0.add(o.n),yl(o.n,o.info));let r=0;for(let o=0;o<6.2;o+=.785)for(let a of[25,70,140])Be(O.x+Math.cos(o)*a,O.z+Math.sin(o)*a)<0&&(r+=a===25?.3:a===70?.14:.06);Gf=Math.min(1,r)}function L2(){if(!Ot.castShadow)return;let n=tt.position.y-Be(tt.position.x,tt.position.z),e=Oe(45+n*1.3,58,1500),t=Ot.shadow.camera,i=fa.set(0,0,-1).applyQuaternion(tt.quaternion);i.y=0,i.normalize();let s=tt.position.x+i.x*e*.68,r=tt.position.z+i.z*e*.68,o=2*e/Ot.shadow.mapSize.x*4;s=Math.round(s/o)*o,r=Math.round(r/o)*o;let a=Be(s,r);Math.abs(t.right-e)>e*.02&&(t.left=t.bottom=-e,t.right=t.top=e,t.near=1,t.far=e*6+600,t.updateProjectionMatrix()),Ot.shadow.normalBias=Oe(e*.0016,.05,1.2),Ot.target.position.set(s,a,r),Ot.position.copy(Ps).multiplyScalar(e*3+200).add(Ot.target.position),Ot.target.updateMatrixWorld()}var la=!1,Ml=0;function D2(){let n=Date.now()+(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&+rr.get("decal")||0)*6e4,e=e0(n),t=lt("#bande"),i=lt("#priere");if(e&&e.bientot){let s=e.bientot,r=Math.max(1,Math.ceil((s.debut-n)/6e4));t.textContent=`La pri\xE8re de ${s.nom} commence dans ${r} min (${Qr(s.debut)}, ${Ko()}). Le jeu s\u2019arr\xEAtera \xE0 ce moment-l\xE0 pour que chacun aille prier, et reprendra vers ${Qr(s.fin)}.`,t.hidden=!1}else t.hidden=!0;document.body.classList.toggle("bande",!t.hidden),la=!!(e&&e.ferme),i.hidden=!la;for(let s of["#ecop","#fxp","#map","#act"])lt(s).inert=la;if(la){let s=e.ferme;lt("#pr-t").textContent=`C\u2019est l\u2019heure de la pri\xE8re de ${s.nom}`,lt("#pr-m").innerHTML="",lt("#pr-m").append("Va prier, le jeu est en pause jusqu\u2019\xE0 ",Object.assign(document.createElement("b"),{textContent:Qr(s.fin)}),`, ${Ko()}.`);for(let o in an)an[o]=0;Dt.c&&Dt.c.state==="running"&&Dt.c.suspend()}else Dt.c&&Dt.c.state==="suspended"&&document.hasFocus()&&Dt.c.resume()}var pa=null;function gl(n){if((n==="*"||n==="matiere")&&pa!==je.matiere){let e={...gt};pa=je.matiere,mf(pa),hn.traverse(t=>{for(let i in e)t.material===e[i]&&(t.material=gt[i]),t.customDepthMaterial===e[i]&&(t.customDepthMaterial=gt[i])})}if(n==="*"||n==="ombres"){let e=je.ombres?Th:No;En.shadowMap.type!==e&&(En.shadowMap.type=e,Ot.shadow.needsUpdate=!0,hn.traverse(t=>{if(t.material)for(let i of[].concat(t.material))i.needsUpdate=!0}))}}var U2=new D(-2500,1750,1500),N2=new D(420,60,-60),I0=0,Vf=0,xl=0,L0=0,F2=0;function z0(n){requestAnimationFrame(z0);let e=(n-Vf)/1e3;if(Vf=n,n-Ml>1e3&&(Ml=n,D2()),la)return;if(O.mode==="load"){if(n-L0<130)return;L0=n}let t=Oe(e,.001,O.mode==="load"?.2:.05);O.t+=t,Wt.time.value=O.t,O0(t),_2(Math.min(e,.25))}function O0(n){if(Wt.wave.value<xl&&(Wt.wave.value=Math.min(xl,Wt.wave.value+n*Math.max(260,(xl-Wt.wave.value)*1.4))),O.mode==="load"){I0+=n;let s=1-Math.exp(-I0*.03);tt.position.copy(U2).lerp(fa.set(-900,760,620),s),tt.lookAt(N2)}else O.mode==="fly"&&T2(n);if(O.mode==="ride"){let s=Math.ceil(n/.02);for(let r=0;r<s;r++)E2(n/s);w2(),U0(tt.position,tt.quaternion),I2(n)}io&&io.update(n,O.t);let e=tt.position.y-Math.max(0,Be(tt.position.x,tt.position.z)),t=O.mode==="ride"?.12:Oe(e*.05,.3,20);if(Math.abs(tt.near-t)>t*.1&&(tt.near=t,tt.updateProjectionMatrix()),ml.position.copy(tt.position),ua.position.x=tt.position.x,ua.position.z=tt.position.z,O.mode!=="load"){let s=O.mode==="ride"||Bn&&Bn.t/Bn.dur>.45;if(m0(O.x,O.z,vl[Bt].R,s),s&&x0(O.x,O.z),ma.update(n,O.x,O.z,O.t,O,O.mode==="fly"&&Bn.t<.1),Bi.wires.visible=e<120,O.mode==="ride"){let r=[9e3,7e3,6e3,5e3,4e3,3e3][Bt];for(let a of ia)a.visible=a.boundingSphere.center.distanceTo(tt.position)<r;let o=[9e3,6e3,4200,3e3,2300,1800][Bt];for(let a of qo){let c=a.geometry.boundingSphere;a.visible=c.center.distanceTo(tt.position)-c.radius<(a.userData.det?260:o)}}else{for(let r of ia)r.visible=!0;for(let r of qo)r.visible=!r.userData.det||e<250}Bi.boats.position.y=Math.sin(O.t*1.1)*.08,Bi.dhows.position.y=Math.sin(O.t*.8)*.12}O.mode!=="load"&&um(tt.position.x,tt.position.z,e<600),Hi.update(n,{S:O,traffic:ma,stalls:Bi&&Bi.stalls,h:e,onSlope:ll}),(++F2%[1,1,2,2,3,3][Bt]===0||Hi.update.pas)&&(L2(),Ot.shadow.needsUpdate=!0,Hi.update.pas=!1),b2(O.t),tt.updateMatrixWorld(),Fe.sunV.value.copy(Ps).transformDirection(tt.matrixWorldInverse);let i=Fe.mouille.value>.15&&O.mode==="ride"?Be(O.x,O.z)+.19:Gf>.02&&e<60?0:null;je.reflets&&O.mode==="ride"&&i!==null?Yp(En,hn,tt,i,[ls,Bi.wires,...Hi.cacher,...i?[]:[ua]],Bt<2?.5:.33,i?170:420):Fe.refOn.value=0,Jp(En,hn,tt,Ps,Math.abs(O.v),O.t,Bt,O.mode==="load"),Ri&&Ri.image(n)}var Of=()=>new Promise(n=>{let e=new MessageChannel;e.port1.onmessage=n,e.port2.postMessage(0)}),sr=()=>new Promise(n=>{let e=0,t=()=>e++||n();requestAnimationFrame(t),setTimeout(t,120)});function Bf(){let n=Jo();lt("#prlieu").textContent="Lieu des pri\xE8res : "+(n.choisi?n.geo?"ma position":n.nom:"\xE0 choisir")}async function z2(){n0()&&Mf(()=>{Ml=0,Bf()}),Bf(),lt("#prlieu").onclick=()=>Mf(()=>{Ml=0,Bf()}),En=new ac({canvas:lt("#view"),antialias:!0,powerPreference:"high-performance"}),En.shadowMap.enabled=!0,En.shadowMap.type=No,En.toneMapping=Rh,En.toneMappingExposure=1.02,En.info.autoReset=!0,hn=new ws,hn.fog=new cc(v2,6e-5),tt=new dn(68,1,8,6e4),Ot=new Ec("#ffe9c8",3.5),Ot.castShadow=!1,Ot.shadow.autoUpdate=!1,If=new Sc("#bcd7f2","#a8967a",1.8),hn.add(Ot,Ot.target,If),_l(Bt),Xp(Bt),Xr(),await Np(t=>Ls(t*.22,"Le relief de Ngazidja")),Ls(.24,"La photo vue du ciel"),await am(En),Sm(),Fp(),pa=je.matiere,mf(pa),km(hn),ml=Gm(),ua=Wm(),hn.add(ml,ua),Hi=Xm({renderer:En,scene:hn,camera:tt,sun:Ot,hemi:If,ciel:ml}),Ls(.3,"Les rues"),requestAnimationFrame(t=>{Vf=t,z0(t)}),await sr(),await sr(),document.body.classList.add("seen"),Bm(),await Of(),Hm(hn),await sr();let n=performance.now();for(let t of Om(hn))xl=t.d,Ls(.35+t.p*.4,`${Math.round(t.p*Z.nb).toLocaleString("fr-FR")} b\xE2timents`),performance.now()-n>45&&(await Of(),n=performance.now());qp(zp(),Z.x0,Z.z0),await sr();for(let t of p0(hn,En))Ls(.76+t*.16,"Cocotiers et manguiers"),performance.now()-n>45&&(await Of(),n=performance.now());Ls(.94,"March\xE9s, taxis et bateaux"),await sr(),Bi=g0(hn),ma=new cl(hn),ls=y2(),ls.visible=!1,hn.add(ls),Hi.preparer(),Hi.poserLampes([...Bi.lampes,...Lm]),Hi.creerFaisceaux(25),R2(),P2(),M2(),Ri=Kp(gl,()=>Bt,()=>Hi.pleuvoir()),lt("#fxb").onclick=()=>{lt("#map").hidden=!0,Ri.ouvrir()},gl("*"),io=M0({scene:hn,S:O,keys:an,toast:yl,places:ai}),Ls(.98,"On descend"),await sr();let e=O2();for(rr.has("pos")&&(e=rr.get("pos").split(",").map(Number));Wt.wave.value<3200;)await sr();Ls(1),document.body.classList.add("ready"),O.mode="fly",Ot.castShadow=!!vl[Bt].sh,rr.has("pos")?da(...e,.2):da(...e,8.5),window.G={S:O,eco:io,amb:Hi,FX:je,FXU:Fe,appliquerFX:gl,syncU:Xr,props:Bi,camera:tt,renderer:En,scene:hn,W:Z,goTo:kf,PLACES:ai,keys:an,tick:O0,TIERS:vl,setTier:_l,get tier(){return Bt},landmarks:Jr,lieux:wi,nearRoad:Pn,flyTo:da,traffic:ma,occAt:zt,far:ia}}function O2(){let n=Jr.find(o=>o.k===20),e=null,t=-1e9;for(let o=0;o<6.28;o+=.13)for(let a of[40,50,60,75,90,105]){let c=Pn(n.cx+Math.cos(o)*a,n.cz+Math.sin(o)*a,14,1);if(!c)continue;let l=Math.atan2(n.cx-c.x,n.cz-c.z),h=Math.atan2(c.s.dx,c.s.dz);Math.cos(h-l)<0&&(h+=Math.PI);let u=0;for(let p=.1;p<.85;p+=.05)zt(et(c.x,n.cx,p),et(c.z,n.cz,p))&1&&u++;let f=Math.hypot(n.cx-c.x,n.cz-c.z),d=Math.cos(h-l)*7-u*.6-(f<32?3:0)-(c.s.c,0);d>t&&(t=d,e=[c.x,c.z,h])}let[i,s,r]=e;return[i-Math.cos(r)*1.2,s+Math.sin(r)*1.2,r]}z2().catch(n=>{console.error(n),lt("#step").textContent=/WebGL/i.test(n.message)?"Ce navigateur ne sait pas afficher la 3D. Essaie avec Chrome ou Safari \xE0 jour.":"Le chargement a \xE9chou\xE9. V\xE9rifie ta connexion et recharge la page.",lt("#bar").style.display="none"})});export default B2();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

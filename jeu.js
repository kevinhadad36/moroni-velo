var _n=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Bg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function po(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function bn(n,e,t){return Math.max(e,Math.min(t,n))}function E1(n,e){return(n%e+e)%e}function iu(n,e,t){return(1-t)*n+t*e}function Bo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function im(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function w1(){let n=Ko("canvas");return n.style.display="block",n}function Xo(n){n in kd||(kd[n]=!0,console.warn(n))}function T1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function S1(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function A1(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Kr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ru(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function au(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Js.fromArray(n,r);let a=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),c=e.dot(Js),u=t.dot(Js),h=i.dot(Js);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>a)return!1}return!0}function _u(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function B1(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let u=c-127;u<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):u<-14?(i[c]=1024>>-u-14,i[c|256]=1024>>-u-14|32768,s[c]=-u-1,s[c|256]=-u-1):u<=15?(i[c]=u+15<<10,i[c|256]=u+15<<10|32768,s[c]=13,s[c|256]=13):u<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let u=c<<13,h=0;for(;(u&8388608)===0;)u<<=1,h-=8388608;u&=-8388609,h+=947912704,r[c]=u|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function O1(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=bn(n,-65504,65504),cs.floatView[0]=n;let e=cs.uint32View[0],t=e>>23&511;return cs.baseTable[t]+((e&8388607)>>cs.shiftTable[t])}function H1(n){let e=n>>10;return cs.uint32View[0]=cs.mantissaTable[cs.offsetTable[e]+(n&1023)]+cs.exponentTable[e],cs.floatView[0]}function V1(n,e,t,i,s,r,o,a){let c;if(e.side===Dn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Is,a),c===null)return null;ac.copy(a),ac.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(ac);return u<t.near||u>t.far?null:{distance:u,point:ac.clone(),object:n}}function cc(n,e,t,i,s,r,o,a,c,u){n.getVertexPosition(a,ic),n.getVertexPosition(c,sc),n.getVertexPosition(u,rc);let h=V1(n,e,t,i,ic,sc,rc,sp);if(h){let l=new W;ir.getBarycoord(sp,ic,sc,rc,l),s&&(h.uv=ir.getInterpolatedAttribute(s,a,c,u,l,new Ae)),r&&(h.uv1=ir.getInterpolatedAttribute(r,a,c,u,l,new Ae)),o&&(h.normal=ir.getInterpolatedAttribute(o,a,c,u,l,new W),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:u,normal:new W,materialIndex:0};ir.getNormal(ic,sc,rc,f.normal),h.face=f,h.barycoord=l}return h}function oo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Vn(n){let e={};for(let t=0;t<n.length;t++){let i=oo(n[t]);for(let s in i)e[s]=i[s]}return e}function G1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function om(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}function am(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Z1(n){let e=new WeakMap;function t(a,c){let u=a.array,h=a.usage,l=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,h),a.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:l}}function i(a,c,u){let h=c.array,l=c.updateRanges;if(n.bindBuffer(u,a),l.length===0)n.bufferSubData(u,0,h);else{l.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<l.length;d++){let p=l[f],g=l[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,l[f]=g)}l.length=f+1;for(let d=0,p=l.length;d<p;d++){let g=l[d];n.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,c),u.version=a.version}}return{get:s,remove:r,update:o}}function Py(n,e,t,i,s,r,o){let a=new Qe(0),c=r===!0?0:1,u,h,l=null,f=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function g(_){let y=!1,v=p(_);v===null?m(a,c):v&&v.isColor&&(m(v,1),y=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,y){let v=p(y);v&&(v.isCubeTexture||v.mapping===el)?(h===void 0&&(h=new je(new Mt(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:oo(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,M,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qs.copy(y.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(Qs)),h.material.toneMapped=xt.getTransfer(v.colorSpace)!==Nt,(l!==v||f!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,l=v,f=v.version,d=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(u===void 0&&(u=new je(new An(2,2),new pn({name:"BackgroundMaterial",uniforms:oo(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=v,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=xt.getTransfer(v.colorSpace)!==Nt,v.matrixAutoUpdate===!0&&v.updateMatrix(),u.material.uniforms.uvTransform.value.copy(v.matrix),(l!==v||f!==v.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,l=v,f=v.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null))}function m(_,y){_.getRGB(uc,om(n)),i.buffers.color.setClear(uc.r,uc.g,uc.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:g,addToRenderList:x}}function Iy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,C,H,Z,J){let N=!1,D=l(Z,H,C);r!==D&&(r=D,u(r.object)),N=d(b,Z,H,J),N&&p(b,Z,H,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,v(b,C,H,Z),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return n.createVertexArray()}function u(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function l(b,C,H){let Z=H.wireframe===!0,J=i[b.id];J===void 0&&(J={},i[b.id]=J);let N=J[C.id];N===void 0&&(N={},J[C.id]=N);let D=N[Z];return D===void 0&&(D=f(c()),N[Z]=D),D}function f(b){let C=[],H=[],Z=[];for(let J=0;J<t;J++)C[J]=0,H[J]=0,Z[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:H,attributeDivisors:Z,object:b,attributes:{},index:null}}function d(b,C,H,Z){let J=r.attributes,N=C.attributes,D=0,q=H.getAttributes();for(let F in q)if(q[F].location>=0){let A=J[F],V=N[F];if(V===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(V=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(V=b.instanceColor)),A===void 0||A.attribute!==V||V&&A.data!==V.data)return!0;D++}return r.attributesNum!==D||r.index!==Z}function p(b,C,H,Z){let J={},N=C.attributes,D=0,q=H.getAttributes();for(let F in q)if(q[F].location>=0){let A=N[F];A===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(A=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(A=b.instanceColor));let V={};V.attribute=A,A&&A.data&&(V.data=A.data),J[F]=V,D++}r.attributes=J,r.attributesNum=D,r.index=Z}function g(){let b=r.newAttributes;for(let C=0,H=b.length;C<H;C++)b[C]=0}function x(b){m(b,0)}function m(b,C){let H=r.newAttributes,Z=r.enabledAttributes,J=r.attributeDivisors;H[b]=1,Z[b]===0&&(n.enableVertexAttribArray(b),Z[b]=1),J[b]!==C&&(n.vertexAttribDivisor(b,C),J[b]=C)}function _(){let b=r.newAttributes,C=r.enabledAttributes;for(let H=0,Z=C.length;H<Z;H++)C[H]!==b[H]&&(n.disableVertexAttribArray(H),C[H]=0)}function y(b,C,H,Z,J,N,D){D===!0?n.vertexAttribIPointer(b,C,H,J,N):n.vertexAttribPointer(b,C,H,Z,J,N)}function v(b,C,H,Z){g();let J=Z.attributes,N=H.getAttributes(),D=C.defaultAttributeValues;for(let q in N){let F=N[q];if(F.location>=0){let K=J[q];if(K===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),K!==void 0){let A=K.normalized,V=K.itemSize,G=e.get(K);if(G===void 0)continue;let ce=G.buffer,X=G.type,B=G.bytesPerElement,U=X===n.INT||X===n.UNSIGNED_INT||K.gpuType===af;if(K.isInterleavedBufferAttribute){let z=K.data,j=z.stride,Y=K.offset;if(z.isInstancedInterleavedBuffer){for(let ie=0;ie<F.locationSize;ie++)m(F.location+ie,z.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ie=0;ie<F.locationSize;ie++)x(F.location+ie);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let ie=0;ie<F.locationSize;ie++)y(F.location+ie,V/F.locationSize,X,A,j*B,(Y+V/F.locationSize*ie)*B,U)}else{if(K.isInstancedBufferAttribute){for(let z=0;z<F.locationSize;z++)m(F.location+z,K.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let z=0;z<F.locationSize;z++)x(F.location+z);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let z=0;z<F.locationSize;z++)y(F.location+z,V/F.locationSize,X,A,V*B,V/F.locationSize*z*B,U)}}else if(D!==void 0){let A=D[q];if(A!==void 0)switch(A.length){case 2:n.vertexAttrib2fv(F.location,A);break;case 3:n.vertexAttrib3fv(F.location,A);break;case 4:n.vertexAttrib4fv(F.location,A);break;default:n.vertexAttrib1fv(F.location,A)}}}}_()}function E(){I();for(let b in i){let C=i[b];for(let H in C){let Z=C[H];for(let J in Z)h(Z[J].object),delete Z[J];delete C[H]}delete i[b]}}function M(b){if(i[b.id]===void 0)return;let C=i[b.id];for(let H in C){let Z=C[H];for(let J in Z)h(Z[J].object),delete Z[J];delete C[H]}delete i[b.id]}function R(b){for(let C in i){let H=i[C];if(H[b.id]===void 0)continue;let Z=H[b.id];for(let J in Z)h(Z[J].object),delete Z[J];delete H[b.id]}}function I(){w(),o=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function Ly(n,e,t){let i;function s(u){i=u}function r(u,h){n.drawArrays(i,u,h),t.update(h,i,1)}function o(u,h,l){l!==0&&(n.drawArraysInstanced(i,u,h,l),t.update(h,i,l))}function a(u,h,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=h[p];t.update(d,i,1)}function c(u,h,l,f){if(l===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)o(u[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,u,0,h,0,f,0,l);let p=0;for(let g=0;g<l;g++)p+=h[g]*f[g];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Dy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ii&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ri&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Wi&&!I)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=c(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let l=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:l,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:E,maxSamples:M}}function Uy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ai,a=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){let d=l.length!==0||f||i!==0||s;return s=f,i=l.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,f){t=h(l,f,0)},this.setState=function(l,f,d){let p=l.clippingPlanes,g=l.clipIntersection,x=l.clipShadows,m=n.get(l);if(!s||p===null||p.length===0||r&&!x)r?h(null):u();else{let _=r?0:i,y=_*4,v=m.clippingState||null;c.value=v,v=h(p,f,y,d);for(let E=0;E!==y;++E)v[E]=t[E];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(l,f,d,p){let g=l!==null?l.length:0,x=null;if(g!==0){if(x=c.value,p!==!0||x===null){let m=d+g*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<m)&&(x=new Float32Array(m));for(let y=0,v=d;y!==g;++y,v+=4)o.copy(l[y]).applyMatrix4(_,a),o.normal.toArray(x,v),x[v+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function Ny(n){let e=new WeakMap;function t(o,a){return a===Wu?o.mapping=to:a===qu&&(o.mapping=no),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wu||a===qu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let u=new Th(c.height);return u.fromEquirectangularTexture(n,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}function zy(n){let e=[],t=[],i=[],s=n,r=n-$r+1+ap.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-$r?c=ap[o-n+$r-1]:o===0&&(c=0),i.push(c);let u=1/(a-2),h=-u,l=1+u,f=[h,h,l,h,l,l,h,h,l,l,h,l],d=6,p=6,g=3,x=2,m=1,_=new Float32Array(g*p*d),y=new Float32Array(x*p*d),v=new Float32Array(m*p*d);for(let M=0;M<d;M++){let R=M%3*2/3-1,I=M>2?0:-1,w=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];_.set(w,g*p*M),y.set(f,x*p*M);let b=[M,M,M,M,M,M];v.set(b,m*p*M)}let E=new st;E.setAttribute("position",new It(_,g)),E.setAttribute("uv",new It(y,x)),E.setAttribute("faceIndex",new It(v,m)),e.push(E),s>$r&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function up(n,e,t){let i=new Gn(n,e,t);return i.texture.mapping=el,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Fy(n,e,t){let i=new Float32Array(sr),s=new W(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mf(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function hp(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mf(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function fp(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function mf(){return`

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
	`}function By(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,u=c===Wu||c===qu,h=c===to||c===no;if(u||h){let l=e.get(a),f=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ao(n)),l=u?t.fromEquirectangular(a,l):t.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),l.texture;if(l!==void 0)return l.texture;{let d=a.image;return u&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new ao(n)),l=u?t.fromEquirectangular(a):t.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),a.addEventListener("dispose",r),l.texture):null}}}return a}function s(a){let c=0,u=6;for(let h=0;h<u;h++)a[h]!==void 0&&c++;return c===u}function r(a){let c=a.target;c.removeEventListener("dispose",r);let u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Oy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Xo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Hy(n,e,t,i){let s={},r=new WeakMap;function o(l){let f=l.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);for(let p in f.morphAttributes){let g=f.morphAttributes[p];for(let x=0,m=g.length;x<m;x++)e.remove(g[x])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(l,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(l){let f=l.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER);let d=l.morphAttributes;for(let p in d){let g=d[p];for(let x=0,m=g.length;x<m;x++)e.update(g[x],n.ARRAY_BUFFER)}}function u(l){let f=[],d=l.index,p=l.attributes.position,g=0;if(d!==null){let _=d.array;g=d.version;for(let y=0,v=_.length;y<v;y+=3){let E=_[y+0],M=_[y+1],R=_[y+2];f.push(E,M,M,R,R,E)}}else if(p!==void 0){let _=p.array;g=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let E=y+0,M=y+1,R=y+2;f.push(E,M,M,R,R,E)}}else return;let x=new(im(f)?Lc:Ic)(f,1);x.version=g;let m=r.get(l);m&&e.remove(m),r.set(l,x)}function h(l){let f=r.get(l);if(f){let d=l.index;d!==null&&f.version<d.version&&u(l)}else u(l);return r.get(l)}return{get:a,update:c,getWireframeAttribute:h}}function ky(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function u(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),t.update(d,i,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];t.update(x,i,1)}function l(f,d,p,g){if(p===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<f.length;m++)u(f[m]/o,d[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,g,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*g[_];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=l}function Vy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Gy(n,e,t){let i=new WeakMap,s=new _t;function r(o,a,c){let u=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==l){let w=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let v=a.attributes.position.count*y,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*E*4*l),R=new ro(M,v,E,l);R.type=Wi,R.needsUpdate=!0;let I=y*4;for(let b=0;b<l;b++){let C=x[b],H=m[b],Z=_[b],J=v*E*4*b;for(let N=0;N<C.count;N++){let D=N*I;d===!0&&(s.fromBufferAttribute(C,N),M[J+D+0]=s.x,M[J+D+1]=s.y,M[J+D+2]=s.z,M[J+D+3]=0),p===!0&&(s.fromBufferAttribute(H,N),M[J+D+4]=s.x,M[J+D+5]=s.y,M[J+D+6]=s.z,M[J+D+7]=0),g===!0&&(s.fromBufferAttribute(Z,N),M[J+D+8]=s.x,M[J+D+9]=s.y,M[J+D+10]=s.z,M[J+D+11]=Z.itemSize===4?s.w:1)}}f={count:l,texture:R,size:new Ae(v,E)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<u.length;g++)d+=u[g];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",u)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Wy(n,e,t,i){let s=new WeakMap;function r(c){let u=i.render.frame,h=c.geometry,l=e.get(c,h);if(s.get(l)!==u&&(e.update(l),s.set(l,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return l}function o(){s=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}function mo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=pp[s];if(r===void 0&&(r=new Float32Array(s),pp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function nl(n,e){let t=mp[e];t===void 0&&(t=new Int32Array(e),mp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2fv(this.addr,e),gn(t,e)}}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;n.uniform3fv(this.addr,e),gn(t,e)}}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4fv(this.addr,e),gn(t,e)}}function Zy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;vp.set(i),n.uniformMatrix2fv(this.addr,!1,vp),gn(t,i)}}function Jy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;xp.set(i),n.uniformMatrix3fv(this.addr,!1,xp),gn(t,i)}}function jy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;gp.set(i),n.uniformMatrix4fv(this.addr,!1,gp),gn(t,i)}}function Ky(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2iv(this.addr,e),gn(t,e)}}function e2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3iv(this.addr,e),gn(t,e)}}function t2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4iv(this.addr,e),gn(t,e)}}function n2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function i2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2uiv(this.addr,e),gn(t,e)}}function s2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3uiv(this.addr,e),gn(t,e)}}function r2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4uiv(this.addr,e),gn(t,e)}}function o2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(dp.compareFunction=nm,r=dp):r=cm,t.setTexture2D(e||r,s)}function a2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||um,s)}function c2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||hm,s)}function l2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||lm,s)}function u2(n){switch(n){case 5126:return qy;case 35664:return Xy;case 35665:return Yy;case 35666:return $y;case 35674:return Zy;case 35675:return Jy;case 35676:return jy;case 5124:case 35670:return Ky;case 35667:case 35671:return Qy;case 35668:case 35672:return e2;case 35669:case 35673:return t2;case 5125:return n2;case 36294:return i2;case 36295:return s2;case 36296:return r2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return c2;case 36289:case 36303:case 36311:case 36292:return l2}}function h2(n,e){n.uniform1fv(this.addr,e)}function f2(n,e){let t=mo(e,this.size,2);n.uniform2fv(this.addr,t)}function d2(n,e){let t=mo(e,this.size,3);n.uniform3fv(this.addr,t)}function p2(n,e){let t=mo(e,this.size,4);n.uniform4fv(this.addr,t)}function m2(n,e){let t=mo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function g2(n,e){let t=mo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function x2(n,e){let t=mo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function v2(n,e){n.uniform1iv(this.addr,e)}function y2(n,e){n.uniform2iv(this.addr,e)}function _2(n,e){n.uniform3iv(this.addr,e)}function M2(n,e){n.uniform4iv(this.addr,e)}function b2(n,e){n.uniform1uiv(this.addr,e)}function E2(n,e){n.uniform2uiv(this.addr,e)}function w2(n,e){n.uniform3uiv(this.addr,e)}function T2(n,e){n.uniform4uiv(this.addr,e)}function S2(n,e,t){let i=this.cache,s=e.length,r=nl(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||cm,r[o])}function A2(n,e,t){let i=this.cache,s=e.length,r=nl(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||um,r[o])}function R2(n,e,t){let i=this.cache,s=e.length,r=nl(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||hm,r[o])}function C2(n,e,t){let i=this.cache,s=e.length,r=nl(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lm,r[o])}function P2(n){switch(n){case 5126:return h2;case 35664:return f2;case 35665:return d2;case 35666:return p2;case 35674:return m2;case 35675:return g2;case 35676:return x2;case 5124:case 35670:return v2;case 35667:case 35671:return y2;case 35668:case 35672:return _2;case 35669:case 35673:return M2;case 5125:return b2;case 36294:return E2;case 36295:return w2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return R2;case 36289:case 36303:case 36311:case 36292:return C2}}function yp(n,e){n.seq.push(e),n.map[e.id]=e}function I2(n,e,t){let i=n.name,s=i.length;for(Cu.lastIndex=0;;){let r=Cu.exec(i),o=Cu.lastIndex,a=r[1],c=r[2]==="]",u=r[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===s){yp(t,u===void 0?new Sh(a,n,e):new Ah(a,n,e));break}else{let l=t.map[a];l===void 0&&(l=new Rh(a),yp(t,l)),t=l}}}function _p(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function U2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function N2(n){xt._getMatrix(Mp,xt.workingColorSpace,n);let e=`mat3( ${Mp.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case tl:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function bp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+U2(n.getShaderSource(e),o)}else return s}function z2(n,e){let t=N2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function F2(n,e){let t;switch(e){case a1:t="Linear";break;case c1:t="Reinhard";break;case l1:t="Cineon";break;case of:t="ACESFilmic";break;case h1:t="AgX";break;case f1:t="Neutral";break;case u1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function B2(){xt.getLuminanceCoefficients(fc);let n=fc.x.toFixed(4),e=fc.y.toFixed(4),t=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function H2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function k2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Yo(n){return n!==""}function Ep(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ch(n){return n.replace(V2,W2)}function W2(n,e){let t=pt[e];if(t===void 0){let i=G2.get(e);if(i!==void 0)t=pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ch(t)}function Tp(n){return n.replace(q2,X2)}function X2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Y2(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ha?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===sf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===as&&(e="SHADOWMAP_TYPE_VSM"),e}function $2(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case to:case no:e="ENVMAP_TYPE_CUBE";break;case el:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Z2(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===no&&(e="ENVMAP_MODE_REFRACTION"),e}function J2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case rf:e="ENVMAP_BLENDING_MULTIPLY";break;case r1:e="ENVMAP_BLENDING_MIX";break;case o1:e="ENVMAP_BLENDING_ADD";break}return e}function j2(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function K2(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Y2(t),u=$2(t),h=Z2(t),l=J2(t),f=j2(t),d=O2(t),p=H2(r),g=s.createProgram(),x,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Yo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Yo).join(`
`),m.length>0&&(m+=`
`)):(x=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),m=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ps?"#define TONE_MAPPING":"",t.toneMapping!==Ps?pt.tonemapping_pars_fragment:"",t.toneMapping!==Ps?F2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,z2("linearToOutputTexel",t.outputColorSpace),B2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yo).join(`
`)),o=Ch(o),o=Ep(o,t),o=wp(o,t),a=Ch(a),a=Ep(a,t),a=wp(a,t),o=Tp(o),a=Tp(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+x+o,v=_+m+a,E=_p(s,s.VERTEX_SHADER,y),M=_p(s,s.FRAGMENT_SHADER,v);s.attachShader(g,E),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(C){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(g).trim(),Z=s.getShaderInfoLog(E).trim(),J=s.getShaderInfoLog(M).trim(),N=!0,D=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,E,M);else{let q=bp(s,E,"vertex"),F=bp(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+q+`
`+F)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(Z===""||J==="")&&(D=!1);D&&(C.diagnostics={runnable:N,programLog:H,vertexShader:{log:Z,prefix:x},fragmentShader:{log:J,prefix:m}})}s.deleteShader(E),s.deleteShader(M),I=new Qr(s,g),w=k2(s,g)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,L2)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=M,this}function e_(n,e,t,i,s,r,o){let a=new Pc,c=new Ph,u=new Set,h=[],l=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return u.add(w),w===0?"uv":`uv${w}`}function x(w,b,C,H,Z){let J=H.fog,N=Z.geometry,D=w.isMeshStandardMaterial?H.environment:null,q=(w.isMeshStandardMaterial?t:e).get(w.envMap||D),F=q&&q.mapping===el?q.image.height:null,K=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let A=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,V=A!==void 0?A.length:0,G=0;N.morphAttributes.position!==void 0&&(G=1),N.morphAttributes.normal!==void 0&&(G=2),N.morphAttributes.color!==void 0&&(G=3);let ce,X,B,U;if(K){let Ct=Gi[K];ce=Ct.vertexShader,X=Ct.fragmentShader}else ce=w.vertexShader,X=w.fragmentShader,c.update(w),B=c.getVertexShaderID(w),U=c.getFragmentShaderID(w);let z=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),Y=Z.isInstancedMesh===!0,ie=Z.isBatchedMesh===!0,fe=!!w.map,ne=!!w.matcap,re=!!q,L=!!w.aoMap,_e=!!w.lightMap,O=!!w.bumpMap,ee=!!w.normalMap,le=!!w.displacementMap,ve=!!w.emissiveMap,ue=!!w.metalnessMap,S=!!w.roughnessMap,T=w.anisotropy>0,Q=w.clearcoat>0,se=w.dispersion>0,pe=w.iridescence>0,te=w.sheen>0,me=w.transmission>0,ye=T&&!!w.anisotropyMap,Se=Q&&!!w.clearcoatMap,Be=Q&&!!w.clearcoatNormalMap,be=Q&&!!w.clearcoatRoughnessMap,Ce=pe&&!!w.iridescenceMap,ze=pe&&!!w.iridescenceThicknessMap,We=te&&!!w.sheenColorMap,He=te&&!!w.sheenRoughnessMap,ct=!!w.specularMap,it=!!w.specularColorMap,Ut=!!w.specularIntensityMap,$=me&&!!w.transmissionMap,we=me&&!!w.thicknessMap,de=!!w.gradientMap,Ee=!!w.alphaMap,Ie=w.alphaTest>0,Ue=!!w.alphaHash,lt=!!w.extensions,Kt=Ps;w.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Kt=n.toneMapping);let Pn={shaderID:K,shaderType:w.type,shaderName:w.name,vertexShader:ce,fragmentShader:X,defines:w.defines,customVertexShaderID:B,customFragmentShaderID:U,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ie,batchingColor:ie&&Z._colorsTexture!==null,instancing:Y,instancingColor:Y&&Z.instanceColor!==null,instancingMorph:Y&&Z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:fo,alphaToCoverage:!!w.alphaToCoverage,map:fe,matcap:ne,envMap:re,envMapMode:re&&q.mapping,envMapCubeUVHeight:F,aoMap:L,lightMap:_e,bumpMap:O,normalMap:ee,displacementMap:f&&le,emissiveMap:ve,normalMapObjectSpace:ee&&w.normalMapType===m1,normalMapTangentSpace:ee&&w.normalMapType===pf,metalnessMap:ue,roughnessMap:S,anisotropy:T,anisotropyMap:ye,clearcoat:Q,clearcoatMap:Se,clearcoatNormalMap:Be,clearcoatRoughnessMap:be,dispersion:se,iridescence:pe,iridescenceMap:Ce,iridescenceThicknessMap:ze,sheen:te,sheenColorMap:We,sheenRoughnessMap:He,specularMap:ct,specularColorMap:it,specularIntensityMap:Ut,transmission:me,transmissionMap:$,thicknessMap:we,gradientMap:de,opaque:w.transparent===!1&&w.blending===Jr&&w.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ie,alphaHash:Ue,combine:w.combine,mapUv:fe&&g(w.map.channel),aoMapUv:L&&g(w.aoMap.channel),lightMapUv:_e&&g(w.lightMap.channel),bumpMapUv:O&&g(w.bumpMap.channel),normalMapUv:ee&&g(w.normalMap.channel),displacementMapUv:le&&g(w.displacementMap.channel),emissiveMapUv:ve&&g(w.emissiveMap.channel),metalnessMapUv:ue&&g(w.metalnessMap.channel),roughnessMapUv:S&&g(w.roughnessMap.channel),anisotropyMapUv:ye&&g(w.anisotropyMap.channel),clearcoatMapUv:Se&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:Be&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:We&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:He&&g(w.sheenRoughnessMap.channel),specularMapUv:ct&&g(w.specularMap.channel),specularColorMapUv:it&&g(w.specularColorMap.channel),specularIntensityMapUv:Ut&&g(w.specularIntensityMap.channel),transmissionMapUv:$&&g(w.transmissionMap.channel),thicknessMapUv:we&&g(w.thicknessMap.channel),alphaMapUv:Ee&&g(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ee||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!N.attributes.uv&&(fe||Ee),fog:!!J,useFog:w.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:j,skinning:Z.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:G,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:fe&&w.map.isVideoTexture===!0&&xt.getTransfer(w.map.colorSpace)===Nt,decodeVideoTextureEmissive:ve&&w.emissiveMap.isVideoTexture===!0&&xt.getTransfer(w.emissiveMap.colorSpace)===Nt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Qt,flipSided:w.side===Dn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:lt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&w.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Pn.vertexUv1s=u.has(1),Pn.vertexUv2s=u.has(2),Pn.vertexUv3s=u.has(3),u.clear(),Pn}function m(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)b.push(C),b.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(_(b,w),y(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let b=p[w.type],C;if(b){let H=Gi[b];C=W1.clone(H.uniforms)}else C=w.uniforms;return C}function E(w,b){let C;for(let H=0,Z=h.length;H<Z;H++){let J=h[H];if(J.cacheKey===b){C=J,++C.usedTimes;break}}return C===void 0&&(C=new K2(n,b,w,r),h.push(C)),C}function M(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function I(){c.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:R,programs:h,dispose:I}}function t_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function n_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ap(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(l,f,d,p,g,x){let m=n[e];return m===void 0?(m={id:l.id,object:l,geometry:f,material:d,groupOrder:p,renderOrder:l.renderOrder,z:g,group:x},n[e]=m):(m.id=l.id,m.object=l,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=l.renderOrder,m.z=g,m.group=x),e++,m}function a(l,f,d,p,g,x){let m=o(l,f,d,p,g,x);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(l,f,d,p,g,x){let m=o(l,f,d,p,g,x);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function u(l,f){t.length>1&&t.sort(l||n_),i.length>1&&i.sort(f||Ap),s.length>1&&s.sort(f||Ap)}function h(){for(let l=e,f=n.length;l<f;l++){let d=n[l];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:u}}function i_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Rp,n.set(i,[o])):s>=r.length?(o=new Rp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function s_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Qe};break;case"SpotLight":t={position:new W,direction:new W,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function r_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function a_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function c_(n){let e=new s_,t=r_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new W);let s=new W,r=new tt,o=new tt;function a(u){let h=0,l=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,p=0,g=0,x=0,m=0,_=0,y=0,v=0,E=0,M=0,R=0;u.sort(a_);for(let w=0,b=u.length;w<b;w++){let C=u[w],H=C.color,Z=C.intensity,J=C.distance,N=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=H.r*Z,l+=H.g*Z,f+=H.b*Z;else if(C.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(C.sh.coefficients[D],Z);R++}else if(C.isDirectionalLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,F=t.get(C);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize=q.mapSize,i.directionalShadow[d]=F,i.directionalShadowMap[d]=N,i.directionalShadowMatrix[d]=C.shadow.matrix,_++}i.directional[d]=D,d++}else if(C.isSpotLight){let D=e.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(H).multiplyScalar(Z),D.distance=J,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,i.spot[g]=D;let q=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,q.updateMatrices(C),C.castShadow&&M++),i.spotLightMatrix[g]=q.matrix,C.castShadow){let F=t.get(C);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize=q.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=N,v++}g++}else if(C.isRectAreaLight){let D=e.get(C);D.color.copy(H).multiplyScalar(Z),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),i.rectArea[x]=D,x++}else if(C.isPointLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let q=C.shadow,F=t.get(C);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize=q.mapSize,F.shadowCameraNear=q.camera.near,F.shadowCameraFar=q.camera.far,i.pointShadow[p]=F,i.pointShadowMap[p]=N,i.pointShadowMatrix[p]=C.shadow.matrix,y++}i.point[p]=D,p++}else if(C.isHemisphereLight){let D=e.get(C);D.skyColor.copy(C.color).multiplyScalar(Z),D.groundColor.copy(C.groundColor).multiplyScalar(Z),i.hemi[m]=D,m++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=l,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==d||I.pointLength!==p||I.spotLength!==g||I.rectAreaLength!==x||I.hemiLength!==m||I.numDirectionalShadows!==_||I.numPointShadows!==y||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=x,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+E-M,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=R,I.directionalLength=d,I.pointLength=p,I.spotLength=g,I.rectAreaLength=x,I.hemiLength=m,I.numDirectionalShadows=_,I.numPointShadows=y,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=R,i.version=o_++)}function c(u,h){let l=0,f=0,d=0,p=0,g=0,x=h.matrixWorldInverse;for(let m=0,_=u.length;m<_;m++){let y=u[m];if(y.isDirectionalLight){let v=i.directional[l];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),l++}else if(y.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),d++}else if(y.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let v=i.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:i}}function Cp(n){let e=new c_(n),t=[],i=[];function s(h){u.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function l_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Cp(n),e.set(s,[a])):r>=o.length?(a=new Cp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function f_(n,e,t){let i=new ea,s=new Ae,r=new Ae,o=new _t,a=new ta({depthPacking:df}),c=new Lh,u={},h=t.maxTextureSize,l={[Is]:Dn,[Dn]:Is,[Qt]:Qt},f=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:u_,fragmentShader:h_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new st;p.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new je(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let m=this.type;this.render=function(M,R,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Cs),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Z=m!==as&&this.type===as,J=m===as&&this.type!==as;for(let N=0,D=M.length;N<D;N++){let q=M[N],F=q.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let K=F.getFrameExtents();if(s.multiply(K),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,F.mapSize.y=r.y)),F.map===null||Z===!0||J===!0){let V=this.type!==as?{minFilter:si,magFilter:si}:{};F.map!==null&&F.map.dispose(),F.map=new Gn(s.x,s.y,V),F.map.texture.name=q.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let A=F.getViewportCount();for(let V=0;V<A;V++){let G=F.getViewport(V);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),H.viewport(o),F.updateMatrices(q,V),i=F.getFrustum(),v(R,I,F.camera,q,this.type)}F.isPointLightShadow!==!0&&this.type===as&&_(F,I),F.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(w,b,C)};function _(M,R){let I=e.update(g);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Gn(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(R,null,I,f,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(R,null,I,d,g,null)}function y(M,R,I,w){let b=null,C=I.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)b=C;else if(b=I.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=b.uuid,Z=R.uuid,J=u[H];J===void 0&&(J={},u[H]=J);let N=J[Z];N===void 0&&(N=b.clone(),J[Z]=N,R.addEventListener("dispose",E)),b=N}if(b.visible=R.visible,b.wireframe=R.wireframe,w===as?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:l[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let H=n.properties.get(b);H.light=I}return b}function v(M,R,I,w,b){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===as)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,M.matrixWorld);let Z=e.update(M),J=M.material;if(Array.isArray(J)){let N=Z.groups;for(let D=0,q=N.length;D<q;D++){let F=N[D],K=J[F.materialIndex];if(K&&K.visible){let A=y(M,K,w,b);M.onBeforeShadow(n,M,R,I,Z,A,F),n.renderBufferDirect(I,null,Z,A,M,F),M.onAfterShadow(n,M,R,I,Z,A,F)}}}else if(J.visible){let N=y(M,J,w,b);M.onBeforeShadow(n,M,R,I,Z,N,null),n.renderBufferDirect(I,null,Z,N,M,null),M.onAfterShadow(n,M,R,I,Z,N,null)}}let H=M.children;for(let Z=0,J=H.length;Z<J;Z++)v(H[Z],R,I,w,b)}function E(M){M.target.removeEventListener("dispose",E);for(let I in u){let w=u[I],b=M.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}function p_(n,e){function t(){let $=!1,we=new _t,de=null,Ee=new _t(0,0,0,0);return{setMask:function(Ie){de!==Ie&&!$&&(n.colorMask(Ie,Ie,Ie,Ie),de=Ie)},setLocked:function(Ie){$=Ie},setClear:function(Ie,Ue,lt,Kt,Pn){Pn===!0&&(Ie*=Kt,Ue*=Kt,lt*=Kt),we.set(Ie,Ue,lt,Kt),Ee.equals(we)===!1&&(n.clearColor(Ie,Ue,lt,Kt),Ee.copy(we))},reset:function(){$=!1,de=null,Ee.set(-1,0,0,0)}}}function i(){let $=!1,we=!1,de=null,Ee=null,Ie=null;return{setReversed:function(Ue){if(we!==Ue){let lt=e.get("EXT_clip_control");we?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT);let Kt=Ie;Ie=null,this.setClear(Kt)}we=Ue},getReversed:function(){return we},setTest:function(Ue){Ue?z(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(Ue){de!==Ue&&!$&&(n.depthMask(Ue),de=Ue)},setFunc:function(Ue){if(we&&(Ue=d_[Ue]),Ee!==Ue){switch(Ue){case Fu:n.depthFunc(n.NEVER);break;case Bu:n.depthFunc(n.ALWAYS);break;case Ou:n.depthFunc(n.LESS);break;case eo:n.depthFunc(n.LEQUAL);break;case Hu:n.depthFunc(n.EQUAL);break;case ku:n.depthFunc(n.GEQUAL);break;case Vu:n.depthFunc(n.GREATER);break;case Gu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=Ue}},setLocked:function(Ue){$=Ue},setClear:function(Ue){Ie!==Ue&&(we&&(Ue=1-Ue),n.clearDepth(Ue),Ie=Ue)},reset:function(){$=!1,de=null,Ee=null,Ie=null,we=!1}}}function s(){let $=!1,we=null,de=null,Ee=null,Ie=null,Ue=null,lt=null,Kt=null,Pn=null;return{setTest:function(Ct){$||(Ct?z(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(Ct){we!==Ct&&!$&&(n.stencilMask(Ct),we=Ct)},setFunc:function(Ct,bi,es){(de!==Ct||Ee!==bi||Ie!==es)&&(n.stencilFunc(Ct,bi,es),de=Ct,Ee=bi,Ie=es)},setOp:function(Ct,bi,es){(Ue!==Ct||lt!==bi||Kt!==es)&&(n.stencilOp(Ct,bi,es),Ue=Ct,lt=bi,Kt=es)},setLocked:function(Ct){$=Ct},setClear:function(Ct){Pn!==Ct&&(n.clearStencil(Ct),Pn=Ct)},reset:function(){$=!1,we=null,de=null,Ee=null,Ie=null,Ue=null,lt=null,Kt=null,Pn=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,u=new WeakMap,h={},l={},f=new WeakMap,d=[],p=null,g=!1,x=null,m=null,_=null,y=null,v=null,E=null,M=null,R=new Qe(0,0,0),I=0,w=!1,b=null,C=null,H=null,Z=null,J=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,q=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=q>=1):F.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=q>=2);let K=null,A={},V=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),ce=new _t().fromArray(V),X=new _t().fromArray(G);function B($,we,de,Ee){let Ie=new Uint8Array(4),Ue=n.createTexture();n.bindTexture($,Ue),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<de;lt++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,Ie):n.texImage2D(we+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ie);return Ue}let U={};U[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),U[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),U[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(n.DEPTH_TEST),o.setFunc(eo),O(!1),ee(Ld),z(n.CULL_FACE),L(Cs);function z($){h[$]!==!0&&(n.enable($),h[$]=!0)}function j($){h[$]!==!1&&(n.disable($),h[$]=!1)}function Y($,we){return l[$]!==we?(n.bindFramebuffer($,we),l[$]=we,$===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=we),$===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=we),!0):!1}function ie($,we){let de=d,Ee=!1;if($){de=f.get(we),de===void 0&&(de=[],f.set(we,de));let Ie=$.textures;if(de.length!==Ie.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Ue=0,lt=Ie.length;Ue<lt;Ue++)de[Ue]=n.COLOR_ATTACHMENT0+Ue;de.length=Ie.length,Ee=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(de)}function fe($){return p!==$?(n.useProgram($),p=$,!0):!1}let ne={[nr]:n.FUNC_ADD,[Vg]:n.FUNC_SUBTRACT,[Gg]:n.FUNC_REVERSE_SUBTRACT};ne[Wg]=n.MIN,ne[qg]=n.MAX;let re={[Xg]:n.ZERO,[Yg]:n.ONE,[$g]:n.SRC_COLOR,[Nu]:n.SRC_ALPHA,[e1]:n.SRC_ALPHA_SATURATE,[Kg]:n.DST_COLOR,[Jg]:n.DST_ALPHA,[Zg]:n.ONE_MINUS_SRC_COLOR,[zu]:n.ONE_MINUS_SRC_ALPHA,[Qg]:n.ONE_MINUS_DST_COLOR,[jg]:n.ONE_MINUS_DST_ALPHA,[t1]:n.CONSTANT_COLOR,[n1]:n.ONE_MINUS_CONSTANT_COLOR,[i1]:n.CONSTANT_ALPHA,[s1]:n.ONE_MINUS_CONSTANT_ALPHA};function L($,we,de,Ee,Ie,Ue,lt,Kt,Pn,Ct){if($===Cs){g===!0&&(j(n.BLEND),g=!1);return}if(g===!1&&(z(n.BLEND),g=!0),$!==kg){if($!==x||Ct!==w){if((m!==nr||v!==nr)&&(n.blendEquation(n.FUNC_ADD),m=nr,v=nr),Ct)switch($){case Jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rr:n.blendFunc(n.ONE,n.ONE);break;case Dd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ud:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Dd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ud:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}_=null,y=null,E=null,M=null,R.set(0,0,0),I=0,x=$,w=Ct}return}Ie=Ie||we,Ue=Ue||de,lt=lt||Ee,(we!==m||Ie!==v)&&(n.blendEquationSeparate(ne[we],ne[Ie]),m=we,v=Ie),(de!==_||Ee!==y||Ue!==E||lt!==M)&&(n.blendFuncSeparate(re[de],re[Ee],re[Ue],re[lt]),_=de,y=Ee,E=Ue,M=lt),(Kt.equals(R)===!1||Pn!==I)&&(n.blendColor(Kt.r,Kt.g,Kt.b,Pn),R.copy(Kt),I=Pn),x=$,w=!1}function _e($,we){$.side===Qt?j(n.CULL_FACE):z(n.CULL_FACE);let de=$.side===Dn;we&&(de=!de),O(de),$.blending===Jr&&$.transparent===!1?L(Cs):L($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Ee=$.stencilWrite;a.setTest(Ee),Ee&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),ve($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function O($){b!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),b=$)}function ee($){$!==Og?(z(n.CULL_FACE),$!==C&&($===Ld?n.cullFace(n.BACK):$===Hg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),C=$}function le($){$!==H&&(D&&n.lineWidth($),H=$)}function ve($,we,de){$?(z(n.POLYGON_OFFSET_FILL),(Z!==we||J!==de)&&(n.polygonOffset(we,de),Z=we,J=de)):j(n.POLYGON_OFFSET_FILL)}function ue($){$?z(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function S($){$===void 0&&($=n.TEXTURE0+N-1),K!==$&&(n.activeTexture($),K=$)}function T($,we,de){de===void 0&&(K===null?de=n.TEXTURE0+N-1:de=K);let Ee=A[de];Ee===void 0&&(Ee={type:void 0,texture:void 0},A[de]=Ee),(Ee.type!==$||Ee.texture!==we)&&(K!==de&&(n.activeTexture(de),K=de),n.bindTexture($,we||U[$]),Ee.type=$,Ee.texture=we)}function Q(){let $=A[K];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function se(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function pe(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function te(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function me(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ye(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Se(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Be(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function be(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ce(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ze(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function We($){ce.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),ce.copy($))}function He($){X.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),X.copy($))}function ct($,we){let de=u.get(we);de===void 0&&(de=new WeakMap,u.set(we,de));let Ee=de.get($);Ee===void 0&&(Ee=n.getUniformBlockIndex(we,$.name),de.set($,Ee))}function it($,we){let Ee=u.get(we).get($);c.get(we)!==Ee&&(n.uniformBlockBinding(we,Ee,$.__bindingPointIndex),c.set(we,Ee))}function Ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},K=null,A={},l={},f=new WeakMap,d=[],p=null,g=!1,x=null,m=null,_=null,y=null,v=null,E=null,M=null,R=new Qe(0,0,0),I=0,w=!1,b=null,C=null,H=null,Z=null,J=null,ce.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:j,bindFramebuffer:Y,drawBuffers:ie,useProgram:fe,setBlending:L,setMaterial:_e,setFlipSided:O,setCullFace:ee,setLineWidth:le,setPolygonOffset:ve,setScissorTest:ue,activeTexture:S,bindTexture:T,unbindTexture:Q,compressedTexImage2D:se,compressedTexImage3D:pe,texImage2D:Ce,texImage3D:ze,updateUBOMapping:ct,uniformBlockBinding:it,texStorage2D:Be,texStorage3D:be,texSubImage2D:te,texSubImage3D:me,compressedTexSubImage2D:ye,compressedTexSubImage3D:Se,scissor:We,viewport:He,reset:Ut}}function Pp(n,e,t,i){let s=m_(i);switch(t){case Jp:return n*e;case Kp:return n*e;case Qp:return n*e*2;case fr:return n*e/s.components*s.byteLength;case uf:return n*e/s.components*s.byteLength;case em:return n*e*2/s.components*s.byteLength;case hf:return n*e*2/s.components*s.byteLength;case jp:return n*e*3/s.components*s.byteLength;case ii:return n*e*4/s.components*s.byteLength;case ff:return n*e*4/s.components*s.byteLength;case bc:case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wc:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $u:case Ju:return Math.max(n,16)*Math.max(e,8)/4;case Yu:case Zu:return Math.max(n,8)*Math.max(e,8)/2;case ju:case Ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ih:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ah:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ch:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sc:case ph:case mh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tm:case gh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xh:case vh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m_(n){switch(n){case Ri:case Yp:return{byteLength:1,components:1};case jo:case $p:case ai:return{byteLength:2,components:1};case cf:case lf:return{byteLength:2,components:4};case fs:case af:case Wi:return{byteLength:4,components:1};case Zp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function g_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ae,h=new WeakMap,l,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(S,T){return d?new OffscreenCanvas(S,T):Ko("canvas")}function g(S,T,Q){let se=1,pe=ue(S);if((pe.width>Q||pe.height>Q)&&(se=Q/Math.max(pe.width,pe.height)),se<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let te=Math.floor(se*pe.width),me=Math.floor(se*pe.height);l===void 0&&(l=p(te,me));let ye=T?p(te,me):l;return ye.width=te,ye.height=me,ye.getContext("2d").drawImage(S,0,0,te,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+te+"x"+me+")."),ye}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),S;return S}function x(S){return S.generateMipmaps}function m(S){n.generateMipmap(S)}function _(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(S,T,Q,se,pe=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let te=T;if(T===n.RED&&(Q===n.FLOAT&&(te=n.R32F),Q===n.HALF_FLOAT&&(te=n.R16F),Q===n.UNSIGNED_BYTE&&(te=n.R8)),T===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(te=n.R8UI),Q===n.UNSIGNED_SHORT&&(te=n.R16UI),Q===n.UNSIGNED_INT&&(te=n.R32UI),Q===n.BYTE&&(te=n.R8I),Q===n.SHORT&&(te=n.R16I),Q===n.INT&&(te=n.R32I)),T===n.RG&&(Q===n.FLOAT&&(te=n.RG32F),Q===n.HALF_FLOAT&&(te=n.RG16F),Q===n.UNSIGNED_BYTE&&(te=n.RG8)),T===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(te=n.RG8UI),Q===n.UNSIGNED_SHORT&&(te=n.RG16UI),Q===n.UNSIGNED_INT&&(te=n.RG32UI),Q===n.BYTE&&(te=n.RG8I),Q===n.SHORT&&(te=n.RG16I),Q===n.INT&&(te=n.RG32I)),T===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(te=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(te=n.RGB16UI),Q===n.UNSIGNED_INT&&(te=n.RGB32UI),Q===n.BYTE&&(te=n.RGB8I),Q===n.SHORT&&(te=n.RGB16I),Q===n.INT&&(te=n.RGB32I)),T===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),Q===n.UNSIGNED_INT&&(te=n.RGBA32UI),Q===n.BYTE&&(te=n.RGBA8I),Q===n.SHORT&&(te=n.RGBA16I),Q===n.INT&&(te=n.RGBA32I)),T===n.RGB&&Q===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),T===n.RGBA){let me=pe?tl:xt.getTransfer(se);Q===n.FLOAT&&(te=n.RGBA32F),Q===n.HALF_FLOAT&&(te=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(te=me===Nt?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(S,T){let Q;return S?T===null||T===fs||T===io?Q=n.DEPTH24_STENCIL8:T===Wi?Q=n.DEPTH32F_STENCIL8:T===jo&&(Q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fs||T===io?Q=n.DEPTH_COMPONENT24:T===Wi?Q=n.DEPTH_COMPONENT32F:T===jo&&(Q=n.DEPTH_COMPONENT16),Q}function E(S,T){return x(S)===!0||S.isFramebufferTexture&&S.minFilter!==si&&S.minFilter!==en?Math.log2(Math.max(T.width,T.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?T.mipmaps.length:1}function M(S){let T=S.target;T.removeEventListener("dispose",M),I(T),T.isVideoTexture&&h.delete(T)}function R(S){let T=S.target;T.removeEventListener("dispose",R),b(T)}function I(S){let T=i.get(S);if(T.__webglInit===void 0)return;let Q=S.source,se=f.get(Q);if(se){let pe=se[T.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&w(S),Object.keys(se).length===0&&f.delete(Q)}i.remove(S)}function w(S){let T=i.get(S);n.deleteTexture(T.__webglTexture);let Q=S.source,se=f.get(Q);delete se[T.__cacheKey],o.memory.textures--}function b(S){let T=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let pe=0;pe<T.__webglFramebuffer[se].length;pe++)n.deleteFramebuffer(T.__webglFramebuffer[se][pe]);else n.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)n.deleteFramebuffer(T.__webglFramebuffer[se]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Q=S.textures;for(let se=0,pe=Q.length;se<pe;se++){let te=i.get(Q[se]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),o.memory.textures--),i.remove(Q[se])}i.remove(S)}let C=0;function H(){C=0}function Z(){let S=C;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),C+=1,S}function J(S){let T=[];return T.push(S.wrapS),T.push(S.wrapT),T.push(S.wrapR||0),T.push(S.magFilter),T.push(S.minFilter),T.push(S.anisotropy),T.push(S.internalFormat),T.push(S.format),T.push(S.type),T.push(S.generateMipmaps),T.push(S.premultiplyAlpha),T.push(S.flipY),T.push(S.unpackAlignment),T.push(S.colorSpace),T.join()}function N(S,T){let Q=i.get(S);if(S.isVideoTexture&&le(S),S.isRenderTargetTexture===!1&&S.version>0&&Q.__version!==S.version){let se=S.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Q,S,T);return}}t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+T)}function D(S,T){let Q=i.get(S);if(S.version>0&&Q.__version!==S.version){X(Q,S,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+T)}function q(S,T){let Q=i.get(S);if(S.version>0&&Q.__version!==S.version){X(Q,S,T);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+T)}function F(S,T){let Q=i.get(S);if(S.version>0&&Q.__version!==S.version){B(Q,S,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+T)}let K={[Ls]:n.REPEAT,[ls]:n.CLAMP_TO_EDGE,[Xu]:n.MIRRORED_REPEAT},A={[si]:n.NEAREST,[d1]:n.NEAREST_MIPMAP_NEAREST,[Xa]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[eu]:n.LINEAR_MIPMAP_NEAREST,[Zn]:n.LINEAR_MIPMAP_LINEAR},V={[g1]:n.NEVER,[b1]:n.ALWAYS,[x1]:n.LESS,[nm]:n.LEQUAL,[v1]:n.EQUAL,[M1]:n.GEQUAL,[y1]:n.GREATER,[_1]:n.NOTEQUAL};function G(S,T){if(T.type===Wi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===en||T.magFilter===eu||T.magFilter===Xa||T.magFilter===Zn||T.minFilter===en||T.minFilter===eu||T.minFilter===Xa||T.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,K[T.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,K[T.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,K[T.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,A[T.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,A[T.minFilter]),T.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,V[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===si||T.minFilter!==Xa&&T.minFilter!==Zn||T.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ce(S,T){let Q=!1;S.__webglInit===void 0&&(S.__webglInit=!0,T.addEventListener("dispose",M));let se=T.source,pe=f.get(se);pe===void 0&&(pe={},f.set(se,pe));let te=J(T);if(te!==S.__cacheKey){pe[te]===void 0&&(pe[te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),pe[te].usedTimes++;let me=pe[S.__cacheKey];me!==void 0&&(pe[S.__cacheKey].usedTimes--,me.usedTimes===0&&w(T)),S.__cacheKey=te,S.__webglTexture=pe[te].texture}return Q}function X(S,T,Q){let se=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=n.TEXTURE_3D);let pe=ce(S,T),te=T.source;t.bindTexture(se,S.__webglTexture,n.TEXTURE0+Q);let me=i.get(te);if(te.version!==me.__version||pe===!0){t.activeTexture(n.TEXTURE0+Q);let ye=xt.getPrimaries(xt.workingColorSpace),Se=T.colorSpace===Rs?null:xt.getPrimaries(T.colorSpace),Be=T.colorSpace===Rs||ye===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let be=g(T.image,!1,s.maxTextureSize);be=ve(T,be);let Ce=r.convert(T.format,T.colorSpace),ze=r.convert(T.type),We=y(T.internalFormat,Ce,ze,T.colorSpace,T.isVideoTexture);G(se,T);let He,ct=T.mipmaps,it=T.isVideoTexture!==!0,Ut=me.__version===void 0||pe===!0,$=te.dataReady,we=E(T,be);if(T.isDepthTexture)We=v(T.format===so,T.type),Ut&&(it?t.texStorage2D(n.TEXTURE_2D,1,We,be.width,be.height):t.texImage2D(n.TEXTURE_2D,0,We,be.width,be.height,0,Ce,ze,null));else if(T.isDataTexture)if(ct.length>0){it&&Ut&&t.texStorage2D(n.TEXTURE_2D,we,We,ct[0].width,ct[0].height);for(let de=0,Ee=ct.length;de<Ee;de++)He=ct[de],it?$&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,He.width,He.height,Ce,ze,He.data):t.texImage2D(n.TEXTURE_2D,de,We,He.width,He.height,0,Ce,ze,He.data);T.generateMipmaps=!1}else it?(Ut&&t.texStorage2D(n.TEXTURE_2D,we,We,be.width,be.height),$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be.width,be.height,Ce,ze,be.data)):t.texImage2D(n.TEXTURE_2D,0,We,be.width,be.height,0,Ce,ze,be.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){it&&Ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,We,ct[0].width,ct[0].height,be.depth);for(let de=0,Ee=ct.length;de<Ee;de++)if(He=ct[de],T.format!==ii)if(Ce!==null)if(it){if($)if(T.layerUpdates.size>0){let Ie=Pp(He.width,He.height,T.format,T.type);for(let Ue of T.layerUpdates){let lt=He.data.subarray(Ue*Ie/He.data.BYTES_PER_ELEMENT,(Ue+1)*Ie/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Ue,He.width,He.height,1,Ce,lt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,He.width,He.height,be.depth,Ce,He.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,We,He.width,He.height,be.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,He.width,He.height,be.depth,Ce,ze,He.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,We,He.width,He.height,be.depth,0,Ce,ze,He.data)}else{it&&Ut&&t.texStorage2D(n.TEXTURE_2D,we,We,ct[0].width,ct[0].height);for(let de=0,Ee=ct.length;de<Ee;de++)He=ct[de],T.format!==ii?Ce!==null?it?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,He.width,He.height,Ce,He.data):t.compressedTexImage2D(n.TEXTURE_2D,de,We,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?$&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,He.width,He.height,Ce,ze,He.data):t.texImage2D(n.TEXTURE_2D,de,We,He.width,He.height,0,Ce,ze,He.data)}else if(T.isDataArrayTexture)if(it){if(Ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,We,be.width,be.height,be.depth),$)if(T.layerUpdates.size>0){let de=Pp(be.width,be.height,T.format,T.type);for(let Ee of T.layerUpdates){let Ie=be.data.subarray(Ee*de/be.data.BYTES_PER_ELEMENT,(Ee+1)*de/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ee,be.width,be.height,1,Ce,ze,Ie)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ce,ze,be.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,We,be.width,be.height,be.depth,0,Ce,ze,be.data);else if(T.isData3DTexture)it?(Ut&&t.texStorage3D(n.TEXTURE_3D,we,We,be.width,be.height,be.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ce,ze,be.data)):t.texImage3D(n.TEXTURE_3D,0,We,be.width,be.height,be.depth,0,Ce,ze,be.data);else if(T.isFramebufferTexture){if(Ut)if(it)t.texStorage2D(n.TEXTURE_2D,we,We,be.width,be.height);else{let de=be.width,Ee=be.height;for(let Ie=0;Ie<we;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,We,de,Ee,0,Ce,ze,null),de>>=1,Ee>>=1}}else if(ct.length>0){if(it&&Ut){let de=ue(ct[0]);t.texStorage2D(n.TEXTURE_2D,we,We,de.width,de.height)}for(let de=0,Ee=ct.length;de<Ee;de++)He=ct[de],it?$&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Ce,ze,He):t.texImage2D(n.TEXTURE_2D,de,We,Ce,ze,He);T.generateMipmaps=!1}else if(it){if(Ut){let de=ue(be);t.texStorage2D(n.TEXTURE_2D,we,We,de.width,de.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,ze,be)}else t.texImage2D(n.TEXTURE_2D,0,We,Ce,ze,be);x(T)&&m(se),me.__version=te.version,T.onUpdate&&T.onUpdate(T)}S.__version=T.version}function B(S,T,Q){if(T.image.length!==6)return;let se=ce(S,T),pe=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+Q);let te=i.get(pe);if(pe.version!==te.__version||se===!0){t.activeTexture(n.TEXTURE0+Q);let me=xt.getPrimaries(xt.workingColorSpace),ye=T.colorSpace===Rs?null:xt.getPrimaries(T.colorSpace),Se=T.colorSpace===Rs||me===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Be=T.isCompressedTexture||T.image[0].isCompressedTexture,be=T.image[0]&&T.image[0].isDataTexture,Ce=[];for(let Ee=0;Ee<6;Ee++)!Be&&!be?Ce[Ee]=g(T.image[Ee],!0,s.maxCubemapSize):Ce[Ee]=be?T.image[Ee].image:T.image[Ee],Ce[Ee]=ve(T,Ce[Ee]);let ze=Ce[0],We=r.convert(T.format,T.colorSpace),He=r.convert(T.type),ct=y(T.internalFormat,We,He,T.colorSpace),it=T.isVideoTexture!==!0,Ut=te.__version===void 0||se===!0,$=pe.dataReady,we=E(T,ze);G(n.TEXTURE_CUBE_MAP,T);let de;if(Be){it&&Ut&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,ct,ze.width,ze.height);for(let Ee=0;Ee<6;Ee++){de=Ce[Ee].mipmaps;for(let Ie=0;Ie<de.length;Ie++){let Ue=de[Ie];T.format!==ii?We!==null?it?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie,0,0,Ue.width,Ue.height,We,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie,ct,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie,0,0,Ue.width,Ue.height,We,He,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie,ct,Ue.width,Ue.height,0,We,He,Ue.data)}}}else{if(de=T.mipmaps,it&&Ut){de.length>0&&we++;let Ee=ue(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,ct,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(be){it?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Ce[Ee].width,Ce[Ee].height,We,He,Ce[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ct,Ce[Ee].width,Ce[Ee].height,0,We,He,Ce[Ee].data);for(let Ie=0;Ie<de.length;Ie++){let lt=de[Ie].image[Ee].image;it?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie+1,0,0,lt.width,lt.height,We,He,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie+1,ct,lt.width,lt.height,0,We,He,lt.data)}}else{it?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,We,He,Ce[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ct,We,He,Ce[Ee]);for(let Ie=0;Ie<de.length;Ie++){let Ue=de[Ie];it?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie+1,0,0,We,He,Ue.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie+1,ct,We,He,Ue.image[Ee])}}}x(T)&&m(n.TEXTURE_CUBE_MAP),te.__version=pe.version,T.onUpdate&&T.onUpdate(T)}S.__version=T.version}function U(S,T,Q,se,pe,te){let me=r.convert(Q.format,Q.colorSpace),ye=r.convert(Q.type),Se=y(Q.internalFormat,me,ye,Q.colorSpace),Be=i.get(T),be=i.get(Q);if(be.__renderTarget=T,!Be.__hasExternalTextures){let Ce=Math.max(1,T.width>>te),ze=Math.max(1,T.height>>te);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,te,Se,Ce,ze,T.depth,0,me,ye,null):t.texImage2D(pe,te,Se,Ce,ze,0,me,ye,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),ee(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,pe,be.__webglTexture,0,O(T)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,pe,be.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function z(S,T,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,S),T.depthBuffer){let se=T.depthTexture,pe=se&&se.isDepthTexture?se.type:null,te=v(T.stencilBuffer,pe),me=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=O(T);ee(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,te,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,te,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,S)}else{let se=T.textures;for(let pe=0;pe<se.length;pe++){let te=se[pe],me=r.convert(te.format,te.colorSpace),ye=r.convert(te.type),Se=y(te.internalFormat,me,ye,te.colorSpace),Be=O(T);Q&&ee(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Se,T.width,T.height):ee(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,Se,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Se,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function j(S,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=i.get(T.depthTexture);se.__renderTarget=T,(!se.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);let pe=se.__webglTexture,te=O(T);if(T.depthTexture.format===jr)ee(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0);else if(T.depthTexture.format===so)ee(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function Y(S){let T=i.get(S),Q=S.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==S.depthTexture){let se=S.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){let pe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",pe)};se.addEventListener("dispose",pe),T.__depthDisposeCallback=pe}T.__boundDepthTexture=se}if(S.depthTexture&&!T.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");j(T.__webglFramebuffer,S)}else if(Q){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=n.createRenderbuffer(),z(T.__webglDepthbuffer[se],S,!1);else{let pe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=T.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,te)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),z(T.__webglDepthbuffer,S,!1);else{let se=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(S,T,Q){let se=i.get(S);T!==void 0&&U(se.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Y(S)}function fe(S){let T=S.texture,Q=i.get(S),se=i.get(T);S.addEventListener("dispose",R);let pe=S.textures,te=S.isWebGLCubeRenderTarget===!0,me=pe.length>1;if(me||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=T.version,o.memory.textures++),te){Q.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer[ye]=[];for(let Se=0;Se<T.mipmaps.length;Se++)Q.__webglFramebuffer[ye][Se]=n.createFramebuffer()}else Q.__webglFramebuffer[ye]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ye=0;ye<T.mipmaps.length;ye++)Q.__webglFramebuffer[ye]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(me)for(let ye=0,Se=pe.length;ye<Se;ye++){let Be=i.get(pe[ye]);Be.__webglTexture===void 0&&(Be.__webglTexture=n.createTexture(),o.memory.textures++)}if(S.samples>0&&ee(S)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ye=0;ye<pe.length;ye++){let Se=pe[ye];Q.__webglColorRenderbuffer[ye]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[ye]);let Be=r.convert(Se.format,Se.colorSpace),be=r.convert(Se.type),Ce=y(Se.internalFormat,Be,be,Se.colorSpace,S.isXRRenderTarget===!0),ze=O(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Ce,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Q.__webglColorRenderbuffer[ye])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),z(Q.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),G(n.TEXTURE_CUBE_MAP,T);for(let ye=0;ye<6;ye++)if(T.mipmaps&&T.mipmaps.length>0)for(let Se=0;Se<T.mipmaps.length;Se++)U(Q.__webglFramebuffer[ye][Se],S,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Se);else U(Q.__webglFramebuffer[ye],S,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);x(T)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let ye=0,Se=pe.length;ye<Se;ye++){let Be=pe[ye],be=i.get(Be);t.bindTexture(n.TEXTURE_2D,be.__webglTexture),G(n.TEXTURE_2D,Be),U(Q.__webglFramebuffer,S,Be,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,0),x(Be)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let ye=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ye=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,se.__webglTexture),G(ye,T),T.mipmaps&&T.mipmaps.length>0)for(let Se=0;Se<T.mipmaps.length;Se++)U(Q.__webglFramebuffer[Se],S,T,n.COLOR_ATTACHMENT0,ye,Se);else U(Q.__webglFramebuffer,S,T,n.COLOR_ATTACHMENT0,ye,0);x(T)&&m(ye),t.unbindTexture()}S.depthBuffer&&Y(S)}function ne(S){let T=S.textures;for(let Q=0,se=T.length;Q<se;Q++){let pe=T[Q];if(x(pe)){let te=_(S),me=i.get(pe).__webglTexture;t.bindTexture(te,me),m(te),t.unbindTexture()}}}let re=[],L=[];function _e(S){if(S.samples>0){if(ee(S)===!1){let T=S.textures,Q=S.width,se=S.height,pe=n.COLOR_BUFFER_BIT,te=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(S),ye=T.length>1;if(ye)for(let Se=0;Se<T.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Se=0;Se<T.length;Se++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),ye){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[Se]);let Be=i.get(T[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Be,0)}n.blitFramebuffer(0,0,Q,se,0,0,Q,se,pe,n.NEAREST),c===!0&&(re.length=0,L.length=0,re.push(n.COLOR_ATTACHMENT0+Se),S.depthBuffer&&S.resolveDepthBuffer===!1&&(re.push(te),L.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ye)for(let Se=0;Se<T.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,me.__webglColorRenderbuffer[Se]);let Be=i.get(T[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,Be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let T=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function O(S){return Math.min(s.maxSamples,S.samples)}function ee(S){let T=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(S){let T=o.render.frame;h.get(S)!==T&&(h.set(S,T),S.update())}function ve(S,T){let Q=S.colorSpace,se=S.format,pe=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||Q!==fo&&Q!==Rs&&(xt.getTransfer(Q)===Nt?(se!==ii||pe!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),T}function ue(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(u.width=S.naturalWidth||S.width,u.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(u.width=S.displayWidth,u.height=S.displayHeight):(u.width=S.width,u.height=S.height),u}this.allocateTextureUnit=Z,this.resetTextureUnits=H,this.setTexture2D=N,this.setTexture2DArray=D,this.setTexture3D=q,this.setTextureCube=F,this.rebindTextures=ie,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=U,this.useMultisampledRTT=ee}function x_(n,e){function t(i,s=Rs){let r,o=xt.getTransfer(s);if(i===Ri)return n.UNSIGNED_BYTE;if(i===cf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yp)return n.BYTE;if(i===$p)return n.SHORT;if(i===jo)return n.UNSIGNED_SHORT;if(i===af)return n.INT;if(i===fs)return n.UNSIGNED_INT;if(i===Wi)return n.FLOAT;if(i===ai)return n.HALF_FLOAT;if(i===Jp)return n.ALPHA;if(i===jp)return n.RGB;if(i===ii)return n.RGBA;if(i===Kp)return n.LUMINANCE;if(i===Qp)return n.LUMINANCE_ALPHA;if(i===jr)return n.DEPTH_COMPONENT;if(i===so)return n.DEPTH_STENCIL;if(i===fr)return n.RED;if(i===uf)return n.RED_INTEGER;if(i===em)return n.RG;if(i===hf)return n.RG_INTEGER;if(i===ff)return n.RGBA_INTEGER;if(i===bc||i===Ec||i===wc||i===Tc)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===bc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===bc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ec)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yu||i===$u||i===Zu||i===Ju)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$u)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ju)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ju||i===Ku||i===Qu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ju||i===Ku)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===ch||i===lh||i===uh||i===hh||i===fh||i===dh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===eh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===th)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ih)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ah)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ch)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sc||i===ph||i===mh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Sc)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tm||i===gh||i===xh||i===vh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===io?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function b_(n,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,om(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),l(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&d(x,m,v)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?c(x,m,_,y):m.isSpriteMaterial?u(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Dn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Dn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let _=e.get(m),y=_.envMap,v=_.envMapRotation;y&&(x.envMap.value=y,er.copy(v),er.x*=-1,er.y*=-1,er.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),x.envMapRotation.value.setFromMatrix4(M_.makeRotationFromEuler(er)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,_,y){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*_,x.scale.value=y*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function l(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,_){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Dn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let _=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function E_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function u(_,y){let v=s[_.id];v===void 0&&(p(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",x));let E=y.program;i.updateUBOMapping(_,E);let M=e.render.frame;r[_.id]!==M&&(f(_),r[_.id]=M)}function h(_){let y=l();_.__bindingPointIndex=y;let v=n.createBuffer(),E=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function l(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=s[_.id],v=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,R=v.length;M<R;M++){let I=Array.isArray(v[M])?v[M]:[v[M]];for(let w=0,b=I.length;w<b;w++){let C=I[w];if(d(C,M,w,E)===!0){let H=C.__offset,Z=Array.isArray(C.value)?C.value:[C.value],J=0;for(let N=0;N<Z.length;N++){let D=Z[N],q=g(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,H+J,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):(D.toArray(C.__data,J),J+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,v,E){let M=_.value,R=y+"_"+v;if(E[R]===void 0)return typeof M=="number"||typeof M=="boolean"?E[R]=M:E[R]=M.clone(),!0;{let I=E[R];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return E[R]=M,!0}else if(I.equals(M)===!1)return I.copy(M),!0}return!1}function p(_){let y=_.uniforms,v=0,E=16;for(let R=0,I=y.length;R<I;R++){let w=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,C=w.length;b<C;b++){let H=w[b],Z=Array.isArray(H.value)?H.value:[H.value];for(let J=0,N=Z.length;J<N;J++){let D=Z[J],q=g(D),F=v%E,K=F%q.boundary,A=F+K;v+=K,A!==0&&E-A<q.storage&&(v+=E-A),H.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=q.storage}}}let M=v%E;return M>0&&(v+=E-M),_.__size=v,_.__cache={},this}function g(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function x(_){let y=_.target;y.removeEventListener("dispose",x);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:u,dispose:m}}function mc(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(Fc.fromBufferAttribute(o,s),Bc.fromBufferAttribute(o,r),t.distanceSqToSegment(Fc,Bc,Pu,Up)>i)return;Pu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Pu);if(!(c<e.near||c>e.far))return{distance:c,point:Up.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}function Bp(n,e,t,i,s,r,o){let a=Bh.distanceSqToPoint(n);if(a<t){let c=new W;Bh.closestPointToPoint(n,c),c.applyMatrix4(i);let u=s.ray.origin.distanceTo(c);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function gf(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,u){s(o,a,u*(a-r),u*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,u,h,l){let f=(o-r)/u-(a-r)/(u+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+l)+(c-a)/l;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}function Op(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function T_(n,e){let t=1-n;return t*t*e}function S_(n,e){return 2*(1-n)*n*e}function A_(n,e){return n*n*e}function Zo(n,e,t,i){return T_(n,e)+S_(n,t)+A_(n,i)}function R_(n,e){let t=1-n;return t*t*t*e}function C_(n,e){let t=1-n;return 3*t*t*n*e}function P_(n,e){return 3*(1-n)*n*n*e}function I_(n,e){return n*n*n*e}function Jo(n,e,t,i,s){return R_(n,e)+C_(n,t)+P_(n,i)+I_(n,s)}function fm(n,e,t,i,s){let r,o;if(s===$_(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Hp(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Hp(r,n[r],n[r+1],o);return o&&il(o,o.next)&&(ca(o),o=o.next),o}function lr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(il(t,t.next)||$t(t.prev,t,t.next)===0)){if(ca(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function oa(n,e,t,i,s,r,o){if(!n)return;!o&&r&&V_(n,i,s,r);let a=n,c,u;for(;n.prev!==n.next;){if(c=n.prev,u=n.next,r?U_(n,i,s,r):D_(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(u.i/t|0),ca(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=N_(lr(n),e,t),oa(n,e,t,i,s,r,2)):o===2&&z_(n,e,t,i,s,r):oa(lr(n),e,t,i,s,r,1);break}}}function D_(n){let e=n.prev,t=n,i=n.next;if($t(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,u=i.y,h=s<r?s<o?s:o:r<o?r:o,l=a<c?a<u?a:u:c<u?c:u,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>u?a:u:c>u?c:u,p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=l&&p.y<=d&&Zr(s,a,r,c,o,u,p.x,p.y)&&$t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function U_(n,e,t,i){let s=n.prev,r=n,o=n.next;if($t(s,r,o)>=0)return!1;let a=s.x,c=r.x,u=o.x,h=s.y,l=r.y,f=o.y,d=a<c?a<u?a:u:c<u?c:u,p=h<l?h<f?h:f:l<f?l:f,g=a>c?a>u?a:u:c>u?c:u,x=h>l?h>f?h:f:l>f?l:f,m=Gh(d,p,e,t,i),_=Gh(g,x,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&Zr(a,h,c,l,u,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=g&&v.y>=p&&v.y<=x&&v!==s&&v!==o&&Zr(a,h,c,l,u,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&Zr(a,h,c,l,u,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=g&&v.y>=p&&v.y<=x&&v!==s&&v!==o&&Zr(a,h,c,l,u,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function N_(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!il(s,r)&&dm(s,i,i.next,r)&&aa(s,r)&&aa(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),ca(i),ca(i.next),i=n=r),i=i.next}while(i!==n);return lr(i)}function z_(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&q_(o,a)){let c=pm(o,a);o=lr(o,o.next),c=lr(c,c.next),oa(o,e,t,i,s,r,0),oa(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function F_(n,e,t,i){let s=[],r,o,a,c,u;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,u=fm(n,a,c,i,!1),u===u.next&&(u.steiner=!0),s.push(W_(u));for(s.sort(B_),r=0;r<s.length;r++)t=O_(s[r],t);return t}function B_(n,e){return n.x-e.x}function O_(n,e){let t=H_(n,e);if(!t)return e;let i=pm(t,n);return lr(i,i.next),lr(t,t.next)}function H_(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,u=s.y,h=1/0,l;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Zr(o<u?r:i,o,c,u,o<u?i:r,o,t.x,t.y)&&(l=Math.abs(o-t.y)/(r-t.x),aa(t,n)&&(l<h||l===h&&(t.x>s.x||t.x===s.x&&k_(s,t)))&&(s=t,h=l)),t=t.next;while(t!==a);return s}function k_(n,e){return $t(n.prev,n,e.prev)<0&&$t(e.next,n,n.next)<0}function V_(n,e,t,i){let s=n;do s.z===0&&(s.z=Gh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,G_(s)}function G_(n){let e,t,i,s,r,o,a,c,u=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<u&&(a++,i=i.nextZ,!!i);e++);for(c=u;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,u*=2}while(o>1);return n}function Gh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function W_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Zr(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function q_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!X_(n,e)&&(aa(n,e)&&aa(e,n)&&Y_(n,e)&&($t(n.prev,n,e.prev)||$t(n,e.prev,e))||il(n,e)&&$t(n.prev,n,n.next)>0&&$t(e.prev,e,e.next)>0)}function $t(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function il(n,e){return n.x===e.x&&n.y===e.y}function dm(n,e,t,i){let s=_c($t(n,e,t)),r=_c($t(n,e,i)),o=_c($t(t,i,n)),a=_c($t(t,i,e));return!!(s!==r&&o!==a||s===0&&yc(n,t,e)||r===0&&yc(n,i,e)||o===0&&yc(t,n,i)||a===0&&yc(t,e,i))}function yc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _c(n){return n>0?1:n<0?-1:0}function X_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&dm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function aa(n,e){return $t(n.prev,n,n.next)<0?$t(n,e,n.next)>=0&&$t(n,n.prev,e)>=0:$t(n,e,n.prev)<0||$t(n,n.next,e)<0}function Y_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function pm(n,e){let t=new Wh(n.i,n.x,n.y),i=new Wh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Hp(n,e,t,i){let s=new Wh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ca(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $_(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function kp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Vp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function J_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Mc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function j_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Og,Ld,Hg,ha,sf,as,Is,Dn,Qt,Cs,Jr,rr,Dd,Ud,kg,nr,Vg,Gg,Wg,qg,Xg,Yg,$g,Zg,Nu,zu,Jg,jg,Kg,Qg,e1,t1,n1,i1,s1,Fu,Bu,Ou,eo,Hu,ku,Vu,Gu,rf,r1,o1,Ps,a1,c1,l1,of,u1,h1,f1,Xp,to,no,Wu,qu,el,Ls,ls,Xu,si,d1,Xa,en,eu,Zn,Ri,Yp,$p,jo,af,fs,Wi,ai,cf,lf,io,Zp,Jp,jp,ii,Kp,Qp,jr,so,fr,uf,em,hf,ff,bc,Ec,wc,Tc,Yu,$u,Zu,Ju,ju,Ku,Qu,eh,th,nh,ih,sh,rh,oh,ah,ch,lh,uh,hh,fh,dh,Sc,ph,mh,tm,gh,xh,vh,Ac,yh,tu,Nd,zd,Fd,p1,df,pf,m1,Rs,yt,fo,tl,Nt,Dr,Bd,g1,x1,v1,nm,y1,_1,M1,b1,Od,Hd,us,Rc,Ds,In,nu,_h,Ae,ht,su,kd,xt,Vd,Gd,Wd,qd,Xd,Ur,Mh,R1,Cc,C1,Tn,_t,bh,Gn,ro,Eh,tn,W,ou,Yd,Ci,ns,wi,Ya,Nr,zr,Fr,bs,Es,Zs,Oo,$a,Za,Js,P1,Ho,cu,Pi,is,lu,Ja,ws,uu,ja,hu,Qo,tt,Br,Ti,I1,L1,Ts,Ka,ti,$d,Zd,on,Pc,D1,Jd,Or,ss,Qa,ko,U1,N1,jd,Kd,Qd,ep,z1,Hr,fu,Sn,Si,rs,du,os,kr,Vr,tp,pu,mu,gu,xu,vu,yu,ir,sm,Ss,ec,Qe,Ln,F1,qi,Jn,cs,rm,un,tc,It,Ic,Lc,Oe,k1,mi,Mu,Gr,ni,Vo,Mn,st,np,js,nc,ip,ic,sc,rc,bu,oc,sp,ac,je,Mt,W1,q1,X1,pn,Dc,As,rp,op,wn,Wr,qr,wh,Uc,Th,Eu,Y1,$1,Ai,Ks,lc,ea,An,J1,j1,K1,Q1,ex,tx,nx,ix,sx,rx,ox,ax,cx,lx,ux,hx,fx,dx,px,mx,gx,xx,vx,yx,_x,Mx,bx,Ex,wx,Tx,Sx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Ux,Nx,zx,Fx,Bx,Ox,Hx,kx,Vx,Gx,Wx,qx,Xx,Yx,$x,Zx,Jx,jx,Kx,Qx,ev,tv,nv,iv,sv,rv,ov,av,cv,lv,uv,hv,fv,dv,pv,mv,gv,xv,vv,yv,_v,Mv,bv,Ev,wv,Tv,Sv,Av,Rv,Cv,Pv,Iv,Lv,Dv,Uv,Nv,zv,Fv,Bv,Ov,Hv,kv,Vv,Gv,Wv,qv,Xv,Yv,$v,Zv,Jv,jv,Kv,Qv,ey,ty,ny,iy,sy,ry,oy,ay,cy,ly,uy,hy,fy,dy,py,my,gy,xy,vy,yy,_y,My,by,Ey,wy,Ty,Sy,Ay,Ry,pt,Ne,Gi,uc,Qs,Cy,Us,$r,ap,sr,wu,cp,Tu,Su,Au,Ru,tr,Xr,lp,ao,co,cm,dp,lm,um,hm,pp,mp,gp,xp,vp,Sh,Ah,Rh,Cu,Qr,L2,D2,Mp,fc,V2,G2,q2,Q2,Ph,Ih,o_,ta,Lh,u_,h_,d_,Dh,Pt,v_,$o,y_,__,Uh,Nh,er,M_,Nc,zc,Ns,ri,Ii,Yr,Ip,dc,Lp,w_,Go,Wo,Un,na,Fc,Bc,Dp,qo,pc,Pu,Up,zh,Np,zp,lo,Fh,Fp,Bh,gc,xc,ia,oi,xi,sa,Oh,vc,Iu,Lu,Du,ra,Oc,Hh,Hc,kh,kc,Vc,Gc,Wc,Vh,or,ar,Bt,Yt,cr,qc,vi,L_,gi,Li,Z_,an,Xc,Yc,Nn,nn,$c,la,yi,uo,qh,Xh,Yh,Di,ur,$h,Zh,Jh,Zc,hr,jh,Gp,Kh,K_,ua,Qh,Jc,jc,Kc,Uu,Wp,qp,ef,tf,Qc,ho,xf,Q_,vf,eM,tM,nM,iM,sM,rM,oM,nf,Xt,Hb,jn=_n(()=>{Og=0,Ld=1,Hg=2,ha=1,sf=2,as=3,Is=0,Dn=1,Qt=2,Cs=0,Jr=1,rr=2,Dd=3,Ud=4,kg=5,nr=100,Vg=101,Gg=102,Wg=103,qg=104,Xg=200,Yg=201,$g=202,Zg=203,Nu=204,zu=205,Jg=206,jg=207,Kg=208,Qg=209,e1=210,t1=211,n1=212,i1=213,s1=214,Fu=0,Bu=1,Ou=2,eo=3,Hu=4,ku=5,Vu=6,Gu=7,rf=0,r1=1,o1=2,Ps=0,a1=1,c1=2,l1=3,of=4,u1=5,h1=6,f1=7,Xp=300,to=301,no=302,Wu=303,qu=304,el=306,Ls=1e3,ls=1001,Xu=1002,si=1003,d1=1004,Xa=1005,en=1006,eu=1007,Zn=1008,Ri=1009,Yp=1010,$p=1011,jo=1012,af=1013,fs=1014,Wi=1015,ai=1016,cf=1017,lf=1018,io=1020,Zp=35902,Jp=1021,jp=1022,ii=1023,Kp=1024,Qp=1025,jr=1026,so=1027,fr=1028,uf=1029,em=1030,hf=1031,ff=1033,bc=33776,Ec=33777,wc=33778,Tc=33779,Yu=35840,$u=35841,Zu=35842,Ju=35843,ju=36196,Ku=37492,Qu=37496,eh=37808,th=37809,nh=37810,ih=37811,sh=37812,rh=37813,oh=37814,ah=37815,ch=37816,lh=37817,uh=37818,hh=37819,fh=37820,dh=37821,Sc=36492,ph=36494,mh=36495,tm=36283,gh=36284,xh=36285,vh=36286,Ac=2300,yh=2301,tu=2302,Nd=2400,zd=2401,Fd=2402,p1=3200,df=3201,pf=0,m1=1,Rs="",yt="srgb",fo="srgb-linear",tl="linear",Nt="srgb",Dr=7680,Bd=519,g1=512,x1=513,v1=514,nm=515,y1=516,_1=517,M1=518,b1=519,Od=35044,Hd="300 es",us=2e3,Rc=2001,Ds=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nu=Math.PI/180,_h=180/Math.PI;Ae=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class n{constructor(e,t,i,s,r,o,a,c,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,u)}set(e,t,i,s,r,o,a,c,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],u=i[1],h=i[4],l=i[7],f=i[2],d=i[5],p=i[8],g=s[0],x=s[3],m=s[6],_=s[1],y=s[4],v=s[7],E=s[2],M=s[5],R=s[8];return r[0]=o*g+a*_+c*E,r[3]=o*x+a*y+c*M,r[6]=o*m+a*v+c*R,r[1]=u*g+h*_+l*E,r[4]=u*x+h*y+l*M,r[7]=u*m+h*v+l*R,r[2]=f*g+d*_+p*E,r[5]=f*x+d*y+p*M,r[8]=f*m+d*v+p*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],h=e[8];return t*o*h-t*a*u-i*r*h+i*a*c+s*r*u-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],h=e[8],l=h*o-a*u,f=a*c-h*r,d=u*r-o*c,p=t*l+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=l*g,e[1]=(s*u-h*i)*g,e[2]=(a*i-s*o)*g,e[3]=f*g,e[4]=(h*t-s*c)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(i*c-u*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),u=Math.sin(r);return this.set(i*c,i*u,-i*(c*o+u*a)+o+e,-s*u,s*c,-s*(-u*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(su.makeScale(e,t)),this}rotate(e){return this.premultiply(su.makeRotation(-e)),this}translate(e,t){return this.premultiply(su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},su=new ht;kd={};xt={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Nt&&(n.r=hs(n.r),n.g=hs(n.g),n.b=hs(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Nt&&(n.r=Kr(n.r),n.g=Kr(n.g),n.b=Kr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Rs?tl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};Vd=[.64,.33,.3,.6,.15,.06],Gd=[.2126,.7152,.0722],Wd=[.3127,.329],qd=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xd=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xt.define({[fo]:{primaries:Vd,whitePoint:Wd,transfer:tl,toXYZ:qd,fromXYZ:Xd,luminanceCoefficients:Gd,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:Vd,whitePoint:Wd,transfer:Nt,toXYZ:qd,fromXYZ:Xd,luminanceCoefficients:Gd,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}});Mh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ur===void 0&&(Ur=Ko("canvas")),Ur.width=e.width,Ur.height=e.height;let i=Ur.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ur}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ko("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hs(t[i]/255)*255):t[i]=hs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},R1=0,Cc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=po(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ru(s[o].image)):r.push(ru(s[o]))}else r=ru(s);i.url=r}return t||(e.images[this.uuid]=i),i}};C1=0,Tn=class n extends Ds{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ls,s=ls,r=en,o=Zn,a=ii,c=Ri,u=n.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=po(),this.name="",this.source=new Cc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case ls:e.x=e.x<0?0:1;break;case Xu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case ls:e.y=e.y<0?0:1;break;case Xu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Xp;Tn.DEFAULT_ANISOTROPY=1;_t=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,u=c[0],h=c[4],l=c[8],f=c[1],d=c[5],p=c[9],g=c[2],x=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(l-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(l+g)<.1&&Math.abs(p+x)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(u+1)/2,v=(d+1)/2,E=(m+1)/2,M=(h+f)/4,R=(l+g)/4,I=(p+x)/4;return y>v&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=R/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=I/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=R/r,s=I/r),this.set(i,s,r,t),this}let _=Math.sqrt((x-p)*(x-p)+(l-g)*(l-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(x-p)/_,this.y=(l-g)/_,this.z=(f-h)/_,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bh=class extends Ds{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Cc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends bh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ro=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Eh=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],u=i[s+1],h=i[s+2],l=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=u,e[t+2]=h,e[t+3]=l;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=g;return}if(l!==g||c!==f||u!==d||h!==p){let x=1-a,m=c*f+u*d+h*p+l*g,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let E=Math.sqrt(y),M=Math.atan2(E,m*_);x=Math.sin(x*M)/E,a=Math.sin(a*M)/E}let v=a*_;if(c=c*x+f*v,u=u*x+d*v,h=h*x+p*v,l=l*x+g*v,x===1-a){let E=1/Math.sqrt(c*c+u*u+h*h+l*l);c*=E,u*=E,h*=E,l*=E}}e[t]=c,e[t+1]=u,e[t+2]=h,e[t+3]=l}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],u=i[s+2],h=i[s+3],l=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*l+c*d-u*f,e[t+1]=c*p+h*f+u*l-a*d,e[t+2]=u*p+h*d+a*f-c*l,e[t+3]=h*p-a*l-c*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,u=a(i/2),h=a(s/2),l=a(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*l+u*d*p,this._y=u*d*l-f*h*p,this._z=u*h*p+f*d*l,this._w=u*h*l-f*d*p;break;case"YXZ":this._x=f*h*l+u*d*p,this._y=u*d*l-f*h*p,this._z=u*h*p-f*d*l,this._w=u*h*l+f*d*p;break;case"ZXY":this._x=f*h*l-u*d*p,this._y=u*d*l+f*h*p,this._z=u*h*p+f*d*l,this._w=u*h*l-f*d*p;break;case"ZYX":this._x=f*h*l-u*d*p,this._y=u*d*l+f*h*p,this._z=u*h*p-f*d*l,this._w=u*h*l+f*d*p;break;case"YZX":this._x=f*h*l+u*d*p,this._y=u*d*l+f*h*p,this._z=u*h*p-f*d*l,this._w=u*h*l-f*d*p;break;case"XZY":this._x=f*h*l-u*d*p,this._y=u*d*l-f*h*p,this._z=u*h*p+f*d*l,this._w=u*h*l+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],u=t[2],h=t[6],l=t[10],f=i+a+l;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(i>a&&i>l){let d=2*Math.sqrt(1+i-a-l);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>l){let d=2*Math.sqrt(1+a-i-l);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+l-i-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,u=t._z,h=t._w;return this._x=i*h+o*a+s*u-r*c,this._y=s*h+o*c+r*a-i*u,this._z=r*h+o*u+i*c-s*a,this._w=o*h-i*a-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let u=Math.sqrt(c),h=Math.atan2(u,a),l=Math.sin((1-t)*h)/u,f=Math.sin(t*h)/u;return this._w=o*l+this._w*f,this._x=i*l+this._x*f,this._y=s*l+this._y*f,this._z=r*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,u=2*(o*s-a*i),h=2*(a*t-r*s),l=2*(r*i-o*t);return this.x=t+c*u+o*l-a*h,this.y=i+c*h+a*u-r*l,this.z=s+c*l+r*h-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ou.copy(this).projectOnVector(e),this.sub(ou)}reflect(e){return this.sub(ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ou=new W,Yd=new tn,Ci=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ya.copy(i.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oo),$a.subVectors(this.max,Oo),Nr.subVectors(e.a,Oo),zr.subVectors(e.b,Oo),Fr.subVectors(e.c,Oo),bs.subVectors(zr,Nr),Es.subVectors(Fr,zr),Zs.subVectors(Nr,Fr);let t=[0,-bs.z,bs.y,0,-Es.z,Es.y,0,-Zs.z,Zs.y,bs.z,0,-bs.x,Es.z,0,-Es.x,Zs.z,0,-Zs.x,-bs.y,bs.x,0,-Es.y,Es.x,0,-Zs.y,Zs.x,0];return!au(t,Nr,zr,Fr,$a)||(t=[1,0,0,0,1,0,0,0,1],!au(t,Nr,zr,Fr,$a))?!1:(Za.crossVectors(bs,Es),t=[Za.x,Za.y,Za.z],au(t,Nr,zr,Fr,$a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ns=[new W,new W,new W,new W,new W,new W,new W,new W],wi=new W,Ya=new Ci,Nr=new W,zr=new W,Fr=new W,bs=new W,Es=new W,Zs=new W,Oo=new W,$a=new W,Za=new W,Js=new W;P1=new Ci,Ho=new W,cu=new W,Pi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):P1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);let t=Ho.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ho,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(cu)),this.expandByPoint(Ho.copy(e.center).sub(cu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},is=new W,lu=new W,Ja=new W,ws=new W,uu=new W,ja=new W,hu=new W,Qo=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){lu.copy(e).add(t).multiplyScalar(.5),Ja.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(lu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ja),a=ws.dot(this.direction),c=-ws.dot(Ja),u=ws.lengthSq(),h=Math.abs(1-o*o),l,f,d,p;if(h>0)if(l=o*c-a,f=o*a-c,p=r*h,l>=0)if(f>=-p)if(f<=p){let g=1/h;l*=g,f*=g,d=l*(l+o*f+2*a)+f*(o*l+f+2*c)+u}else f=r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*c)+u;else f=-r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*c)+u;else f<=-p?(l=Math.max(0,-(-o*r+a)),f=l>0?-r:Math.min(Math.max(-r,-c),r),d=-l*l+f*(f+2*c)+u):f<=p?(l=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+u):(l=Math.max(0,-(o*r+a)),f=l>0?r:Math.min(Math.max(-r,-c),r),d=-l*l+f*(f+2*c)+u);else f=o>0?-r:r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(lu).addScaledVector(Ja,f),d}intersectSphere(e,t){is.subVectors(e.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,u=1/this.direction.x,h=1/this.direction.y,l=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),l>=0?(a=(e.min.z-f.z)*l,c=(e.max.z-f.z)*l):(a=(e.max.z-f.z)*l,c=(e.min.z-f.z)*l),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,i,s,r){uu.subVectors(t,e),ja.subVectors(i,e),hu.crossVectors(uu,ja);let o=this.direction.dot(hu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ws.subVectors(this.origin,e);let c=a*this.direction.dot(ja.crossVectors(ws,ja));if(c<0)return null;let u=a*this.direction.dot(uu.cross(ws));if(u<0||c+u>o)return null;let h=-a*ws.dot(hu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class n{constructor(e,t,i,s,r,o,a,c,u,h,l,f,d,p,g,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,u,h,l,f,d,p,g,x)}set(e,t,i,s,r,o,a,c,u,h,l,f,d,p,g,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=u,m[6]=h,m[10]=l,m[14]=f,m[3]=d,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),u=Math.sin(s),h=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*l,p=a*h,g=a*l;t[0]=c*h,t[4]=-c*l,t[8]=u,t[1]=d+p*u,t[5]=f-g*u,t[9]=-a*c,t[2]=g-f*u,t[6]=p+d*u,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*l,p=u*h,g=u*l;t[0]=f+g*a,t[4]=p*a-d,t[8]=o*u,t[1]=o*l,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=g+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*l,p=u*h,g=u*l;t[0]=f-g*a,t[4]=-o*l,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*u,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*l,p=a*h,g=a*l;t[0]=c*h,t[4]=p*u-d,t[8]=f*u+g,t[1]=c*l,t[5]=g*u+f,t[9]=d*u-p,t[2]=-u,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*u,p=a*c,g=a*u;t[0]=c*h,t[4]=g-f*l,t[8]=p*l+d,t[1]=l,t[5]=o*h,t[9]=-a*h,t[2]=-u*h,t[6]=d*l+p,t[10]=f-g*l}else if(e.order==="XZY"){let f=o*c,d=o*u,p=a*c,g=a*u;t[0]=c*h,t[4]=-l,t[8]=u*h,t[1]=f*l+g,t[5]=o*h,t[9]=d*l-p,t[2]=p*l-d,t[6]=a*h,t[10]=g*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I1,e,L1)}lookAt(e,t,i){let s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ts.crossVectors(i,ti),Ts.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ts.crossVectors(i,ti)),Ts.normalize(),Ka.crossVectors(ti,Ts),s[0]=Ts.x,s[4]=Ka.x,s[8]=ti.x,s[1]=Ts.y,s[5]=Ka.y,s[9]=ti.y,s[2]=Ts.z,s[6]=Ka.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],u=i[12],h=i[1],l=i[5],f=i[9],d=i[13],p=i[2],g=i[6],x=i[10],m=i[14],_=i[3],y=i[7],v=i[11],E=i[15],M=s[0],R=s[4],I=s[8],w=s[12],b=s[1],C=s[5],H=s[9],Z=s[13],J=s[2],N=s[6],D=s[10],q=s[14],F=s[3],K=s[7],A=s[11],V=s[15];return r[0]=o*M+a*b+c*J+u*F,r[4]=o*R+a*C+c*N+u*K,r[8]=o*I+a*H+c*D+u*A,r[12]=o*w+a*Z+c*q+u*V,r[1]=h*M+l*b+f*J+d*F,r[5]=h*R+l*C+f*N+d*K,r[9]=h*I+l*H+f*D+d*A,r[13]=h*w+l*Z+f*q+d*V,r[2]=p*M+g*b+x*J+m*F,r[6]=p*R+g*C+x*N+m*K,r[10]=p*I+g*H+x*D+m*A,r[14]=p*w+g*Z+x*q+m*V,r[3]=_*M+y*b+v*J+E*F,r[7]=_*R+y*C+v*N+E*K,r[11]=_*I+y*H+v*D+E*A,r[15]=_*w+y*Z+v*q+E*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],u=e[13],h=e[2],l=e[6],f=e[10],d=e[14],p=e[3],g=e[7],x=e[11],m=e[15];return p*(+r*c*l-s*u*l-r*a*f+i*u*f+s*a*d-i*c*d)+g*(+t*c*d-t*u*f+r*o*f-s*o*d+s*u*h-r*c*h)+x*(+t*u*l-t*a*d-r*o*l+i*o*d+r*a*h-i*u*h)+m*(-s*a*h-t*c*l+t*a*f+s*o*l-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],h=e[8],l=e[9],f=e[10],d=e[11],p=e[12],g=e[13],x=e[14],m=e[15],_=l*x*u-g*f*u+g*c*d-a*x*d-l*c*m+a*f*m,y=p*f*u-h*x*u-p*c*d+o*x*d+h*c*m-o*f*m,v=h*g*u-p*l*u+p*a*d-o*g*d-h*a*m+o*l*m,E=p*l*c-h*g*c-p*a*f+o*g*f+h*a*x-o*l*x,M=t*_+i*y+s*v+r*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=_*R,e[1]=(g*f*r-l*x*r-g*s*d+i*x*d+l*s*m-i*f*m)*R,e[2]=(a*x*r-g*c*r+g*s*u-i*x*u-a*s*m+i*c*m)*R,e[3]=(l*c*r-a*f*r-l*s*u+i*f*u+a*s*d-i*c*d)*R,e[4]=y*R,e[5]=(h*x*r-p*f*r+p*s*d-t*x*d-h*s*m+t*f*m)*R,e[6]=(p*c*r-o*x*r-p*s*u+t*x*u+o*s*m-t*c*m)*R,e[7]=(o*f*r-h*c*r+h*s*u-t*f*u-o*s*d+t*c*d)*R,e[8]=v*R,e[9]=(p*l*r-h*g*r-p*i*d+t*g*d+h*i*m-t*l*m)*R,e[10]=(o*g*r-p*a*r+p*i*u-t*g*u-o*i*m+t*a*m)*R,e[11]=(h*a*r-o*l*r-h*i*u+t*l*u+o*i*d-t*a*d)*R,e[12]=E*R,e[13]=(h*g*s-p*l*s+p*i*f-t*g*f-h*i*x+t*l*x)*R,e[14]=(p*a*s-o*g*s-p*i*c+t*g*c+o*i*x-t*a*x)*R,e[15]=(o*l*s-h*a*s+h*i*c-t*l*c-o*i*f+t*a*f)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,u=r*o,h=r*a;return this.set(u*o+i,u*a-s*c,u*c+s*a,0,u*a+s*c,h*a+i,h*c-s*o,0,u*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,u=r+r,h=o+o,l=a+a,f=r*u,d=r*h,p=r*l,g=o*h,x=o*l,m=a*l,_=c*u,y=c*h,v=c*l,E=i.x,M=i.y,R=i.z;return s[0]=(1-(g+m))*E,s[1]=(d+v)*E,s[2]=(p-y)*E,s[3]=0,s[4]=(d-v)*M,s[5]=(1-(f+m))*M,s[6]=(x+_)*M,s[7]=0,s[8]=(p+y)*R,s[9]=(x-_)*R,s[10]=(1-(f+g))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Br.set(s[0],s[1],s[2]).length(),o=Br.set(s[4],s[5],s[6]).length(),a=Br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ti.copy(this);let u=1/r,h=1/o,l=1/a;return Ti.elements[0]*=u,Ti.elements[1]*=u,Ti.elements[2]*=u,Ti.elements[4]*=h,Ti.elements[5]*=h,Ti.elements[6]*=h,Ti.elements[8]*=l,Ti.elements[9]*=l,Ti.elements[10]*=l,t.setFromRotationMatrix(Ti),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=us){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),l=(t+e)/(t-e),f=(i+s)/(i-s),d,p;if(a===us)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Rc)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=l,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=us){let c=this.elements,u=1/(t-e),h=1/(i-s),l=1/(o-r),f=(t+e)*u,d=(i+s)*h,p,g;if(a===us)p=(o+r)*l,g=-2*l;else if(a===Rc)p=r*l,g=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Br=new W,Ti=new tt,I1=new W(0,0,0),L1=new W(1,1,1),Ts=new W,Ka=new W,ti=new W,$d=new tt,Zd=new tn,on=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],u=s[5],h=s[9],l=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(bn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-bn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(bn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-bn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $d.makeRotationFromQuaternion(e),this.setFromRotationMatrix($d,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";Pc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},D1=0,Jd=new W,Or=new tn,ss=new tt,Qa=new W,ko=new W,U1=new W,N1=new tn,jd=new W(1,0,0),Kd=new W(0,1,0),Qd=new W(0,0,1),ep={type:"added"},z1={type:"removed"},Hr={type:"childadded",child:null},fu={type:"childremoved",child:null},Sn=class n extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new on,i=new tn,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new ht}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(jd,e)}rotateY(e){return this.rotateOnAxis(Kd,e)}rotateZ(e){return this.rotateOnAxis(Qd,e)}translateOnAxis(e,t){return Jd.copy(e).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jd,e)}translateY(e){return this.translateOnAxis(Kd,e)}translateZ(e){return this.translateOnAxis(Qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qa.copy(e):Qa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(ko,Qa,this.up):ss.lookAt(Qa,ko,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(ss),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ep),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(z1),fu.child=e,this.dispatchEvent(fu),fu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ep),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,U1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,N1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){let l=c[u];r(e.shapes,l)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),u=o(e.textures),h=o(e.images),l=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),l.length>0&&(i.shapes=l),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let u in a){let h=a[u];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Sn.DEFAULT_UP=new W(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Si=new W,rs=new W,du=new W,os=new W,kr=new W,Vr=new W,tp=new W,pu=new W,mu=new W,gu=new W,xu=new _t,vu=new _t,yu=new _t,ir=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Si.subVectors(s,t),rs.subVectors(i,t),du.subVectors(e,t);let o=Si.dot(Si),a=Si.dot(rs),c=Si.dot(du),u=rs.dot(rs),h=rs.dot(du),l=o*u-a*a;if(l===0)return r.set(0,0,0),null;let f=1/l,d=(u*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,os)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,os.x),c.addScaledVector(o,os.y),c.addScaledVector(a,os.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return xu.setScalar(0),vu.setScalar(0),yu.setScalar(0),xu.fromBufferAttribute(e,t),vu.fromBufferAttribute(e,i),yu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xu,r.x),o.addScaledVector(vu,r.y),o.addScaledVector(yu,r.z),o}static isFrontFacing(e,t,i,s){return Si.subVectors(i,t),rs.subVectors(e,t),Si.cross(rs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Si.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;kr.subVectors(s,i),Vr.subVectors(r,i),pu.subVectors(e,i);let c=kr.dot(pu),u=Vr.dot(pu);if(c<=0&&u<=0)return t.copy(i);mu.subVectors(e,s);let h=kr.dot(mu),l=Vr.dot(mu);if(h>=0&&l<=h)return t.copy(s);let f=c*l-h*u;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(kr,o);gu.subVectors(e,r);let d=kr.dot(gu),p=Vr.dot(gu);if(p>=0&&d<=p)return t.copy(r);let g=d*u-c*p;if(g<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(i).addScaledVector(Vr,a);let x=h*p-d*l;if(x<=0&&l-h>=0&&d-p>=0)return tp.subVectors(r,s),a=(l-h)/(l-h+(d-p)),t.copy(s).addScaledVector(tp,a);let m=1/(x+g+f);return o=g*m,a=f*m,t.copy(i).addScaledVector(kr,o).addScaledVector(Vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},ec={h:0,s:0,l:0};Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=xt.workingColorSpace){if(e=E1(e,1),t=bn(t,0,1),i=bn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=_u(o,r,e+1/3),this.g=_u(o,r,e),this.b=_u(o,r,e-1/3)}return xt.toWorkingColorSpace(this,s),this}setStyle(e,t=yt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let i=sm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=Kr(e.r),this.g=Kr(e.g),this.b=Kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return xt.fromWorkingColorSpace(Ln.copy(this),e),Math.round(bn(Ln.r*255,0,255))*65536+Math.round(bn(Ln.g*255,0,255))*256+Math.round(bn(Ln.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.fromWorkingColorSpace(Ln.copy(this),t);let i=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,u,h=(a+o)/2;if(a===o)c=0,u=0;else{let l=o-a;switch(u=h<=.5?l/(o+a):l/(2-o-a),o){case i:c=(s-r)/l+(s<r?6:0);break;case s:c=(r-i)/l+2;break;case r:c=(i-s)/l+4;break}c/=6}return e.h=c,e.s=u,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.fromWorkingColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=yt){xt.fromWorkingColorSpace(Ln.copy(this),e);let t=Ln.r,i=Ln.g,s=Ln.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(ec);let i=iu(Ss.h,ec.h,t),s=iu(Ss.s,ec.s,t),r=iu(Ss.l,ec.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Qe;Qe.NAMES=sm;F1=0,qi=class extends Ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=po(),this.name="",this.blending=Jr,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nu,this.blendDst=zu,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dr,this.stencilZFail=Dr,this.stencilZPass=Dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jr&&(i.blending=this.blending),this.side!==Is&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nu&&(i.blendSrc=this.blendSrc),this.blendDst!==zu&&(i.blendDst=this.blendDst),this.blendEquation!==nr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==eo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Dr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Dr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Dr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Jn=class extends qi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cs=B1();rm={toHalfFloat:O1,fromHalfFloat:H1},un=new W,tc=new Ae,It=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Od,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)tc.fromBufferAttribute(this,t),tc.applyMatrix3(e),this.setXY(t,tc.x,tc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Bo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bo(t,this.array)),t}setX(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bo(t,this.array)),t}setY(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bo(t,this.array)),t}setW(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=$n(t,this.array),i=$n(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=$n(t,this.array),i=$n(i,this.array),s=$n(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=$n(t,this.array),i=$n(i,this.array),s=$n(s,this.array),r=$n(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Od&&(e.usage=this.usage),e}},Ic=class extends It{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Lc=class extends It{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Oe=class extends It{constructor(e,t,i){super(new Float32Array(e),t,i)}},k1=0,mi=new tt,Mu=new Sn,Gr=new W,ni=new Ci,Vo=new Ci,Mn=new W,st=class n extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(im(e)?Lc:Ic)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,i){return mi.makeTranslation(e,t,i),this.applyMatrix4(mi),this}scale(e,t,i){return mi.makeScale(e,t,i),this.applyMatrix4(mi),this}lookAt(e){return Mu.lookAt(e),Mu.updateMatrix(),this.applyMatrix4(Mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Vo.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(ni.min,Vo.min),ni.expandByPoint(Mn),Mn.addVectors(ni.max,Vo.max),ni.expandByPoint(Mn)):(ni.expandByPoint(Vo.min),ni.expandByPoint(Vo.max))}ni.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)Mn.fromBufferAttribute(a,u),c&&(Gr.fromBufferAttribute(e,u),Mn.add(Gr)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new W,c[I]=new W;let u=new W,h=new W,l=new W,f=new Ae,d=new Ae,p=new Ae,g=new W,x=new W;function m(I,w,b){u.fromBufferAttribute(i,I),h.fromBufferAttribute(i,w),l.fromBufferAttribute(i,b),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,b),h.sub(u),l.sub(u),d.sub(f),p.sub(f);let C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(l,-d.y).multiplyScalar(C),x.copy(l).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(C),a[I].add(g),a[w].add(g),a[b].add(g),c[I].add(x),c[w].add(x),c[b].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,w=_.length;I<w;++I){let b=_[I],C=b.start,H=b.count;for(let Z=C,J=C+H;Z<J;Z+=3)m(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let y=new W,v=new W,E=new W,M=new W;function R(I){E.fromBufferAttribute(s,I),M.copy(E);let w=a[I];y.copy(w),y.sub(E.multiplyScalar(E.dot(w))).normalize(),v.crossVectors(M,w);let C=v.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,C)}for(let I=0,w=_.length;I<w;++I){let b=_[I],C=b.start,H=b.count;for(let Z=C,J=C+H;Z<J;Z+=3)R(e.getX(Z+0)),R(e.getX(Z+1)),R(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,u=new W,h=new W,l=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),g=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),h.subVectors(o,r),l.subVectors(s,r),h.cross(l),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,g),u.fromBufferAttribute(i,x),a.add(h),c.add(h),u.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(x,u.x,u.y,u.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),l.subVectors(s,r),h.cross(l),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,c){let u=a.array,h=a.itemSize,l=a.normalized,f=new u.constructor(c.length*h),d=0,p=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let m=0;m<h;m++)f[p++]=u[d++]}return new It(f,h,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],u=e(c,i);t.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let c=[],u=r[a];for(let h=0,l=u.length;h<l;h++){let f=u[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let u=i[c];e.data.attributes[c]=u.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],h=[];for(let l=0,f=u.length;l<f;l++){let d=u[l];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],l=r[u];for(let f=0,d=l.length;f<d;f++)h.push(l[f].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,h=o.length;u<h;u++){let l=o[u];this.addGroup(l.start,l.count,l.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},np=new tt,js=new Qo,nc=new Pi,ip=new W,ic=new W,sc=new W,rc=new W,bu=new W,oc=new W,sp=new W,ac=new W,je=class extends Sn{constructor(e=new st,t=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){oc.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let h=a[c],l=r[c];h!==0&&(bu.fromBufferAttribute(l,e),o?oc.addScaledVector(bu,h):oc.addScaledVector(bu.sub(t),h))}t.add(oc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(nc.containsPoint(js.origin)===!1&&(js.intersectSphere(nc,ip)===null||js.origin.distanceToSquared(ip)>(e.far-e.near)**2))&&(np.copy(r).invert(),js.copy(e.ray).applyMatrix4(np),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,l=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let x=f[p],m=o[x.materialIndex],_=Math.max(x.start,d.start),y=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let v=_,E=y;v<E;v+=3){let M=a.getX(v),R=a.getX(v+1),I=a.getX(v+2);s=cc(this,m,e,i,u,h,l,M,R,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let _=a.getX(x),y=a.getX(x+1),v=a.getX(x+2);s=cc(this,o,e,i,u,h,l,_,y,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let x=f[p],m=o[x.materialIndex],_=Math.max(x.start,d.start),y=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let v=_,E=y;v<E;v+=3){let M=v,R=v+1,I=v+2;s=cc(this,m,e,i,u,h,l,M,R,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let _=x,y=x+1,v=x+2;s=cc(this,o,e,i,u,h,l,_,y,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};Mt=class n extends st{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],u=[],h=[],l=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(l,2));function p(g,x,m,_,y,v,E,M,R,I,w){let b=v/R,C=E/I,H=v/2,Z=E/2,J=M/2,N=R+1,D=I+1,q=0,F=0,K=new W;for(let A=0;A<D;A++){let V=A*C-Z;for(let G=0;G<N;G++){let ce=G*b-H;K[g]=ce*_,K[x]=V*y,K[m]=J,u.push(K.x,K.y,K.z),K[g]=0,K[x]=0,K[m]=M>0?1:-1,h.push(K.x,K.y,K.z),l.push(G/R),l.push(1-A/I),q+=1}}for(let A=0;A<I;A++)for(let V=0;V<R;V++){let G=f+V+N*A,ce=f+V+N*(A+1),X=f+(V+1)+N*(A+1),B=f+(V+1)+N*A;c.push(G,ce,B),c.push(ce,X,B),F+=6}a.addGroup(d,F,w),d+=F,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};W1={clone:oo,merge:Vn},q1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends qi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q1,this.fragmentShader=X1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=G1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Dc=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=us}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},As=new W,rp=new Ae,op=new Ae,wn=class extends Dc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_h*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _h*2*Math.atan(Math.tan(nu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,rp,op),t.subVectors(op,rp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/u,s*=o.width/c,i*=o.height/u}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wr=-90,qr=1,wh=class extends Sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Wr,qr,e,t);s.layers=this.layers,this.add(s);let r=new wn(Wr,qr,e,t);r.layers=this.layers,this.add(r);let o=new wn(Wr,qr,e,t);o.layers=this.layers,this.add(o);let a=new wn(Wr,qr,e,t);a.layers=this.layers,this.add(a);let c=new wn(Wr,qr,e,t);c.layers=this.layers,this.add(c);let u=new wn(Wr,qr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let u of t)this.remove(u);if(e===us)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Rc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,u,h]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,u),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(l,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Uc=class extends Tn{constructor(e,t,i,s,r,o,a,c,u,h){e=e!==void 0?e:[],t=t!==void 0?t:to,super(e,t,i,s,r,o,a,c,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Th=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Uc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mt(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:oo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:Cs});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=en),new wh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Eu=new W,Y1=new W,$1=new ht,Ai=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Eu.subVectors(i,t).cross(Y1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Eu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$1.getNormalMatrix(e),s=this.coplanarPoint(Eu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ks=new Pi,lc=new W,ea=class{constructor(e=new Ai,t=new Ai,i=new Ai,s=new Ai,r=new Ai,o=new Ai){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=us){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],u=s[4],h=s[5],l=s[6],f=s[7],d=s[8],p=s[9],g=s[10],x=s[11],m=s[12],_=s[13],y=s[14],v=s[15];if(i[0].setComponents(c-r,f-u,x-d,v-m).normalize(),i[1].setComponents(c+r,f+u,x+d,v+m).normalize(),i[2].setComponents(c+o,f+h,x+p,v+_).normalize(),i[3].setComponents(c-o,f-h,x-p,v-_).normalize(),i[4].setComponents(c-a,f-l,x-g,v-y).normalize(),t===us)i[5].setComponents(c+a,f+l,x+g,v+y).normalize();else if(t===Rc)i[5].setComponents(a,l,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){return Ks.center.set(0,0,0),Ks.radius=.7071067811865476,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(lc.x=s.normal.x>0?e.max.x:e.min.x,lc.y=s.normal.y>0?e.max.y:e.min.y,lc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};An=class n extends st{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),u=a+1,h=c+1,l=e/a,f=t/c,d=[],p=[],g=[],x=[];for(let m=0;m<h;m++){let _=m*f-o;for(let y=0;y<u;y++){let v=y*l-r;p.push(v,-_,0),g.push(0,0,1),x.push(y/a),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let y=_+u*m,v=_+u*(m+1),E=_+1+u*(m+1),M=_+1+u*m;d.push(y,v,M),d.push(v,E,M)}this.setIndex(d),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},J1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j1=`#ifdef USE_ALPHAHASH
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
#endif`,K1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ex=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nx=`#ifdef USE_AOMAP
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
#endif`,ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sx=`#ifdef USE_BATCHING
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
#endif`,rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lx=`#ifdef USE_IRIDESCENCE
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
#endif`,ux=`#ifdef USE_BUMPMAP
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yx=`#define PI 3.141592653589793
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
} // validated`,_x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mx=`vec3 transformedNormal = objectNormal;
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
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fx=`#ifdef USE_GRADIENTMAP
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
}`,Bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kx=`uniform bool receiveShadow;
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
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yx=`PhysicalMaterial material;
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
#endif`,$x=`struct PhysicalMaterial {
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
}`,Zx=`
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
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
#endif`,jx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ev=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rv=`#if defined( USE_POINTS_UV )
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
#endif`,ov=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,av=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`#ifdef USE_MORPHTARGETS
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
#endif`,fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vv=`#ifdef USE_NORMALMAP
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
#endif`,yv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Av=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uv=`float getShadowMask() {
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
}`,Nv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zv=`#ifdef USE_SKINNING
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
#endif`,Fv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bv=`#ifdef USE_SKINNING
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
#endif`,Ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gv=`#ifdef USE_TRANSMISSION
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
#endif`,Wv=`#ifdef USE_TRANSMISSION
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jv=`uniform sampler2D t2D;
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`#include <common>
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
}`,ny=`#if DEPTH_PACKING == 3200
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
}`,iy=`#define DISTANCE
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
}`,sy=`#define DISTANCE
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`uniform float scale;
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
}`,cy=`uniform vec3 diffuse;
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
}`,ly=`#include <common>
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
}`,uy=`uniform vec3 diffuse;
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
}`,hy=`#define LAMBERT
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
}`,fy=`#define LAMBERT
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
}`,dy=`#define MATCAP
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
}`,py=`#define MATCAP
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
}`,my=`#define NORMAL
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
}`,gy=`#define NORMAL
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
}`,xy=`#define PHONG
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
}`,vy=`#define PHONG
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
}`,yy=`#define STANDARD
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
}`,_y=`#define STANDARD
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
}`,My=`#define TOON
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
}`,by=`#define TOON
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
}`,Ey=`uniform float size;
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Sy=`uniform vec3 color;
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
}`,Ay=`uniform float rotation;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:J1,alphahash_pars_fragment:j1,alphamap_fragment:K1,alphamap_pars_fragment:Q1,alphatest_fragment:ex,alphatest_pars_fragment:tx,aomap_fragment:nx,aomap_pars_fragment:ix,batching_pars_vertex:sx,batching_vertex:rx,begin_vertex:ox,beginnormal_vertex:ax,bsdfs:cx,iridescence_fragment:lx,bumpmap_pars_fragment:ux,clipping_planes_fragment:hx,clipping_planes_pars_fragment:fx,clipping_planes_pars_vertex:dx,clipping_planes_vertex:px,color_fragment:mx,color_pars_fragment:gx,color_pars_vertex:xx,color_vertex:vx,common:yx,cube_uv_reflection_fragment:_x,defaultnormal_vertex:Mx,displacementmap_pars_vertex:bx,displacementmap_vertex:Ex,emissivemap_fragment:wx,emissivemap_pars_fragment:Tx,colorspace_fragment:Sx,colorspace_pars_fragment:Ax,envmap_fragment:Rx,envmap_common_pars_fragment:Cx,envmap_pars_fragment:Px,envmap_pars_vertex:Ix,envmap_physical_pars_fragment:Vx,envmap_vertex:Lx,fog_vertex:Dx,fog_pars_vertex:Ux,fog_fragment:Nx,fog_pars_fragment:zx,gradientmap_pars_fragment:Fx,lightmap_pars_fragment:Bx,lights_lambert_fragment:Ox,lights_lambert_pars_fragment:Hx,lights_pars_begin:kx,lights_toon_fragment:Gx,lights_toon_pars_fragment:Wx,lights_phong_fragment:qx,lights_phong_pars_fragment:Xx,lights_physical_fragment:Yx,lights_physical_pars_fragment:$x,lights_fragment_begin:Zx,lights_fragment_maps:Jx,lights_fragment_end:jx,logdepthbuf_fragment:Kx,logdepthbuf_pars_fragment:Qx,logdepthbuf_pars_vertex:ev,logdepthbuf_vertex:tv,map_fragment:nv,map_pars_fragment:iv,map_particle_fragment:sv,map_particle_pars_fragment:rv,metalnessmap_fragment:ov,metalnessmap_pars_fragment:av,morphinstance_vertex:cv,morphcolor_vertex:lv,morphnormal_vertex:uv,morphtarget_pars_vertex:hv,morphtarget_vertex:fv,normal_fragment_begin:dv,normal_fragment_maps:pv,normal_pars_fragment:mv,normal_pars_vertex:gv,normal_vertex:xv,normalmap_pars_fragment:vv,clearcoat_normal_fragment_begin:yv,clearcoat_normal_fragment_maps:_v,clearcoat_pars_fragment:Mv,iridescence_pars_fragment:bv,opaque_fragment:Ev,packing:wv,premultiplied_alpha_fragment:Tv,project_vertex:Sv,dithering_fragment:Av,dithering_pars_fragment:Rv,roughnessmap_fragment:Cv,roughnessmap_pars_fragment:Pv,shadowmap_pars_fragment:Iv,shadowmap_pars_vertex:Lv,shadowmap_vertex:Dv,shadowmask_pars_fragment:Uv,skinbase_vertex:Nv,skinning_pars_vertex:zv,skinning_vertex:Fv,skinnormal_vertex:Bv,specularmap_fragment:Ov,specularmap_pars_fragment:Hv,tonemapping_fragment:kv,tonemapping_pars_fragment:Vv,transmission_fragment:Gv,transmission_pars_fragment:Wv,uv_pars_fragment:qv,uv_pars_vertex:Xv,uv_vertex:Yv,worldpos_vertex:$v,background_vert:Zv,background_frag:Jv,backgroundCube_vert:jv,backgroundCube_frag:Kv,cube_vert:Qv,cube_frag:ey,depth_vert:ty,depth_frag:ny,distanceRGBA_vert:iy,distanceRGBA_frag:sy,equirect_vert:ry,equirect_frag:oy,linedashed_vert:ay,linedashed_frag:cy,meshbasic_vert:ly,meshbasic_frag:uy,meshlambert_vert:hy,meshlambert_frag:fy,meshmatcap_vert:dy,meshmatcap_frag:py,meshnormal_vert:my,meshnormal_frag:gy,meshphong_vert:xy,meshphong_frag:vy,meshphysical_vert:yy,meshphysical_frag:_y,meshtoon_vert:My,meshtoon_frag:by,points_vert:Ey,points_frag:wy,shadow_vert:Ty,shadow_frag:Sy,sprite_vert:Ay,sprite_frag:Ry},Ne={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Gi={basic:{uniforms:Vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Qe(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Vn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Vn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Qe(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Vn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Vn([Ne.points,Ne.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Vn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Vn([Ne.common,Ne.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Vn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Vn([Ne.sprite,Ne.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Vn([Ne.common,Ne.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Vn([Ne.lights,Ne.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Gi.physical={uniforms:Vn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};uc={r:0,b:0,g:0},Qs=new on,Cy=new tt;Us=class extends Dc{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$r=4,ap=[.125,.215,.35,.446,.526,.582],sr=20,wu=new Us,cp=new Qe,Tu=null,Su=0,Au=0,Ru=!1,tr=(1+Math.sqrt(5))/2,Xr=1/tr,lp=[new W(-tr,Xr,0),new W(tr,Xr,0),new W(-Xr,0,tr),new W(Xr,0,tr),new W(0,tr,-Xr),new W(0,tr,Xr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],ao=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Tu=this._renderer.getRenderTarget(),Su=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tu,Su,Au),this._renderer.xr.enabled=Ru,e.scissorTest=!1,hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===to||e.mapping===no?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tu=this._renderer.getRenderTarget(),Su=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:ai,format:ii,colorSpace:fo,depthBuffer:!1},s=up(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=up(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zy(r)),this._blurMaterial=Fy(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,wu)}_sceneToCubeUV(e,t,i,s){let a=new wn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,l=h.autoClear,f=h.toneMapping;h.getClearColor(cp),h.toneMapping=Ps,h.autoClear=!1;let d=new Jn({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),p=new je(new Mt,d),g=!1,x=e.background;x?x.isColor&&(d.color.copy(x),e.background=null,g=!0):(d.color.copy(cp),g=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,c[m],0),a.lookAt(u[m],0,0)):_===1?(a.up.set(0,0,c[m]),a.lookAt(0,u[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,u[m]));let y=this._cubeSize;hc(s,_*y,m>2?y:0,y,y),h.setRenderTarget(s),g&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=l,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===to||e.mapping===no;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;hc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,wu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=lp[(s-r-1)%lp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,l=new je(this._lodPlanes[s],u),f=u.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*sr-1),g=r/p,x=isFinite(r)?1+Math.floor(h*g):sr;x>sr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${sr}`);let m=[],_=0;for(let R=0;R<sr;++R){let I=R/g,w=Math.exp(-I*I/2);m.push(w),R===0?_+=w:R<x&&(_+=2*w)}for(let R=0;R<m.length;R++)m[R]=m[R]/_;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-i;let v=this._sizeLods[s],E=3*v*(s>y-$r?s-y+$r:0),M=4*(this._cubeSize-v);hc(t,E,M,3*v,2*v),c.setRenderTarget(t),c.render(l,wu)}};co=class extends Tn{constructor(e,t,i,s,r,o,a,c,u,h=jr){if(h!==jr&&h!==so)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===jr&&(i=fs),i===void 0&&h===so&&(i=io),super(null,s,r,o,a,c,h,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:si,this.minFilter=c!==void 0?c:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cm=new Tn,dp=new co(1,1),lm=new ro,um=new Eh,hm=new Uc,pp=[],mp=[],gp=new Float32Array(16),xp=new Float32Array(9),vp=new Float32Array(4);Sh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=u2(t.type)}},Ah=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P2(t.type)}},Rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Cu=/(\w+)(\])?(\[|\.)?/g;Qr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);I2(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};L2=37297,D2=0;Mp=new ht;fc=new W;V2=/^[ \t]*#include +<([\w\d./]+)>/gm;G2=new Map;q2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Q2=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ih(e),t.set(e,i)),i}},Ih=class{constructor(e){this.id=Q2++,this.code=e,this.usedTimes=0}};o_=0;ta=class extends qi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=p1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lh=class extends qi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h_=`uniform sampler2D shadow_pass;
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
}`;d_={[Fu]:Bu,[Ou]:Vu,[Hu]:Gu,[eo]:ku,[Bu]:Fu,[Vu]:Ou,[Gu]:Hu,[ku]:eo};Dh=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Pt=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},v_={type:"move"},$o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,i),m=this._getHandJoint(u,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=u.joints["index-finger-tip"],l=u.joints["thumb-tip"],f=h.position.distanceTo(l.position),d=.02,p=.005;u.inputState.pinching&&f>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Tn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pn({vertexShader:y_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new An(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends Ds{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,u=null,h=null,l=null,f=null,d=null,p=null,g=new Uh,x=t.getContextAttributes(),m=null,_=null,y=[],v=[],E=new Ae,M=null,R=new wn;R.viewport=new _t;let I=new wn;I.viewport=new _t;let w=[R,I],b=new Dh,C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let B=y[X];return B===void 0&&(B=new $o,y[X]=B),B.getTargetRaySpace()},this.getControllerGrip=function(X){let B=y[X];return B===void 0&&(B=new $o,y[X]=B),B.getGripSpace()},this.getHand=function(X){let B=y[X];return B===void 0&&(B=new $o,y[X]=B),B.getHandSpace()};function Z(X){let B=v.indexOf(X.inputSource);if(B===-1)return;let U=y[B];U!==void 0&&(U.update(X.inputSource,X.frame,u||o),U.dispatchEvent({type:X.type,data:X.inputSource}))}function J(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",N);for(let X=0;X<y.length;X++){let B=v[X];B!==null&&(v[X]=null,y[X].disconnect(B))}C=null,H=null,g.reset(),e.setRenderTarget(m),d=null,f=null,l=null,s=null,_=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return l},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",J),s.addEventListener("inputsourceschange",N),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0){let B={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Gn(d.framebufferWidth,d.framebufferHeight,{format:ii,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let B=null,U=null,z=null;x.depth&&(z=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=x.stencil?so:jr,U=x.stencil?io:fs);let j={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:r};l=new XRWebGLBinding(s,t),f=l.createProjectionLayer(j),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Gn(f.textureWidth,f.textureHeight,{format:ii,type:Ri,depthTexture:new co(f.textureWidth,f.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(X){for(let B=0;B<X.removed.length;B++){let U=X.removed[B],z=v.indexOf(U);z>=0&&(v[z]=null,y[z].disconnect(U))}for(let B=0;B<X.added.length;B++){let U=X.added[B],z=v.indexOf(U);if(z===-1){for(let Y=0;Y<y.length;Y++)if(Y>=v.length){v.push(U),z=Y;break}else if(v[Y]===null){v[Y]=U,z=Y;break}if(z===-1)break}let j=y[z];j&&j.connect(U)}}let D=new W,q=new W;function F(X,B,U){D.setFromMatrixPosition(B.matrixWorld),q.setFromMatrixPosition(U.matrixWorld);let z=D.distanceTo(q),j=B.projectionMatrix.elements,Y=U.projectionMatrix.elements,ie=j[14]/(j[10]-1),fe=j[14]/(j[10]+1),ne=(j[9]+1)/j[5],re=(j[9]-1)/j[5],L=(j[8]-1)/j[0],_e=(Y[8]+1)/Y[0],O=ie*L,ee=ie*_e,le=z/(-L+_e),ve=le*-L;if(B.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ve),X.translateZ(le),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),j[10]===-1)X.projectionMatrix.copy(B.projectionMatrix),X.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let ue=ie+le,S=fe+le,T=O-ve,Q=ee+(z-ve),se=ne*fe/S*ue,pe=re*fe/S*ue;X.projectionMatrix.makePerspective(T,Q,se,pe,ue,S),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function K(X,B){B===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(B.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let B=X.near,U=X.far;g.texture!==null&&(g.depthNear>0&&(B=g.depthNear),g.depthFar>0&&(U=g.depthFar)),b.near=I.near=R.near=B,b.far=I.far=R.far=U,(C!==b.near||H!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,H=b.far),R.layers.mask=X.layers.mask|2,I.layers.mask=X.layers.mask|4,b.layers.mask=R.layers.mask|I.layers.mask;let z=X.parent,j=b.cameras;K(b,z);for(let Y=0;Y<j.length;Y++)K(j[Y],z);j.length===2?F(b,R,I):b.projectionMatrix.copy(R.projectionMatrix),A(X,b,z)};function A(X,B,U){U===null?X.matrix.copy(B.matrixWorld):(X.matrix.copy(U.matrixWorld),X.matrix.invert(),X.matrix.multiply(B.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(B.projectionMatrix),X.projectionMatrixInverse.copy(B.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=_h*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let V=null;function G(X,B){if(h=B.getViewerPose(u||o),p=B,h!==null){let U=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let z=!1;U.length!==b.cameras.length&&(b.cameras.length=0,z=!0);for(let Y=0;Y<U.length;Y++){let ie=U[Y],fe=null;if(d!==null)fe=d.getViewport(ie);else{let re=l.getViewSubImage(f,ie);fe=re.viewport,Y===0&&(e.setRenderTargetTextures(_,re.colorTexture,f.ignoreDepthValues?void 0:re.depthStencilTexture),e.setRenderTarget(_))}let ne=w[Y];ne===void 0&&(ne=new wn,ne.layers.enable(Y),ne.viewport=new _t,w[Y]=ne),ne.matrix.fromArray(ie.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ie.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(fe.x,fe.y,fe.width,fe.height),Y===0&&(b.matrix.copy(ne.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),z===!0&&b.cameras.push(ne)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")){let Y=l.getDepthInformation(U[0]);Y&&Y.isValid&&Y.texture&&g.init(e,Y,s.renderState)}}for(let U=0;U<y.length;U++){let z=v[U],j=y[U];z!==null&&j!==void 0&&j.update(z,B,u||o)}V&&V(X,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),p=null}let ce=new am;ce.setAnimationLoop(G),this.setAnimationLoop=function(X){V=X},this.dispose=function(){}}},er=new on,M_=new tt;Nc=class{constructor(e={}){let{canvas:t=w1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this.toneMapping=Ps,this.toneMappingExposure=1;let v=this,E=!1,M=0,R=0,I=null,w=-1,b=null,C=new _t,H=new _t,Z=null,J=new Qe(0),N=0,D=t.width,q=t.height,F=1,K=null,A=null,V=new _t(0,0,D,q),G=new _t(0,0,D,q),ce=!1,X=new ea,B=!1,U=!1,z=new tt,j=new tt,Y=new W,ie=new _t,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function re(){return I===null?F:1}let L=i;function _e(P,oe){return t.getContext(P,oe)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),L===null){let oe="webgl2";if(L=_e(oe,P),L===null)throw _e(oe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let O,ee,le,ve,ue,S,T,Q,se,pe,te,me,ye,Se,Be,be,Ce,ze,We,He,ct,it,Ut,$;function we(){O=new Oy(L),O.init(),it=new x_(L,O),ee=new Dy(L,O,e,it),le=new p_(L,O),ee.reverseDepthBuffer&&f&&le.buffers.depth.setReversed(!0),ve=new Vy(L),ue=new t_,S=new g_(L,O,le,ue,ee,it,ve),T=new Ny(v),Q=new By(v),se=new Z1(L),Ut=new Iy(L,se),pe=new Hy(L,se,ve,Ut),te=new Wy(L,pe,se,ve),We=new Gy(L,ee,S),be=new Uy(ue),me=new e_(v,T,Q,O,ee,Ut,be),ye=new b_(v,ue),Se=new i_,Be=new l_(O),ze=new Py(v,T,Q,le,te,d,c),Ce=new f_(v,te,ee),$=new E_(L,ve,ee,le),He=new Ly(L,O,ve),ct=new ky(L,O,ve),ve.programs=me.programs,v.capabilities=ee,v.extensions=O,v.properties=ue,v.renderLists=Se,v.shadowMap=Ce,v.state=le,v.info=ve}we();let de=new Nh(v,L);this.xr=de,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=O.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=O.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(D,q,!1))},this.getSize=function(P){return P.set(D,q)},this.setSize=function(P,oe,ge=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=P,q=oe,t.width=Math.floor(P*F),t.height=Math.floor(oe*F),ge===!0&&(t.style.width=P+"px",t.style.height=oe+"px"),this.setViewport(0,0,P,oe)},this.getDrawingBufferSize=function(P){return P.set(D*F,q*F).floor()},this.setDrawingBufferSize=function(P,oe,ge){D=P,q=oe,F=ge,t.width=Math.floor(P*ge),t.height=Math.floor(oe*ge),this.setViewport(0,0,P,oe)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(V)},this.setViewport=function(P,oe,ge,xe){P.isVector4?V.set(P.x,P.y,P.z,P.w):V.set(P,oe,ge,xe),le.viewport(C.copy(V).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(G)},this.setScissor=function(P,oe,ge,xe){P.isVector4?G.set(P.x,P.y,P.z,P.w):G.set(P,oe,ge,xe),le.scissor(H.copy(G).multiplyScalar(F).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(P){le.setScissorTest(ce=P)},this.setOpaqueSort=function(P){K=P},this.setTransparentSort=function(P){A=P},this.getClearColor=function(P){return P.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(P=!0,oe=!0,ge=!0){let xe=0;if(P){let ae=!1;if(I!==null){let Le=I.texture.format;ae=Le===ff||Le===hf||Le===uf}if(ae){let Le=I.texture.type,ke=Le===Ri||Le===fs||Le===jo||Le===io||Le===cf||Le===lf,$e=ze.getClearColor(),Ze=ze.getClearAlpha(),ot=$e.r,ut=$e.g,Je=$e.b;ke?(p[0]=ot,p[1]=ut,p[2]=Je,p[3]=Ze,L.clearBufferuiv(L.COLOR,0,p)):(g[0]=ot,g[1]=ut,g[2]=Je,g[3]=Ze,L.clearBufferiv(L.COLOR,0,g))}else xe|=L.COLOR_BUFFER_BIT}oe&&(xe|=L.DEPTH_BUFFER_BIT),ge&&(xe|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Se.dispose(),Be.dispose(),ue.dispose(),T.dispose(),Q.dispose(),te.dispose(),Ut.dispose(),$.dispose(),me.dispose(),de.dispose(),de.removeEventListener("sessionstart",wd),de.removeEventListener("sessionend",Td),$s.stop()};function Ee(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let P=ve.autoReset,oe=Ce.enabled,ge=Ce.autoUpdate,xe=Ce.needsUpdate,ae=Ce.type;we(),ve.autoReset=P,Ce.enabled=oe,Ce.autoUpdate=ge,Ce.needsUpdate=xe,Ce.type=ae}function Ue(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function lt(P){let oe=P.target;oe.removeEventListener("dispose",lt),Kt(oe)}function Kt(P){Pn(P),ue.remove(P)}function Pn(P){let oe=ue.get(P).programs;oe!==void 0&&(oe.forEach(function(ge){me.releaseProgram(ge)}),P.isShaderMaterial&&me.releaseShaderCache(P))}this.renderBufferDirect=function(P,oe,ge,xe,ae,Le){oe===null&&(oe=fe);let ke=ae.isMesh&&ae.matrixWorld.determinant()<0,$e=Ng(P,oe,ge,xe,ae);le.setMaterial(xe,ke);let Ze=ge.index,ot=1;if(xe.wireframe===!0){if(Ze=pe.getWireframeAttribute(ge),Ze===void 0)return;ot=2}let ut=ge.drawRange,Je=ge.attributes.position,vt=ut.start*ot,Ft=(ut.start+ut.count)*ot;Le!==null&&(vt=Math.max(vt,Le.start*ot),Ft=Math.min(Ft,(Le.start+Le.count)*ot)),Ze!==null?(vt=Math.max(vt,0),Ft=Math.min(Ft,Ze.count)):Je!=null&&(vt=Math.max(vt,0),Ft=Math.min(Ft,Je.count));let Vt=Ft-vt;if(Vt<0||Vt===1/0)return;Ut.setup(ae,xe,$e,ge,Ze);let Yn,St=He;if(Ze!==null&&(Yn=se.get(Ze),St=ct,St.setIndex(Yn)),ae.isMesh)xe.wireframe===!0?(le.setLineWidth(xe.wireframeLinewidth*re()),St.setMode(L.LINES)):St.setMode(L.TRIANGLES);else if(ae.isLine){let Ke=xe.linewidth;Ke===void 0&&(Ke=1),le.setLineWidth(Ke*re()),ae.isLineSegments?St.setMode(L.LINES):ae.isLineLoop?St.setMode(L.LINE_LOOP):St.setMode(L.LINE_STRIP)}else ae.isPoints?St.setMode(L.POINTS):ae.isSprite&&St.setMode(L.TRIANGLES);if(ae.isBatchedMesh)if(ae._multiDrawInstances!==null)St.renderMultiDrawInstances(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount,ae._multiDrawInstances);else if(O.get("WEBGL_multi_draw"))St.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Ke=ae._multiDrawStarts,ts=ae._multiDrawCounts,At=ae._multiDrawCount,Ei=Ze?se.get(Ze).bytesPerElement:1,Lr=ue.get(xe).currentProgram.getUniforms();for(let ei=0;ei<At;ei++)Lr.setValue(L,"_gl_DrawID",ei),St.render(Ke[ei]/Ei,ts[ei])}else if(ae.isInstancedMesh)St.renderInstances(vt,Vt,ae.count);else if(ge.isInstancedBufferGeometry){let Ke=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,ts=Math.min(ge.instanceCount,Ke);St.renderInstances(vt,Vt,ts)}else St.render(vt,Vt)};function Ct(P,oe,ge){P.transparent===!0&&P.side===Qt&&P.forceSinglePass===!1?(P.side=Dn,P.needsUpdate=!0,qa(P,oe,ge),P.side=Is,P.needsUpdate=!0,qa(P,oe,ge),P.side=Qt):qa(P,oe,ge)}this.compile=function(P,oe,ge=null){ge===null&&(ge=P),m=Be.get(ge),m.init(oe),y.push(m),ge.traverseVisible(function(ae){ae.isLight&&ae.layers.test(oe.layers)&&(m.pushLight(ae),ae.castShadow&&m.pushShadow(ae))}),P!==ge&&P.traverseVisible(function(ae){ae.isLight&&ae.layers.test(oe.layers)&&(m.pushLight(ae),ae.castShadow&&m.pushShadow(ae))}),m.setupLights();let xe=new Set;return P.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Le=ae.material;if(Le)if(Array.isArray(Le))for(let ke=0;ke<Le.length;ke++){let $e=Le[ke];Ct($e,ge,ae),xe.add($e)}else Ct(Le,ge,ae),xe.add(Le)}),y.pop(),m=null,xe},this.compileAsync=function(P,oe,ge=null){let xe=this.compile(P,oe,ge);return new Promise(ae=>{function Le(){if(xe.forEach(function(ke){ue.get(ke).currentProgram.isReady()&&xe.delete(ke)}),xe.size===0){ae(P);return}setTimeout(Le,10)}O.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let bi=null;function es(P){bi&&bi(P)}function wd(){$s.stop()}function Td(){$s.start()}let $s=new am;$s.setAnimationLoop(es),typeof self<"u"&&$s.setContext(self),this.setAnimationLoop=function(P){bi=P,de.setAnimationLoop(P),P===null?$s.stop():$s.start()},de.addEventListener("sessionstart",wd),de.addEventListener("sessionend",Td),this.render=function(P,oe){if(oe!==void 0&&oe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(oe),oe=de.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,oe,I),m=Be.get(P,y.length),m.init(oe),y.push(m),j.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),X.setFromProjectionMatrix(j),U=this.localClippingEnabled,B=be.init(this.clippingPlanes,U),x=Se.get(P,_.length),x.init(),_.push(x),de.enabled===!0&&de.isPresenting===!0){let Le=v.xr.getDepthSensingMesh();Le!==null&&Ql(Le,oe,-1/0,v.sortObjects)}Ql(P,oe,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(K,A),ne=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,ne&&ze.addToRenderList(x,P),this.info.render.frame++,B===!0&&be.beginShadows();let ge=m.state.shadowsArray;Ce.render(ge,P,oe),B===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let xe=x.opaque,ae=x.transmissive;if(m.setupLights(),oe.isArrayCamera){let Le=oe.cameras;if(ae.length>0)for(let ke=0,$e=Le.length;ke<$e;ke++){let Ze=Le[ke];Ad(xe,ae,P,Ze)}ne&&ze.render(P);for(let ke=0,$e=Le.length;ke<$e;ke++){let Ze=Le[ke];Sd(x,P,Ze,Ze.viewport)}}else ae.length>0&&Ad(xe,ae,P,oe),ne&&ze.render(P),Sd(x,P,oe);I!==null&&(S.updateMultisampleRenderTarget(I),S.updateRenderTargetMipmap(I)),P.isScene===!0&&P.onAfterRender(v,P,oe),Ut.resetDefaultState(),w=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],B===!0&&be.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function Ql(P,oe,ge,xe){if(P.visible===!1)return;if(P.layers.test(oe.layers)){if(P.isGroup)ge=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(oe);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||X.intersectsSprite(P)){xe&&ie.setFromMatrixPosition(P.matrixWorld).applyMatrix4(j);let ke=te.update(P),$e=P.material;$e.visible&&x.push(P,ke,$e,ge,ie.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||X.intersectsObject(P))){let ke=te.update(P),$e=P.material;if(xe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ie.copy(P.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),ie.copy(ke.boundingSphere.center)),ie.applyMatrix4(P.matrixWorld).applyMatrix4(j)),Array.isArray($e)){let Ze=ke.groups;for(let ot=0,ut=Ze.length;ot<ut;ot++){let Je=Ze[ot],vt=$e[Je.materialIndex];vt&&vt.visible&&x.push(P,ke,vt,ge,ie.z,Je)}}else $e.visible&&x.push(P,ke,$e,ge,ie.z,null)}}let Le=P.children;for(let ke=0,$e=Le.length;ke<$e;ke++)Ql(Le[ke],oe,ge,xe)}function Sd(P,oe,ge,xe){let ae=P.opaque,Le=P.transmissive,ke=P.transparent;m.setupLightsView(ge),B===!0&&be.setGlobalState(v.clippingPlanes,ge),xe&&le.viewport(C.copy(xe)),ae.length>0&&Wa(ae,oe,ge),Le.length>0&&Wa(Le,oe,ge),ke.length>0&&Wa(ke,oe,ge),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Ad(P,oe,ge,xe){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[xe.id]===void 0&&(m.state.transmissionRenderTarget[xe.id]=new Gn(1,1,{generateMipmaps:!0,type:O.has("EXT_color_buffer_half_float")||O.has("EXT_color_buffer_float")?ai:Ri,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let Le=m.state.transmissionRenderTarget[xe.id],ke=xe.viewport||C;Le.setSize(ke.z,ke.w);let $e=v.getRenderTarget();v.setRenderTarget(Le),v.getClearColor(J),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear(),ne&&ze.render(ge);let Ze=v.toneMapping;v.toneMapping=Ps;let ot=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),m.setupLightsView(xe),B===!0&&be.setGlobalState(v.clippingPlanes,xe),Wa(P,ge,xe),S.updateMultisampleRenderTarget(Le),S.updateRenderTargetMipmap(Le),O.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Je=0,vt=oe.length;Je<vt;Je++){let Ft=oe[Je],Vt=Ft.object,Yn=Ft.geometry,St=Ft.material,Ke=Ft.group;if(St.side===Qt&&Vt.layers.test(xe.layers)){let ts=St.side;St.side=Dn,St.needsUpdate=!0,Rd(Vt,ge,xe,Yn,St,Ke),St.side=ts,St.needsUpdate=!0,ut=!0}}ut===!0&&(S.updateMultisampleRenderTarget(Le),S.updateRenderTargetMipmap(Le))}v.setRenderTarget($e),v.setClearColor(J,N),ot!==void 0&&(xe.viewport=ot),v.toneMapping=Ze}function Wa(P,oe,ge){let xe=oe.isScene===!0?oe.overrideMaterial:null;for(let ae=0,Le=P.length;ae<Le;ae++){let ke=P[ae],$e=ke.object,Ze=ke.geometry,ot=xe===null?ke.material:xe,ut=ke.group;$e.layers.test(ge.layers)&&Rd($e,oe,ge,Ze,ot,ut)}}function Rd(P,oe,ge,xe,ae,Le){P.onBeforeRender(v,oe,ge,xe,ae,Le),P.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ae.onBeforeRender(v,oe,ge,xe,P,Le),ae.transparent===!0&&ae.side===Qt&&ae.forceSinglePass===!1?(ae.side=Dn,ae.needsUpdate=!0,v.renderBufferDirect(ge,oe,xe,ae,P,Le),ae.side=Is,ae.needsUpdate=!0,v.renderBufferDirect(ge,oe,xe,ae,P,Le),ae.side=Qt):v.renderBufferDirect(ge,oe,xe,ae,P,Le),P.onAfterRender(v,oe,ge,xe,ae,Le)}function qa(P,oe,ge){oe.isScene!==!0&&(oe=fe);let xe=ue.get(P),ae=m.state.lights,Le=m.state.shadowsArray,ke=ae.state.version,$e=me.getParameters(P,ae.state,Le,oe,ge),Ze=me.getProgramCacheKey($e),ot=xe.programs;xe.environment=P.isMeshStandardMaterial?oe.environment:null,xe.fog=oe.fog,xe.envMap=(P.isMeshStandardMaterial?Q:T).get(P.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&P.envMap===null?oe.environmentRotation:P.envMapRotation,ot===void 0&&(P.addEventListener("dispose",lt),ot=new Map,xe.programs=ot);let ut=ot.get(Ze);if(ut!==void 0){if(xe.currentProgram===ut&&xe.lightsStateVersion===ke)return Pd(P,$e),ut}else $e.uniforms=me.getUniforms(P),P.onBeforeCompile($e,v),ut=me.acquireProgram($e,Ze),ot.set(Ze,ut),xe.uniforms=$e.uniforms;let Je=xe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Je.clippingPlanes=be.uniform),Pd(P,$e),xe.needsLights=Fg(P),xe.lightsStateVersion=ke,xe.needsLights&&(Je.ambientLightColor.value=ae.state.ambient,Je.lightProbe.value=ae.state.probe,Je.directionalLights.value=ae.state.directional,Je.directionalLightShadows.value=ae.state.directionalShadow,Je.spotLights.value=ae.state.spot,Je.spotLightShadows.value=ae.state.spotShadow,Je.rectAreaLights.value=ae.state.rectArea,Je.ltc_1.value=ae.state.rectAreaLTC1,Je.ltc_2.value=ae.state.rectAreaLTC2,Je.pointLights.value=ae.state.point,Je.pointLightShadows.value=ae.state.pointShadow,Je.hemisphereLights.value=ae.state.hemi,Je.directionalShadowMap.value=ae.state.directionalShadowMap,Je.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Je.spotShadowMap.value=ae.state.spotShadowMap,Je.spotLightMatrix.value=ae.state.spotLightMatrix,Je.spotLightMap.value=ae.state.spotLightMap,Je.pointShadowMap.value=ae.state.pointShadowMap,Je.pointShadowMatrix.value=ae.state.pointShadowMatrix),xe.currentProgram=ut,xe.uniformsList=null,ut}function Cd(P){if(P.uniformsList===null){let oe=P.currentProgram.getUniforms();P.uniformsList=Qr.seqWithValue(oe.seq,P.uniforms)}return P.uniformsList}function Pd(P,oe){let ge=ue.get(P);ge.outputColorSpace=oe.outputColorSpace,ge.batching=oe.batching,ge.batchingColor=oe.batchingColor,ge.instancing=oe.instancing,ge.instancingColor=oe.instancingColor,ge.instancingMorph=oe.instancingMorph,ge.skinning=oe.skinning,ge.morphTargets=oe.morphTargets,ge.morphNormals=oe.morphNormals,ge.morphColors=oe.morphColors,ge.morphTargetsCount=oe.morphTargetsCount,ge.numClippingPlanes=oe.numClippingPlanes,ge.numIntersection=oe.numClipIntersection,ge.vertexAlphas=oe.vertexAlphas,ge.vertexTangents=oe.vertexTangents,ge.toneMapping=oe.toneMapping}function Ng(P,oe,ge,xe,ae){oe.isScene!==!0&&(oe=fe),S.resetTextureUnits();let Le=oe.fog,ke=xe.isMeshStandardMaterial?oe.environment:null,$e=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:fo,Ze=(xe.isMeshStandardMaterial?Q:T).get(xe.envMap||ke),ot=xe.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,ut=!!ge.attributes.tangent&&(!!xe.normalMap||xe.anisotropy>0),Je=!!ge.morphAttributes.position,vt=!!ge.morphAttributes.normal,Ft=!!ge.morphAttributes.color,Vt=Ps;xe.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Vt=v.toneMapping);let Yn=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,St=Yn!==void 0?Yn.length:0,Ke=ue.get(xe),ts=m.state.lights;if(B===!0&&(U===!0||P!==b)){let pi=P===b&&xe.id===w;be.setState(xe,P,pi)}let At=!1;xe.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==ts.state.version||Ke.outputColorSpace!==$e||ae.isBatchedMesh&&Ke.batching===!1||!ae.isBatchedMesh&&Ke.batching===!0||ae.isBatchedMesh&&Ke.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&Ke.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&Ke.instancing===!1||!ae.isInstancedMesh&&Ke.instancing===!0||ae.isSkinnedMesh&&Ke.skinning===!1||!ae.isSkinnedMesh&&Ke.skinning===!0||ae.isInstancedMesh&&Ke.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ke.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ke.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ke.instancingMorph===!1&&ae.morphTexture!==null||Ke.envMap!==Ze||xe.fog===!0&&Ke.fog!==Le||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==be.numPlanes||Ke.numIntersection!==be.numIntersection)||Ke.vertexAlphas!==ot||Ke.vertexTangents!==ut||Ke.morphTargets!==Je||Ke.morphNormals!==vt||Ke.morphColors!==Ft||Ke.toneMapping!==Vt||Ke.morphTargetsCount!==St)&&(At=!0):(At=!0,Ke.__version=xe.version);let Ei=Ke.currentProgram;At===!0&&(Ei=qa(xe,oe,ae));let Lr=!1,ei=!1,zo=!1,Gt=Ei.getUniforms(),Vi=Ke.uniforms;if(le.useProgram(Ei.program)&&(Lr=!0,ei=!0,zo=!0),xe.id!==w&&(w=xe.id,ei=!0),Lr||b!==P){le.buffers.depth.getReversed()?(z.copy(P.projectionMatrix),S1(z),A1(z),Gt.setValue(L,"projectionMatrix",z)):Gt.setValue(L,"projectionMatrix",P.projectionMatrix),Gt.setValue(L,"viewMatrix",P.matrixWorldInverse);let _s=Gt.map.cameraPosition;_s!==void 0&&_s.setValue(L,Y.setFromMatrixPosition(P.matrixWorld)),ee.logarithmicDepthBuffer&&Gt.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(xe.isMeshPhongMaterial||xe.isMeshToonMaterial||xe.isMeshLambertMaterial||xe.isMeshBasicMaterial||xe.isMeshStandardMaterial||xe.isShaderMaterial)&&Gt.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,ei=!0,zo=!0)}if(ae.isSkinnedMesh){Gt.setOptional(L,ae,"bindMatrix"),Gt.setOptional(L,ae,"bindMatrixInverse");let pi=ae.skeleton;pi&&(pi.boneTexture===null&&pi.computeBoneTexture(),Gt.setValue(L,"boneTexture",pi.boneTexture,S))}ae.isBatchedMesh&&(Gt.setOptional(L,ae,"batchingTexture"),Gt.setValue(L,"batchingTexture",ae._matricesTexture,S),Gt.setOptional(L,ae,"batchingIdTexture"),Gt.setValue(L,"batchingIdTexture",ae._indirectTexture,S),Gt.setOptional(L,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Gt.setValue(L,"batchingColorTexture",ae._colorsTexture,S));let Fo=ge.morphAttributes;if((Fo.position!==void 0||Fo.normal!==void 0||Fo.color!==void 0)&&We.update(ae,ge,Ei),(ei||Ke.receiveShadow!==ae.receiveShadow)&&(Ke.receiveShadow=ae.receiveShadow,Gt.setValue(L,"receiveShadow",ae.receiveShadow)),xe.isMeshGouraudMaterial&&xe.envMap!==null&&(Vi.envMap.value=Ze,Vi.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),xe.isMeshStandardMaterial&&xe.envMap===null&&oe.environment!==null&&(Vi.envMapIntensity.value=oe.environmentIntensity),ei&&(Gt.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ke.needsLights&&zg(Vi,zo),Le&&xe.fog===!0&&ye.refreshFogUniforms(Vi,Le),ye.refreshMaterialUniforms(Vi,xe,F,q,m.state.transmissionRenderTarget[P.id]),Qr.upload(L,Cd(Ke),Vi,S)),xe.isShaderMaterial&&xe.uniformsNeedUpdate===!0&&(Qr.upload(L,Cd(Ke),Vi,S),xe.uniformsNeedUpdate=!1),xe.isSpriteMaterial&&Gt.setValue(L,"center",ae.center),Gt.setValue(L,"modelViewMatrix",ae.modelViewMatrix),Gt.setValue(L,"normalMatrix",ae.normalMatrix),Gt.setValue(L,"modelMatrix",ae.matrixWorld),xe.isShaderMaterial||xe.isRawShaderMaterial){let pi=xe.uniformsGroups;for(let _s=0,Ms=pi.length;_s<Ms;_s++){let Id=pi[_s];$.update(Id,Ei),$.bind(Id,Ei)}}return Ei}function zg(P,oe){P.ambientLightColor.needsUpdate=oe,P.lightProbe.needsUpdate=oe,P.directionalLights.needsUpdate=oe,P.directionalLightShadows.needsUpdate=oe,P.pointLights.needsUpdate=oe,P.pointLightShadows.needsUpdate=oe,P.spotLights.needsUpdate=oe,P.spotLightShadows.needsUpdate=oe,P.rectAreaLights.needsUpdate=oe,P.hemisphereLights.needsUpdate=oe}function Fg(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(P,oe,ge){ue.get(P.texture).__webglTexture=oe,ue.get(P.depthTexture).__webglTexture=ge;let xe=ue.get(P);xe.__hasExternalTextures=!0,xe.__autoAllocateDepthBuffer=ge===void 0,xe.__autoAllocateDepthBuffer||O.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),xe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,oe){let ge=ue.get(P);ge.__webglFramebuffer=oe,ge.__useDefaultFramebuffer=oe===void 0},this.setRenderTarget=function(P,oe=0,ge=0){I=P,M=oe,R=ge;let xe=!0,ae=null,Le=!1,ke=!1;if(P){let Ze=ue.get(P);if(Ze.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(L.FRAMEBUFFER,null),xe=!1;else if(Ze.__webglFramebuffer===void 0)S.setupRenderTarget(P);else if(Ze.__hasExternalTextures)S.rebindTextures(P,ue.get(P.texture).__webglTexture,ue.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Je=P.depthTexture;if(Ze.__boundDepthTexture!==Je){if(Je!==null&&ue.has(Je)&&(P.width!==Je.image.width||P.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(P)}}let ot=P.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(ke=!0);let ut=ue.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ut[oe])?ae=ut[oe][ge]:ae=ut[oe],Le=!0):P.samples>0&&S.useMultisampledRTT(P)===!1?ae=ue.get(P).__webglMultisampledFramebuffer:Array.isArray(ut)?ae=ut[ge]:ae=ut,C.copy(P.viewport),H.copy(P.scissor),Z=P.scissorTest}else C.copy(V).multiplyScalar(F).floor(),H.copy(G).multiplyScalar(F).floor(),Z=ce;if(le.bindFramebuffer(L.FRAMEBUFFER,ae)&&xe&&le.drawBuffers(P,ae),le.viewport(C),le.scissor(H),le.setScissorTest(Z),Le){let Ze=ue.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze.__webglTexture,ge)}else if(ke){let Ze=ue.get(P.texture),ot=oe||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ze.__webglTexture,ge||0,ot)}w=-1},this.readRenderTargetPixels=function(P,oe,ge,xe,ae,Le,ke){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ke!==void 0&&($e=$e[ke]),$e){le.bindFramebuffer(L.FRAMEBUFFER,$e);try{let Ze=P.texture,ot=Ze.format,ut=Ze.type;if(!ee.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}oe>=0&&oe<=P.width-xe&&ge>=0&&ge<=P.height-ae&&L.readPixels(oe,ge,xe,ae,it.convert(ot),it.convert(ut),Le)}finally{let Ze=I!==null?ue.get(I).__webglFramebuffer:null;le.bindFramebuffer(L.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(P,oe,ge,xe,ae,Le,ke){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ke!==void 0&&($e=$e[ke]),$e){let Ze=P.texture,ot=Ze.format,ut=Ze.type;if(!ee.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(oe>=0&&oe<=P.width-xe&&ge>=0&&ge<=P.height-ae){le.bindFramebuffer(L.FRAMEBUFFER,$e);let Je=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Je),L.bufferData(L.PIXEL_PACK_BUFFER,Le.byteLength,L.STREAM_READ),L.readPixels(oe,ge,xe,ae,it.convert(ot),it.convert(ut),0);let vt=I!==null?ue.get(I).__webglFramebuffer:null;le.bindFramebuffer(L.FRAMEBUFFER,vt);let Ft=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await T1(L,Ft,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Je),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Le),L.deleteBuffer(Je),L.deleteSync(Ft),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,oe=null,ge=0){P.isTexture!==!0&&(Xo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),oe=arguments[0]||null,P=arguments[1]);let xe=Math.pow(2,-ge),ae=Math.floor(P.image.width*xe),Le=Math.floor(P.image.height*xe),ke=oe!==null?oe.x:0,$e=oe!==null?oe.y:0;S.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,ge,0,0,ke,$e,ae,Le),le.unbindTexture()},this.copyTextureToTexture=function(P,oe,ge=null,xe=null,ae=0){P.isTexture!==!0&&(Xo("WebGLRenderer: copyTextureToTexture function signature has changed."),xe=arguments[0]||null,P=arguments[1],oe=arguments[2],ae=arguments[3]||0,ge=null);let Le,ke,$e,Ze,ot,ut,Je,vt,Ft,Vt=P.isCompressedTexture?P.mipmaps[ae]:P.image;ge!==null?(Le=ge.max.x-ge.min.x,ke=ge.max.y-ge.min.y,$e=ge.isBox3?ge.max.z-ge.min.z:1,Ze=ge.min.x,ot=ge.min.y,ut=ge.isBox3?ge.min.z:0):(Le=Vt.width,ke=Vt.height,$e=Vt.depth||1,Ze=0,ot=0,ut=0),xe!==null?(Je=xe.x,vt=xe.y,Ft=xe.z):(Je=0,vt=0,Ft=0);let Yn=it.convert(oe.format),St=it.convert(oe.type),Ke;oe.isData3DTexture?(S.setTexture3D(oe,0),Ke=L.TEXTURE_3D):oe.isDataArrayTexture||oe.isCompressedArrayTexture?(S.setTexture2DArray(oe,0),Ke=L.TEXTURE_2D_ARRAY):(S.setTexture2D(oe,0),Ke=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,oe.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,oe.unpackAlignment);let ts=L.getParameter(L.UNPACK_ROW_LENGTH),At=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ei=L.getParameter(L.UNPACK_SKIP_PIXELS),Lr=L.getParameter(L.UNPACK_SKIP_ROWS),ei=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Vt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Vt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,ot),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ut);let zo=P.isDataArrayTexture||P.isData3DTexture,Gt=oe.isDataArrayTexture||oe.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let Vi=ue.get(P),Fo=ue.get(oe),pi=ue.get(Vi.__renderTarget),_s=ue.get(Fo.__renderTarget);le.bindFramebuffer(L.READ_FRAMEBUFFER,pi.__webglFramebuffer),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,_s.__webglFramebuffer);for(let Ms=0;Ms<$e;Ms++)zo&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ue.get(P).__webglTexture,ae,ut+Ms),P.isDepthTexture?(Gt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ue.get(oe).__webglTexture,ae,Ft+Ms),L.blitFramebuffer(Ze,ot,Le,ke,Je,vt,Le,ke,L.DEPTH_BUFFER_BIT,L.NEAREST)):Gt?L.copyTexSubImage3D(Ke,ae,Je,vt,Ft+Ms,Ze,ot,Le,ke):L.copyTexSubImage2D(Ke,ae,Je,vt,Ft+Ms,Ze,ot,Le,ke);le.bindFramebuffer(L.READ_FRAMEBUFFER,null),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Gt?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(Ke,ae,Je,vt,Ft,Le,ke,$e,Yn,St,Vt.data):oe.isCompressedArrayTexture?L.compressedTexSubImage3D(Ke,ae,Je,vt,Ft,Le,ke,$e,Yn,Vt.data):L.texSubImage3D(Ke,ae,Je,vt,Ft,Le,ke,$e,Yn,St,Vt):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ae,Je,vt,Le,ke,Yn,St,Vt.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ae,Je,vt,Vt.width,Vt.height,Yn,Vt.data):L.texSubImage2D(L.TEXTURE_2D,ae,Je,vt,Le,ke,Yn,St,Vt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ts),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,At),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ei),L.pixelStorei(L.UNPACK_SKIP_ROWS,Lr),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ei),ae===0&&oe.generateMipmaps&&L.generateMipmap(Ke),le.unbindTexture()},this.copyTextureToTexture3D=function(P,oe,ge=null,xe=null,ae=0){return P.isTexture!==!0&&(Xo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ge=arguments[0]||null,xe=arguments[1]||null,P=arguments[2],oe=arguments[3],ae=arguments[4]||0),Xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,oe,ge,xe,ae)},this.initRenderTarget=function(P){ue.get(P).__webglFramebuffer===void 0&&S.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?S.setTextureCube(P,0):P.isData3DTexture?S.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?S.setTexture2DArray(P,0):S.setTexture2D(P,0),le.unbindTexture()},this.resetState=function(){M=0,R=0,I=null,le.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}},zc=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ns=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=class extends Tn{constructor(e=null,t=1,i=1,s,r,o,a,c,u=si,h=si,l,f){super(null,o,a,c,u,h,s,r,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ii=class extends It{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yr=new tt,Ip=new tt,dc=[],Lp=new Ci,w_=new tt,Go=new je,Wo=new Pi,Un=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,w_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Yr),Lp.copy(e.boundingBox).applyMatrix4(Yr),this.boundingBox.union(Lp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Yr),Wo.copy(e.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(Wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(i),e.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yr),Ip.multiplyMatrices(i,Yr),Go.matrixWorld=Ip,Go.raycast(e,dc);for(let o=0,a=dc.length;o<a;o++){let c=dc[o];c.instanceId=r,c.object=this,t.push(c)}dc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ri(new Float32Array(s*this.count),s,this.count,fr,Wi));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<i.length;u++)o+=i[u];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},na=class extends qi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fc=new W,Bc=new W,Dp=new tt,qo=new Qo,pc=new Pi,Pu=new W,Up=new W,zh=class extends Sn{constructor(e=new st,t=new na){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Fc.fromBufferAttribute(t,s-1),Bc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Fc.distanceTo(Bc);e.setAttribute("lineDistance",new Oe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(s),pc.radius+=r,e.ray.intersectsSphere(pc)===!1)return;Dp.copy(s).invert(),qo.copy(e.ray).applyMatrix4(Dp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,x=p-1;g<x;g+=u){let m=h.getX(g),_=h.getX(g+1),y=mc(this,e,qo,c,m,_);y&&t.push(y)}if(this.isLineLoop){let g=h.getX(p-1),x=h.getX(d),m=mc(this,e,qo,c,g,x);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,x=p-1;g<x;g+=u){let m=mc(this,e,qo,c,g,g+1);m&&t.push(m)}if(this.isLineLoop){let g=mc(this,e,qo,c,p-1,d);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Np=new W,zp=new W,lo=class extends zh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Np.fromBufferAttribute(t,s),zp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Np.distanceTo(zp);e.setAttribute("lineDistance",new Oe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fh=class extends qi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fp=new tt,Bh=new Qo,gc=new Pi,xc=new W,ia=class extends Sn{constructor(e=new st,t=new Fh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gc.copy(i.boundingSphere),gc.applyMatrix4(s),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;Fp.copy(s).invert(),Bh.copy(e.ray).applyMatrix4(Fp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=i.index,l=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,g=d;p<g;p++){let x=u.getX(p);xc.fromBufferAttribute(l,x),Bp(xc,x,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,g=d;p<g;p++)xc.fromBufferAttribute(l,p),Bp(xc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};oi=class extends Tn{constructor(e,t,i,s,r,o,a,c,u){super(e,t,i,s,r,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,u;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),u=i[s]-o,u<0)a=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ae:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new W,s=[],r=[],o=[],a=new W,c=new tt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new W)}r[0]=new W,o[0]=new W;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),l=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=u&&(u=h,i.set(1,0,0)),l<=u&&(u=l,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(bn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(bn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sa=class extends xi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ae){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=c-this.aX,d=u-this.aY;c=f*h-d*l+this.aX,u=f*l+d*h+this.aY}return i.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oh=class extends sa{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};vc=new W,Iu=new gf,Lu=new gf,Du=new gf,ra=class extends xi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new W){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let u,h;this.closed||a>0?u=s[(a-1)%r]:(vc.subVectors(s[0],s[1]).add(s[0]),u=vc);let l=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(l),d),g=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),x<1e-4&&(x=g),Iu.initNonuniformCatmullRom(u.x,l.x,f.x,h.x,p,g,x),Lu.initNonuniformCatmullRom(u.y,l.y,f.y,h.y,p,g,x),Du.initNonuniformCatmullRom(u.z,l.z,f.z,h.z,p,g,x)}else this.curveType==="catmullrom"&&(Iu.initCatmullRom(u.x,l.x,f.x,h.x,this.tension),Lu.initCatmullRom(u.y,l.y,f.y,h.y,this.tension),Du.initCatmullRom(u.z,l.z,f.z,h.z,this.tension));return i.set(Iu.calc(c),Lu.calc(c),Du.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Oc=class extends xi{constructor(e=new Ae,t=new Ae,i=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ae){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jo(e,s.x,r.x,o.x,a.x),Jo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hh=class extends xi{constructor(e=new W,t=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jo(e,s.x,r.x,o.x,a.x),Jo(e,s.y,r.y,o.y,a.y),Jo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hc=class extends xi{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kh=class extends xi{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends xi{constructor(e=new Ae,t=new Ae,i=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ae){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Zo(e,s.x,r.x,o.x),Zo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vc=class extends xi{constructor(e=new W,t=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Zo(e,s.x,r.x,o.x),Zo(e,s.y,r.y,o.y),Zo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],u=s[o],h=s[o>s.length-2?s.length-1:o+1],l=s[o>s.length-3?s.length-1:o+2];return i.set(Op(a,c.x,u.x,h.x,l.x),Op(a,c.y,u.y,h.y,l.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Wc=Object.freeze({__proto__:null,ArcCurve:Oh,CatmullRomCurve3:ra,CubicBezierCurve:Oc,CubicBezierCurve3:Hh,EllipseCurve:sa,LineCurve:Hc,LineCurve3:kh,QuadraticBezierCurve:kc,QuadraticBezierCurve3:Vc,SplineCurve:Gc}),Vh=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),u=c===0?0:1-o/c;return a.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let u=0;u<c.length;u++){let h=c[u];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Wc[s.type]().fromJSON(s))}return this}},or=class extends Vh{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Hc(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new kc(this.currentPoint.clone(),new Ae(e,t),new Ae(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Oc(this.currentPoint.clone(),new Ae(e,t),new Ae(i,s),new Ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Gc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let u=new sa(e,t,i,s,r,o,a,c);if(this.curves.length>0){let l=u.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ar=class n extends st{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=bn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],u=[],h=1/t,l=new W,f=new Ae,d=new W,p=new W,g=new W,x=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:x=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-x,d.z=m*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:x=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-x,d.z=m*0,p.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(p)}for(let _=0;_<=t;_++){let y=i+_*h*s,v=Math.sin(y),E=Math.cos(y);for(let M=0;M<=e.length-1;M++){l.x=e[M].x*v,l.y=e[M].y,l.z=e[M].x*E,o.push(l.x,l.y,l.z),f.x=_/t,f.y=M/(e.length-1),a.push(f.x,f.y);let R=c[3*M+0]*v,I=c[3*M+1],w=c[3*M+0]*E;u.push(R,I,w)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,E=v,M=v+e.length,R=v+e.length+1,I=v+1;r.push(E,M,I),r.push(R,I,M)}this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("uv",new Oe(a,2)),this.setAttribute("normal",new Oe(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Bt=class n extends ar{constructor(e=1,t=1,i=4,s=8){let r=new or;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Yt=class n extends st{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],l=[],f=[],d=[],p=0,g=[],x=i/2,m=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(d,2));function _(){let v=new W,E=new W,M=0,R=(t-e)/i;for(let I=0;I<=r;I++){let w=[],b=I/r,C=b*(t-e)+e;for(let H=0;H<=s;H++){let Z=H/s,J=Z*c+a,N=Math.sin(J),D=Math.cos(J);E.x=C*N,E.y=-b*i+x,E.z=C*D,l.push(E.x,E.y,E.z),v.set(N,R,D).normalize(),f.push(v.x,v.y,v.z),d.push(Z,1-b),w.push(p++)}g.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let b=g[w][I],C=g[w+1][I],H=g[w+1][I+1],Z=g[w][I+1];(e>0||w!==0)&&(h.push(b,C,Z),M+=3),(t>0||w!==r-1)&&(h.push(C,H,Z),M+=3)}u.addGroup(m,M,0),m+=M}function y(v){let E=p,M=new Ae,R=new W,I=0,w=v===!0?e:t,b=v===!0?1:-1;for(let H=1;H<=s;H++)l.push(0,x*b,0),f.push(0,b,0),d.push(.5,.5),p++;let C=p;for(let H=0;H<=s;H++){let J=H/s*c+a,N=Math.cos(J),D=Math.sin(J);R.x=w*D,R.y=x*b,R.z=w*N,l.push(R.x,R.y,R.z),f.push(0,b,0),M.x=N*.5+.5,M.y=D*.5*b+.5,d.push(M.x,M.y),p++}for(let H=0;H<s;H++){let Z=E+H,J=C+H;v===!0?h.push(J,J+1,Z):h.push(J+1,J,Z),I+=3}u.addGroup(m,I,v===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cr=class n extends Yt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qc=class n extends st{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),u(i),h(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new W,v=new W,E=new W;for(let M=0;M<t.length;M+=3)d(t[M+0],y),d(t[M+1],v),d(t[M+2],E),c(y,v,E,_)}function c(_,y,v,E){let M=E+1,R=[];for(let I=0;I<=M;I++){R[I]=[];let w=_.clone().lerp(v,I/M),b=y.clone().lerp(v,I/M),C=M-I;for(let H=0;H<=C;H++)H===0&&I===M?R[I][H]=w:R[I][H]=w.clone().lerp(b,H/C)}for(let I=0;I<M;I++)for(let w=0;w<2*(M-I)-1;w++){let b=Math.floor(w/2);w%2===0?(f(R[I][b+1]),f(R[I+1][b]),f(R[I][b])):(f(R[I][b+1]),f(R[I+1][b+1]),f(R[I+1][b]))}}function u(_){let y=new W;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new W;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=x(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;o.push(v,1-E)}p(),l()}function l(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],E=o[_+4],M=Math.max(y,v,E),R=Math.min(y,v,E);M>.9&&R<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function p(){let _=new W,y=new W,v=new W,E=new W,M=new Ae,R=new Ae,I=new Ae;for(let w=0,b=0;w<r.length;w+=9,b+=6){_.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),M.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),E.copy(_).add(y).add(v).divideScalar(3);let C=x(E);g(M,b+0,_,C),g(R,b+2,y,C),g(I,b+4,v,C)}}function g(_,y,v,E){E<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=E/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},vi=class extends or{constructor(e){super(e),this.uuid=po(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new or().fromJSON(s))}return this}},L_={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=fm(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,u,h,l,f,d;if(i&&(r=F_(n,e,r,t)),n.length>80*t){a=u=n[0],c=h=n[1];for(let p=t;p<s;p+=t)l=n[p],f=n[p+1],l<a&&(a=l),f<c&&(c=f),l>u&&(u=l),f>h&&(h=f);d=Math.max(u-a,h-c),d=d!==0?32767/d:0}return oa(r,o,t,a,c,d,0),o}};gi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];kp(e),Vp(i,e);let o=e.length;t.forEach(kp);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Vp(i,t[c]);let a=L_.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};Li=class n extends st{constructor(e=new vi([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let u=e[a];o(u)}this.setAttribute("position",new Oe(s,3)),this.setAttribute("uv",new Oe(r,2)),this.computeVertexNormals();function o(a){let c=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,l=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Z_,y,v=!1,E,M,R,I;m&&(y=m.getSpacedPoints(h),v=!0,f=!1,E=m.computeFrenetFrames(h,!1),M=new W,R=new W,I=new W),f||(x=0,d=0,p=0,g=0);let w=a.extractPoints(u),b=w.shape,C=w.holes;if(!gi.isClockWise(b)){b=b.reverse();for(let ne=0,re=C.length;ne<re;ne++){let L=C[ne];gi.isClockWise(L)&&(C[ne]=L.reverse())}}let Z=gi.triangulateShape(b,C),J=b;for(let ne=0,re=C.length;ne<re;ne++){let L=C[ne];b=b.concat(L)}function N(ne,re,L){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(re,L)}let D=b.length,q=Z.length;function F(ne,re,L){let _e,O,ee,le=ne.x-re.x,ve=ne.y-re.y,ue=L.x-ne.x,S=L.y-ne.y,T=le*le+ve*ve,Q=le*S-ve*ue;if(Math.abs(Q)>Number.EPSILON){let se=Math.sqrt(T),pe=Math.sqrt(ue*ue+S*S),te=re.x-ve/se,me=re.y+le/se,ye=L.x-S/pe,Se=L.y+ue/pe,Be=((ye-te)*S-(Se-me)*ue)/(le*S-ve*ue);_e=te+le*Be-ne.x,O=me+ve*Be-ne.y;let be=_e*_e+O*O;if(be<=2)return new Ae(_e,O);ee=Math.sqrt(be/2)}else{let se=!1;le>Number.EPSILON?ue>Number.EPSILON&&(se=!0):le<-Number.EPSILON?ue<-Number.EPSILON&&(se=!0):Math.sign(ve)===Math.sign(S)&&(se=!0),se?(_e=-ve,O=le,ee=Math.sqrt(T)):(_e=le,O=ve,ee=Math.sqrt(T/2))}return new Ae(_e/ee,O/ee)}let K=[];for(let ne=0,re=J.length,L=re-1,_e=ne+1;ne<re;ne++,L++,_e++)L===re&&(L=0),_e===re&&(_e=0),K[ne]=F(J[ne],J[L],J[_e]);let A=[],V,G=K.concat();for(let ne=0,re=C.length;ne<re;ne++){let L=C[ne];V=[];for(let _e=0,O=L.length,ee=O-1,le=_e+1;_e<O;_e++,ee++,le++)ee===O&&(ee=0),le===O&&(le=0),V[_e]=F(L[_e],L[ee],L[le]);A.push(V),G=G.concat(V)}for(let ne=0;ne<x;ne++){let re=ne/x,L=d*Math.cos(re*Math.PI/2),_e=p*Math.sin(re*Math.PI/2)+g;for(let O=0,ee=J.length;O<ee;O++){let le=N(J[O],K[O],_e);z(le.x,le.y,-L)}for(let O=0,ee=C.length;O<ee;O++){let le=C[O];V=A[O];for(let ve=0,ue=le.length;ve<ue;ve++){let S=N(le[ve],V[ve],_e);z(S.x,S.y,-L)}}}let ce=p+g;for(let ne=0;ne<D;ne++){let re=f?N(b[ne],G[ne],ce):b[ne];v?(R.copy(E.normals[0]).multiplyScalar(re.x),M.copy(E.binormals[0]).multiplyScalar(re.y),I.copy(y[0]).add(R).add(M),z(I.x,I.y,I.z)):z(re.x,re.y,0)}for(let ne=1;ne<=h;ne++)for(let re=0;re<D;re++){let L=f?N(b[re],G[re],ce):b[re];v?(R.copy(E.normals[ne]).multiplyScalar(L.x),M.copy(E.binormals[ne]).multiplyScalar(L.y),I.copy(y[ne]).add(R).add(M),z(I.x,I.y,I.z)):z(L.x,L.y,l/h*ne)}for(let ne=x-1;ne>=0;ne--){let re=ne/x,L=d*Math.cos(re*Math.PI/2),_e=p*Math.sin(re*Math.PI/2)+g;for(let O=0,ee=J.length;O<ee;O++){let le=N(J[O],K[O],_e);z(le.x,le.y,l+L)}for(let O=0,ee=C.length;O<ee;O++){let le=C[O];V=A[O];for(let ve=0,ue=le.length;ve<ue;ve++){let S=N(le[ve],V[ve],_e);v?z(S.x,S.y+y[h-1].y,y[h-1].x+L):z(S.x,S.y,l+L)}}}X(),B();function X(){let ne=s.length/3;if(f){let re=0,L=D*re;for(let _e=0;_e<q;_e++){let O=Z[_e];j(O[2]+L,O[1]+L,O[0]+L)}re=h+x*2,L=D*re;for(let _e=0;_e<q;_e++){let O=Z[_e];j(O[0]+L,O[1]+L,O[2]+L)}}else{for(let re=0;re<q;re++){let L=Z[re];j(L[2],L[1],L[0])}for(let re=0;re<q;re++){let L=Z[re];j(L[0]+D*h,L[1]+D*h,L[2]+D*h)}}i.addGroup(ne,s.length/3-ne,0)}function B(){let ne=s.length/3,re=0;U(J,re),re+=J.length;for(let L=0,_e=C.length;L<_e;L++){let O=C[L];U(O,re),re+=O.length}i.addGroup(ne,s.length/3-ne,1)}function U(ne,re){let L=ne.length;for(;--L>=0;){let _e=L,O=L-1;O<0&&(O=ne.length-1);for(let ee=0,le=h+x*2;ee<le;ee++){let ve=D*ee,ue=D*(ee+1),S=re+_e+ve,T=re+O+ve,Q=re+O+ue,se=re+_e+ue;Y(S,T,Q,se)}}}function z(ne,re,L){c.push(ne),c.push(re),c.push(L)}function j(ne,re,L){ie(ne),ie(re),ie(L);let _e=s.length/3,O=_.generateTopUV(i,s,_e-3,_e-2,_e-1);fe(O[0]),fe(O[1]),fe(O[2])}function Y(ne,re,L,_e){ie(ne),ie(re),ie(_e),ie(re),ie(L),ie(_e);let O=s.length/3,ee=_.generateSideWallUV(i,s,O-6,O-3,O-2,O-1);fe(ee[0]),fe(ee[1]),fe(ee[3]),fe(ee[1]),fe(ee[2]),fe(ee[3])}function ie(ne){s.push(c[ne*3+0]),s.push(c[ne*3+1]),s.push(c[ne*3+2])}function fe(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return J_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wc[s.type]().fromJSON(s)),new n(i,e.options)}},Z_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],u=e[s*3],h=e[s*3+1];return[new Ae(r,o),new Ae(a,c),new Ae(u,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],u=e[i*3],h=e[i*3+1],l=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],g=e[r*3],x=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-u)?[new Ae(o,1-c),new Ae(u,1-l),new Ae(f,1-p),new Ae(g,1-m)]:[new Ae(a,1-c),new Ae(h,1-l),new Ae(d,1-p),new Ae(x,1-m)]}};an=class n extends qc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Xc=class n extends qc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Yc=class n extends st{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],u=[],h=[],l=e,f=(t-e)/s,d=new W,p=new Ae;for(let g=0;g<=s;g++){for(let x=0;x<=i;x++){let m=r+x/i*o;d.x=l*Math.cos(m),d.y=l*Math.sin(m),c.push(d.x,d.y,d.z),u.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}l+=f}for(let g=0;g<s;g++){let x=g*(i+1);for(let m=0;m<i;m++){let _=m+x,y=_,v=_+i+1,E=_+i+2,M=_+1;a.push(y,v,M),a.push(v,E,M)}}this.setIndex(a),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Nn=class n extends st{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),u=0,h=[],l=new W,f=new W,d=[],p=[],g=[],x=[];for(let m=0;m<=i;m++){let _=[],y=m/i,v=0;m===0&&o===0?v=.5/t:m===i&&c===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let M=E/t;l.x=-e*Math.cos(s+M*r)*Math.sin(o+y*a),l.y=e*Math.cos(o+y*a),l.z=e*Math.sin(s+M*r)*Math.sin(o+y*a),p.push(l.x,l.y,l.z),f.copy(l).normalize(),g.push(f.x,f.y,f.z),x.push(M+v,1-y),_.push(u++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let y=h[m][_+1],v=h[m][_],E=h[m+1][_],M=h[m+1][_+1];(m!==0||o>0)&&d.push(y,v,M),(m!==i-1||c<Math.PI)&&d.push(v,E,M)}this.setIndex(d),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},nn=class n extends st{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],u=[],h=new W,l=new W,f=new W;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let g=p/s*r,x=d/i*Math.PI*2;l.x=(e+t*Math.cos(x))*Math.cos(g),l.y=(e+t*Math.cos(x))*Math.sin(g),l.z=t*Math.sin(x),a.push(l.x,l.y,l.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),f.subVectors(l,h).normalize(),c.push(f.x,f.y,f.z),u.push(p/s),u.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let g=(s+1)*d+p-1,x=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,_=(s+1)*d+p;o.push(g,x,_),o.push(x,m,_)}this.setIndex(o),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},$c=class n extends st{constructor(e=new Vc(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,c=new W,u=new Ae,h=new W,l=[],f=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(d,2));function g(){for(let y=0;y<t;y++)x(y);x(r===!1?t:0),_(),m()}function x(y){h=e.getPointAt(y/t,h);let v=o.normals[y],E=o.binormals[y];for(let M=0;M<=s;M++){let R=M/s*Math.PI*2,I=Math.sin(R),w=-Math.cos(R);c.x=w*v.x+I*E.x,c.y=w*v.y+I*E.y,c.z=w*v.z+I*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,l.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let E=(s+1)*(y-1)+(v-1),M=(s+1)*y+(v-1),R=(s+1)*y+v,I=(s+1)*(y-1)+v;p.push(E,M,I),p.push(M,R,I)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)u.x=y/t,u.y=v/s,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Wc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},la=class extends qi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pf,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yi=class extends qi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pf,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};uo=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qh=class extends uo{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nd,endingEnd:Nd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zd:r=e,a=2*t-i;break;case Fd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case zd:o=e,c=2*i-t;break;case Fd:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let u=(i-t)*.5,h=this.valueSize;this._weightPrev=u/(t-a),this._weightNext=u/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,h=this._offsetPrev,l=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),g=p*p,x=g*p,m=-f*x+2*f*g-f*p,_=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*p+1,y=(-1-d)*x+(1.5+d)*g+.5*p,v=d*x-d*g;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+_*o[u+E]+y*o[c+E]+v*o[l+E];return r}},Xh=class extends uo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,h=(i-t)/(s-t),l=1-h;for(let f=0;f!==a;++f)r[f]=o[u+f]*l+o[c+f]*h;return r}},Yh=class extends uo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Di=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mc(t,this.TimeBufferType),this.values=Mc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Mc(e.times,Array),values:Mc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ac:t=this.InterpolantFactoryMethodDiscrete;break;case yh:t=this.InterpolantFactoryMethodLinear;break;case tu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ac;case this.InterpolantFactoryMethodLinear:return yh;case this.InterpolantFactoryMethodSmooth:return tu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&j_(s))for(let a=0,c=s.length;a!==c;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tu,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,u=e[a],h=e[a+1];if(u!==h&&(a!==1||u!==e[0]))if(s)c=!0;else{let l=a*i,f=l-i,d=l+i;for(let p=0;p!==i;++p){let g=t[l+p];if(g!==t[f+p]||g!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let l=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[l+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,u=0;u!==i;++u)t[c+u]=t[a+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=yh;ur=class extends Di{constructor(e,t,i){super(e,t,i)}};ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Ac;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;$h=class extends Di{};$h.prototype.ValueTypeName="color";Zh=class extends Di{};Zh.prototype.ValueTypeName="number";Jh=class extends uo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),u=e*a;for(let h=u+a;u!==h;u+=4)tn.slerpFlat(r,0,o,u-a,o,u,c);return r}},Zc=class extends Di{InterpolantFactoryMethodLinear(e){return new Jh(this.times,this.values,this.getValueSize(),e)}};Zc.prototype.ValueTypeName="quaternion";Zc.prototype.InterpolantFactoryMethodSmooth=void 0;hr=class extends Di{constructor(e,t,i){super(e,t,i)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Ac;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;jh=class extends Di{};jh.prototype.ValueTypeName="vector";Gp={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Kh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,l){return u.push(h,l),this},this.removeHandler=function(h){let l=u.indexOf(h);return l!==-1&&u.splice(l,2),this},this.getHandler=function(h){for(let l=0,f=u.length;l<f;l+=2){let d=u[l],p=u[l+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},K_=new Kh,ua=class{constructor(e){this.manager=e!==void 0?e:K_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ua.DEFAULT_MATERIAL_NAME="__DEFAULT";Qh=class extends ua{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Gp.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Ko("img");function c(){h(),Gp.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(l){h(),s&&s(l),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},Jc=class extends ua{constructor(e){super(e)}load(e,t,i,s){let r=new Tn,o=new Qh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},jc=class extends Sn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Kc=class extends jc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Uu=new tt,Wp=new W,qp=new W,ef=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Wp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wp),qp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qp),t.updateMatrixWorld(),Uu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tf=class extends ef{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qc=class extends jc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new tf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ho=class extends st{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},xf="\\[\\]\\.:\\/",Q_=new RegExp("["+xf+"]","g"),vf="[^"+xf+"]",eM="[^"+xf.replace("\\.","")+"]",tM=/((?:WC+[\/:])*)/.source.replace("WC",vf),nM=/(WCOD+)?/.source.replace("WCOD",eM),iM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vf),sM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vf),rM=new RegExp("^"+tM+nM+iM+sM+"$"),oM=["material","materials","bones","map"],nf=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q_,"")}static parseTrackName(e){let t=rM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);oM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=nf;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Hb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});async function mm(n){let e=async(l,f)=>{let d=await fetch(l);if(!d.ok)throw Error(l+" "+d.status);return f?d.json():d.arrayBuffer()},t=0,i=l=>l.then(f=>(n(++t/3),f)),[s,r,o]=await Promise.all([i(e("./moroni.json",1)),i(e("./relief.bin")),i(e("./ile.json",1))]);Object.assign(he,s),he.x1=he.x0+(he.nx-1)*he.cell,he.z1=he.z0+(he.nz-1)*he.cell;let a=he.nx*he.nz,c=new Uint16Array(r,0,a);he.H=new Float32Array(a);for(let l=0;l<a;l++)he.H[l]=c[l]/40-60;he.G=new Uint8Array(r,a*2,a);let u=a*2+a+(a&1),h=new Uint16Array(r,u,o.nx*o.nz);he.ile=o,o.H=Float32Array.from(h,l=>l/20-100)}function De(n,e){let t=(n-he.x0)/he.cell,i=(e-he.z0)/he.cell;t=Re(t,0,he.nx-1.001),i=Re(i,0,he.nz-1.001);let s=t|0,r=i|0;t-=s,i-=r;let o=r*he.nx+s,a=he.H,c=a[o],u=a[o+1],h=a[o+he.nx],l=a[o+he.nx+1];return t+i<1?c+t*(u-c)+i*(h-c):l+(1-t)*(h-l)+(1-i)*(u-l)}function gm(){ds=Math.ceil((he.x1-he.x0)/li),go=Math.ceil((he.z1-he.z0)/li),fa=new Uint8Array(ds*go)}function Ot(n,e){let t=(n-he.x0)/li|0,i=(e-he.z0)/li|0;return t<0||i<0||t>=ds||i>=go?9:fa[i*ds+t]}function sl(n,e,t,i){for(let s=(e-t-he.z0)/li|0;s<=(e+t-he.z0)/li;s++)for(let r=(n-t-he.x0)/li|0;r<=(n+t-he.x0)/li;r++)r>=0&&s>=0&&r<ds&&s<go&&(fa[s*ds+r]|=i)}function rl(n){let e=1e9,t=-1e9,i=1e9,s=-1e9;for(let r=0;r<n.length;r+=2)e=Math.min(e,n[r]),t=Math.max(t,n[r]),i=Math.min(i,n[r+1]),s=Math.max(s,n[r+1]);for(let r=(i-he.z0)/li|0;r<=(s-he.z0)/li;r++)for(let o=(e-he.x0)/li|0;o<=(t-he.x0)/li;o++)o>=0&&r>=0&&o<ds&&r<go&&(fa[r*ds+o]|=1)}function Xi(n,e,t){let i=!1;for(let s=0,r=n.length-2;s<n.length;r=s,s+=2)n[s+1]>t!=n[r+1]>t&&e<(n[r]-n[s])*(t-n[s+1])/(n[r+1]-n[s+1])+n[s]&&(i=!i);return i}var Zt,Re,Ge,zs,Wt,he,yf,li,fa,ds,go,xm,Kn,ui=_n(()=>{Zt=n=>()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Re=(n,e,t)=>n<e?e:n>t?t:n,Ge=(n,e,t)=>n+(e-n)*t,zs=(n,e,t)=>(t=Re((t-n)/(e-n),0,1),t*t*(3-2*t)),Wt=(n,e)=>e[n()*e.length|0],he={};yf=(n,e)=>he.G[Re(Math.round((e-he.z0)/he.cell),0,he.nz-1)*he.nx+Re(Math.round((n-he.x0)/he.cell),0,he.nx-1)],li=4;xm=()=>({occ:fa,ow:ds,oh:go,OC:li});Kn=class{constructor(e){this.s=e,this.m=new Map}add(e,t,i,s,r){let o=this.s;for(let a=Math.floor(t/o);a<=Math.floor(s/o);a++)for(let c=Math.floor(i/o);c<=Math.floor(r/o);c++){let u=a*10007+c,h=this.m.get(u);h?h.push(e):this.m.set(u,[e])}}near(e,t,i,s=new Set){let r=this.s;for(let o=Math.floor((e-i)/r);o<=Math.floor((e+i)/r);o++)for(let a=Math.floor((t-i)/r);a<=Math.floor((t+i)/r);a++){let c=this.m.get(o*10007+a);if(c)for(let u of c)s.add(u)}return s}}});function fl(n){let e={};for(let[t]of ma)e[t]=!0;return n>=1&&(e.flou=!1),n>=3&&(e.rayons=!1,e.reflets=!1),n>=4&&(e.bloom=!1,e.etalonnage=!1,e.relief=!1),n>=5&&(e.matiere=!1,e.ombres=!1),e}function Tm(n){let e=null;try{e=JSON.parse(localStorage.getItem(wm))}catch{}let t=e&&e.v===2;return Object.assign(rt,fl(n),t&&e.fx?e.fx:{}),rt.perso=!!(t&&e.fx),t&&Em.some(i=>i[0]===e.moment)&&(rt.moment=e.moment),rt}function vo(){for(let n of["bruit","relief","matiere","ao","sss"])Ve[n].value=+!!rt[n]}function aM(n){let e=n.uniforms;e.uFxBruit=Ve.bruit,e.uFxRelief=Ve.relief,e.uFxMat=Ve.matiere,e.uFxAO=Ve.ao,e.uFxSss=Ve.sss,e.uAOt=Ve.aoTex,e.uAOB=Ve.aoB,e.uMouille=Ve.mouille,e.uPluie=Ve.pluie,e.uNuit=Ve.nuit,e.uTps=Ve.temps,e.uSunV=Ve.sunV,e.uSunC=Ve.sunC,e.uAir=Ve.air,e.uLp=Ve.lampes,e.uHl=Ve.phare,e.uHd=Ve.phareD,e.uRef=Ve.ref,e.uRefM=Ve.refM,e.uRefY=Ve.refY,e.uRefOn=Ve.refOn}function Ui(n,e,t={}){aM(n);let i=n.fragmentShader;e||(e="vMonde",n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMonde;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 mP=vec4(transformed,1.);
#ifdef USE_INSTANCING
mP=instanceMatrix*mP;
#endif
vMonde=(modelMatrix*mP).xyz;`),i=i.replace("#include <common>",`#include <common>
varying vec3 vMonde;`+yo)),n.fragmentShader=i.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*nuitL(${e},inverseTransformDirection(normal,viewMatrix));${t.emis||""}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
#if defined(USE_ENVMAP)&&defined(STANDARD)
iblIrradiance=vec3(0.);
#endif`).replace("#include <opaque_fragment>",`${t.fin||""}{float fD=length(vViewPosition);float fS=max(dot(-vViewPosition/fD,uSunV),0.);outgoingLight=mix(outgoingLight,fogColor+uSunC*(pow(fS,5.)*.16+pow(fS,40.)*.2),1.-exp(-fD*uAir));}
#include <opaque_fragment>`).replace("#include <fog_fragment>","")}function Sm(n,e,t){let{occ:i,ow:s,oh:r,OC:o}=n,a=new Float32Array(s*r),c=new Float32Array(s*r);for(let f=0;f<a.length;f++)a[f]=i[f]&1;let u=(f,d,p,g,x)=>{let m=1/(2*f+1);for(let y=0;y<p;y++){let v=0,E=y*x;for(let M=0;M<=f;M++)v+=a[E+M*g];for(let M=0;M<d;M++)c[E+M*g]=v*m,M+f+1<d&&(v+=a[E+(M+f+1)*g]),M-f>=0&&(v-=a[E+(M-f)*g])}let _=a;a=c,c=_};u(3,s,r,1,s),u(3,r,s,s,1),u(2,s,r,1,s),u(2,r,s,s,1);let h=new Uint8Array(s*r);for(let f=0;f<h.length;f++)h[f]=Math.min(255,a[f]*1.9*255);let l=new ri(h,s,r,fr,Ri);l.unpackAlignment=1,l.minFilter=l.magFilter=en,l.flipY=!1,l.needsUpdate=!0,Ve.aoTex.value=l,Ve.aoB.value.set(e,t,s*o,r*o)}function Am(n,e,t,i,s,r=.4,o=420){n.getDrawingBufferSize(Mf);let a=Math.max(64,Mf.x*r|0),c=Math.max(64,Mf.y*r|0);dr||(dr=new Gn(a,c,{type:ai})),(dr.width!==a||dr.height!==c)&&dr.setSize(a,c),t.updateMatrixWorld(),En.position.set(t.position.x,2*i-t.position.y,t.position.z),ol.set(0,0,-1).applyQuaternion(t.quaternion),ol.y*=-1,ol.add(En.position),En.up.set(0,1,0).applyQuaternion(t.quaternion),En.up.y*=-1,En.lookAt(ol),En.near=t.near,En.far=o,En.fov=t.fov,En.aspect=t.aspect,En.updateProjectionMatrix(),En.updateMatrixWorld(),En.matrixWorldInverse.copy(En.matrixWorld).invert(),Ve.refM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(En.projectionMatrix).multiply(En.matrixWorldInverse),da.set(cM.set(0,1,0),-(i-.03)).applyMatrix4(En.matrixWorldInverse),ps.set(da.normal.x,da.normal.y,da.normal.z,da.constant);let u=En.projectionMatrix.elements;vm.set((Math.sign(ps.x)+u[8])/u[0],(Math.sign(ps.y)+u[9])/u[5],-1,(1+u[10])/u[14]),ps.multiplyScalar(2/ps.dot(vm)),u[2]=ps.x,u[6]=ps.y,u[10]=ps.z+1,u[14]=ps.w;let h=s.map(f=>f.visible);for(let f of s)f.visible=!1;let l=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,Ve.refOn.value=0,Ve.ref.value=null,n.setRenderTarget(dr),n.clear(),n.render(e,En),n.setRenderTarget(null),n.shadowMap.autoUpdate=l,s.forEach((f,d)=>f.visible=h[d]),Ve.ref.value=dr.texture,Ve.refY.value=i,Ve.refOn.value=1}function ll(n,e,t=!1){return new pn({vertexShader:lM,fragmentShader:n,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:t})}function uM(n){if(Wn&&(Wn.depthTexture.dispose(),Wn.dispose()),Cm=n,Wn=new Gn(1,1,{type:ai,samples:n}),Wn.depthTexture=new co(1,1),Wn.depthTexture.type=fs,ga)return;let e=()=>new Gn(1,1,{type:ai,depthBuffer:!1});hl=e(),hn=[e(),e(),e(),e()],ga=new je(new An(2,2)),ga.frustumCulled=!1,Rm=new Us(-1,1,1,-1,0,1),hi.bright=ll("uniform sampler2D t;uniform vec2 d;varying vec2 vUv;vec3 g(vec2 o){return min(texture2D(t,vUv+o*d).rgb,vec3(12.));}void main(){vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.3,3.2,l),1.);}",{t:Lt(null),d:{value:new Ae}}),hi.blur=ll("uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.38).rgb+texture2D(t,vUv-d*1.38).rgb)*.316;c+=(texture2D(t,vUv+d*3.23).rgb+texture2D(t,vUv-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}",{t:Lt(null),d:{value:new Ae}}),hi.rays=ll(`uniform sampler2D dep;uniform vec3 sun,sc;uniform float ar;varying vec2 vUv;${_m}
void main(){vec2 d=(sun.xy-vUv)/24.;vec2 p=vUv+d*h(vUv*999.);float a=0.,w=1.;for(int i=0;i<24;i++){float s=step(.99999,texture2D(dep,p).r);vec2 q=(p-sun.xy)*vec2(ar,1.);a+=s*w*exp(-dot(q,q)*11.);w*=.955;p+=d;}
gl_FragColor=vec4(sc*a/24.*sun.z,1.);}`,{dep:Lt(null),sun:xo(),sc:Ve.sunC,ar:Lt(1)}),hi.fin=ll(`uniform sampler2D col,dep,b1,b2,ray;uniform float uBloom,uRay,uFlou,uGrade,uT,uAA,uNt;uniform mat4 inv,prev;uniform vec2 px;uniform vec3 cp;varying vec2 vUv;${_m}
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
 gl_FragColor.rgb+=(h(vUv+uT)-.5)/200.;}`,{col:Lt(null),dep:Lt(null),b1:Lt(null),b2:Lt(null),ray:Lt(null),uBloom:Lt(0),uRay:Lt(0),uFlou:Lt(0),uGrade:Lt(0),uT:Lt(0),uAA:Lt(0),uNt:Ve.nuit,inv:{value:new tt},prev:{value:new tt},cp:xo(),px:{value:new Ae}},!0)}function ul(n,e,t){ga.material=e,n.setRenderTarget(t),n.render(ga,Rm)}function Pm(n,e,t,i,s,r,o,a){if(a||!(rt.bloom||rt.rayons||rt.flou||rt.etalonnage)){n.render(e,t),cl=!1;return}let c=o<=1?4:0;(!Wn||Cm!==c)&&uM(c),n.getDrawingBufferSize(bf);let u=bf.x|0,h=bf.y|0;if(Wn.width!==u||Wn.height!==h){Wn.setSize(u,h);let d=(p,g)=>p.setSize(Math.max(2,u>>g),Math.max(2,h>>g));d(hl,2),d(hn[0],2),d(hn[1],2),d(hn[2],4),d(hn[3],4),cl=!1}n.setRenderTarget(Wn),n.render(e,t);let l=hi.fin.uniforms;if(l.col.value=Wn.texture,l.dep.value=Wn.depthTexture,l.px.value.set(1/u,1/h),l.uAA.value=c?0:1,rt.bloom){hi.bright.uniforms.t.value=Wn.texture,hi.bright.uniforms.d.value.set(1/u,1/h),ul(n,hi.bright,hn[0]);let d=hi.blur.uniforms,p=(g,x,m,_)=>{d.t.value=g.texture,d.d.value.set(m/g.width,_/g.height),ul(n,hi.blur,x)};p(hn[0],hn[1],1,0),p(hn[1],hn[0],0,1),p(hn[0],hn[2],2,0),p(hn[2],hn[3],0,1),p(hn[3],hn[2],1.6,0),p(hn[2],hn[3],0,1.6),l.b1.value=hn[0].texture,l.b2.value=hn[3].texture}l.uBloom.value=rt.bloom?1:0,Mm.set(0,0,-1).applyQuaternion(t.quaternion);let f=Mm.dot(i);if(l.uRay.value=0,rt.rayons&&f>.15&&Ve.nuit.value<.6){pa.copy(i).multiplyScalar(5e3).add(t.position).project(t);let d=hi.rays.uniforms;d.dep.value=Wn.depthTexture,d.sun.value.set(pa.x*.5+.5,pa.y*.5+.5,bm((f-.15)/.5)*bm((1.7-Math.max(Math.abs(pa.x),Math.abs(pa.y)))/.9)),d.ar.value=u/h,ul(n,hi.rays,hl),l.ray.value=hl.texture,l.uRay.value=.42}al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),l.inv.value.copy(al).invert(),l.cp.value.copy(t.position),l.prev.value.copy(cl?ym:al),ym.copy(al),cl=!0,l.uFlou.value=rt.flou?Math.min(1,Math.max(0,(s-5)/9))*.8:0,l.uGrade.value=rt.etalonnage?1:0,l.uT.value=r%1,ul(n,hi.fin,null)}function Im(n,e,t){let i=document.querySelector("#fxp"),s=0,r=0,o=0,a=(l,f={},...d)=>{let p=Object.assign(document.createElement(l),f);return p.append(...d),p};function c(){i.innerHTML="";let l=a("div",{className:"fxp-in"});l.append(a("div",{className:"ecop-h"},a("h2",{textContent:"Effets visuels"}),Object.assign(a("button",{textContent:"Fermer",className:"ecop-x"}),{onclick:h}))),l.append(a("p",{className:"fxp-fps",textContent:"Fluidit\xE9 : \u2026"}));let f=a("div",{className:"fxp-row"});for(let[x,m]of Em){let _=a("button",{textContent:m,className:rt.moment===x?"on":""});_.onclick=()=>{rt.moment=x,_f(),n("moment"),c()},f.append(_)}l.append(a("h3",{textContent:"Moment de la journ\xE9e"}),f);let d=a("button",{textContent:"Faire pleuvoir maintenant"});d.onclick=()=>{t(),h()},l.append(d),l.append(a("h3",{textContent:"Techniques"}));let p=a("div",{className:"fxp-list"});for(let[x,m,_]of ma){let y=a("label",{className:"fxp-it"}),v=a("input",{type:"checkbox",checked:!!rt[x]});v.onchange=()=>{rt[x]=v.checked,rt.perso=!0,_f(),vo(),n(x)},y.append(v,a("span",{},a("b",{textContent:m}),a("small",{textContent:_}))),p.append(y)}l.append(p);let g=a("div",{className:"fxp-row"});for(let[x,m]of[["Tout allumer",()=>{for(let[_]of ma)rt[_]=!0;rt.perso=!0}],["Tout couper",()=>{for(let[_]of ma)rt[_]=!1;rt.perso=!0}],["Conseill\xE9 pour cet appareil",()=>{Object.assign(rt,fl(e())),rt.perso=!1}]]){let _=a("button",{textContent:x});_.onclick=()=>{m(),_f(),vo(),n("*"),c()},g.append(_)}l.append(g),i.append(l)}function u(){c(),i.hidden=!1}function h(){i.hidden=!0}return{ouvrir:u,fermer:h,ouvert:()=>!i.hidden,image(l){if(o+=l,r++,o>=.5){s=r/o,r=0,o=0;let f=i.querySelector(".fxp-fps");f&&(f.textContent=`Fluidit\xE9 : ${Math.round(s)} images par seconde ${s>=50?"(tr\xE8s fluide)":s>=30?"(fluide)":"(saccad\xE9 : coupe des effets)"}`)}}}}var ma,Em,wm,rt,_f,xo,Lt,Ve,yo,En,da,ps,vm,cM,ol,Mf,dr,Wn,hl,hn,ga,Rm,hi,bf,ym,al,cl,Cm,lM,_m,pa,Mm,bm,xa=_n(()=>{jn();ma=[["bruit","Usure","Rouille sur les t\xF4les, traces de pluie et salet\xE9 au pied des murs."],["relief","Relief","Faux relief : pierre de lave, enduit, t\xF4le ondul\xE9e, sol."],["matiere","Mati\xE8res","Carrosserie et t\xF4le qui brillent, enduit mat, vitres qui refl\xE8tent le ciel."],["ao","Recoins sombres","Ombre douce dans les ruelles et au pied des maisons."],["ombres","Ombres douces","Ombres floues des cocotiers et des maisons."],["reflets","Reflets","La mer et les flaques refl\xE8tent vraiment la ville."],["sss","Feuilles en contre-jour","Le soleil traverse les palmes et les bananiers."],["particules","Vie dans l\u2019air","Poussi\xE8re des pistes, embruns, fum\xE9e des grillades, oiseaux."],["rayons","Rayons de soleil","Rayons \xE0 travers les palmiers et les ruelles."],["bloom","Halo des lumi\xE8res","Le soleil, les lampes et les fen\xEAtres \xE9clair\xE9es rayonnent."],["flou","Flou de vitesse","Effet de vitesse dans les descentes."],["etalonnage","Couleurs de film","Lumi\xE8res chaudes, ombres fra\xEEches, l\xE9ger contraste."],["pluie","Averses tropicales","De temps en temps : pluie, routes mouill\xE9es et flaques."]],Em=[["cycle","Le temps passe"],["matin","Matin"],["jour","Apr\xE8s-midi"],["coucher","Coucher de soleil"],["nuit","Nuit"]],wm="mv_fx";rt={moment:"cycle",perso:!1};_f=()=>{try{let n={};for(let[e]of ma)n[e]=rt[e];localStorage.setItem(wm,JSON.stringify({v:2,fx:rt.perso?n:null,moment:rt.moment}))}catch{}},xo=(n=0,e=0,t=0)=>({value:new W(n,e,t)}),Lt=n=>({value:n}),Ve={bruit:Lt(1),relief:Lt(1),matiere:Lt(1),ao:Lt(1),sss:Lt(1),mouille:Lt(0),pluie:Lt(0),nuit:Lt(0),temps:Lt(0),aoTex:Lt(null),aoB:{value:new _t(0,0,1,1)},sunV:xo(0,1,0),sunC:xo(1,1,1),air:Lt(7e-5),lampes:{value:Array.from({length:6},()=>new _t(0,-999,0,0))},phare:xo(0,-999,0),phareD:xo(0,0,1),ref:Lt(null),refM:{value:new tt},refY:Lt(0),refOn:Lt(0)};yo=`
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
vec2 rondsP(vec2 p){vec2 c=floor(p),q=fract(p)-.5;float h=hash2(c),t=fract(uTps*(.8+h*.5)+h*7.);q-=(vec2(h,fract(h*13.7))-.5)*.5;float r=length(q)+1e-4;return q/r*sin((r-t*.42)*40.)*smoothstep(.1,0.,abs(r-t*.42))*(1.-t);}`;En=new wn,da=new Ai,ps=new _t,vm=new _t,cM=new W,ol=new W,Mf=new Ae,dr=null;Wn=null,hl=null,hn=[],ga=null,Rm=null,hi={},bf=new Ae,ym=new tt,al=new tt,cl=!1,Cm=-1,lM="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",_m="float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}";pa=new W,Mm=new W,bm=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n))});function Ef(n,e=n){let t=document.createElement("canvas");return t.width=n,t.height=e,[t,t.getContext("2d",{willReadFrequently:!0})]}function Lm(){let e=new Uint8Array(qe*qe*4*17),t=Zt(7),i=(l,f=1)=>{l.fillStyle="#f1eee6",l.fillRect(0,0,qe,qe);for(let p=0;p<150;p++){let g=20+t()*95,x=t()*qe,m=t()*qe,_=t()<.5?"90,80,62":"255,255,255",y=l.createRadialGradient(x,m,0,x,m,g);y.addColorStop(0,`rgba(${_},${.03+t()*.09})`),y.addColorStop(1,`rgba(${_},0)`),l.fillStyle=y,l.fillRect(x-g,m-g,g*2,g*2)}for(let p=0;p<26;p++){let g=t()*qe,x=40+t()*190,m=l.createLinearGradient(0,0,0,x);m.addColorStop(0,`rgba(70,62,50,${.05+t()*.12})`),m.addColorStop(1,"rgba(70,62,50,0)"),l.fillStyle=m,l.fillRect(g,0,3+t()*12,x)}let d=l.createLinearGradient(0,qe-90,0,qe);d.addColorStop(0,"rgba(110,78,50,0)"),d.addColorStop(1,"rgba(110,78,50,.28)"),l.fillStyle=d,l.fillRect(0,qe-90,qe,90)},s=[],r=(l,f,d,p,g,x)=>{l.fillStyle=x,l.fillRect(f,d,p,g),s.push([f,d,p,g])},o=(l,f,d,p,g)=>{l.fillStyle="rgba(0,0,0,.35)",l.fillRect(f-6,d-6,p+12,8),l.fillStyle="rgba(255,255,255,.55)",l.fillRect(f-12,d+g,p+24,9),l.fillStyle="rgba(0,0,0,.22)",l.fillRect(f-12,d+g+9,p+24,7)},a=(l,f,d,p,g)=>{let x=l.createLinearGradient(f,d,f+p,d+g);x.addColorStop(0,"#26333c"),x.addColorStop(.5,"#3d5160"),x.addColorStop(1,"#1b242b"),l.fillStyle=x,l.fillRect(f,d,p,g),s.push([f,d,p,g])},c=(l,f,d,p,g)=>{l.beginPath(),l.moveTo(f,d+g),l.lineTo(f,d+p*.62),l.quadraticCurveTo(f+p*.06,d+p*.18,f+p/2,d),l.quadraticCurveTo(f+p*.94,d+p*.18,f+p,d+p*.62),l.lineTo(f+p,d+g),l.closePath()};[l=>i(l),l=>{i(l),o(l,170,150,172,190),a(l,170,150,172,190);for(let f of[88,342]){r(l,f,146,82,198,"#4d7f86");for(let d=156;d<336;d+=13)l.fillStyle="rgba(0,0,0,.28)",l.fillRect(f+9,d,64,5)}l.fillStyle="#e9e4d8",l.fillRect(252,150,8,190)},l=>{i(l),o(l,146,150,220,180),a(l,146,150,220,180),l.strokeStyle="#e8e6df",l.lineWidth=6;for(let f=158;f<366;f+=24)l.beginPath(),l.moveTo(f,150),l.lineTo(f,330),l.stroke();for(let f of[180,240,300])l.beginPath(),l.moveTo(146,f),l.lineTo(366,f),l.stroke();l.lineWidth=10,l.strokeRect(146,150,220,180)},l=>{i(l),r(l,164,170,184,342,"#6b4326"),l.strokeStyle="#4a2c17",l.lineWidth=7,l.strokeRect(164,170,184,346),l.strokeRect(256,170,0,342);for(let f of[182,270])for(let d of[196,340])l.fillStyle="#7d5231",l.fillRect(f,d,62,118),l.strokeStyle="#4a2c17",l.lineWidth=4,l.strokeRect(f,d,62,118);l.fillStyle="rgba(255,255,255,.4)",l.fillRect(140,150,232,14),l.fillStyle="rgba(0,0,0,.3)",l.fillRect(140,164,232,8)},l=>{i(l);for(let f of[96,274]){o(l,f,160,142,170),a(l,f,160,142,170);for(let d=164;d<328;d+=20)l.fillStyle="rgba(205,222,225,.62)",l.fillRect(f+6,d,130,12),l.fillStyle="rgba(255,255,255,.5)",l.fillRect(f+6,d,130,2);l.strokeStyle="#8a8f90",l.lineWidth=6,l.strokeRect(f,160,142,170)}},l=>{i(l),r(l,60,70,392,442,"#2e2b28"),a(l,190,150,132,300),l.fillStyle="#5a5148",l.fillRect(60,70,392,26),s.pop(),s.pop(),s.push([60,70,392,300],[66,370,380,142]),l.fillStyle="#ece7db",l.fillRect(40,366,432,14);for(let f=48;f<470;f+=26)l.fillRect(f,380,12,112);l.fillRect(40,490,432,22),s.pop(),s.push([60,380,392,110])},l=>{i(l),r(l,48,118,416,394,"#2a211b");for(let f=232;f<440;f+=74){let d=58;for(;d<440;){let p=14+t()*34,g=18+t()*34,x=Wt(t,["#a8483a","#c9a24a","#5b8762","#4d7896","#d8d2c4","#a8683c","#e4dccb","#8a6f52"]);if(t()<.16){d+=p;continue}l.fillStyle=x,t()<.4?(l.beginPath(),l.ellipse(d+p/2,f-g/2,p/2,g/2,0,0,7),l.fill()):l.fillRect(d,f-g,p,g),l.fillStyle="rgba(255,255,255,.25)",l.fillRect(d+3,f-g*.7,p*.5,4),d+=p+3}l.fillStyle="#6a5138",l.fillRect(52,f,408,8)}for(let f=56;f<440;f+=80){l.fillStyle="#8c6a44",l.fillRect(f,452,72,58);for(let d=0;d<9;d++)l.fillStyle=Wt(t,["#c98a35","#8ba04a","#b5503a","#d8c25a"]),l.beginPath(),l.arc(f+10+d*7,450+d%2*5,9,0,7),l.fill()}l.fillStyle="rgba(20,14,10,.4)",l.fillRect(48,118,416,70),l.fillStyle="#7b8287",l.fillRect(40,96,432,34);for(let f=100;f<130;f+=8)l.fillStyle="rgba(0,0,0,.25)",l.fillRect(40,f,432,3);s.push([40,96,432,34])},l=>{i(l);let f="#3c7a63";for(let d of[52,262]){r(l,d,120,198,392,f);for(let p=0;p<4;p++)l.strokeStyle="rgba(0,0,0,.35)",l.lineWidth=5,l.strokeRect(d+12,132+p*94,174,82);l.fillStyle="rgba(120,60,25,.28)",l.fillRect(d,430,198,82)}l.fillStyle="#d9d2c2",l.fillRect(228,300,14,34)},l=>{i(l),l.fillStyle="#fff",c(l,96,70,320,442),l.fill(),l.fillStyle="#d6d2c4",c(l,122,104,268,408),l.fill();let f=l.createLinearGradient(0,140,0,512);f.addColorStop(0,"#253037"),f.addColorStop(1,"#46545a"),l.fillStyle=f,c(l,146,140,220,372),l.fill(),s.push([160,230,192,282]),l.strokeStyle="#e9e6da",l.lineWidth=7;for(let d of[290,390])l.beginPath(),l.moveTo(146,d),l.lineTo(366,d),l.stroke();l.beginPath(),l.moveTo(256,142),l.lineTo(256,512),l.stroke()},l=>{i(l);for(let f=110;f<330;f+=44)for(let d=40;d<470;d+=44)l.fillStyle="#38352f",l.fillRect(d+4,f+4,34,34),l.fillStyle="#c9c4b6",l.save(),l.translate(d+21,f+21),l.rotate(.785),l.fillRect(-9,-9,18,18),l.restore();s.push([40,110,436,220]),l.fillStyle="rgba(60,110,160,.55)",l.fillRect(0,372,qe,140)},l=>{l.fillStyle="#b9b4a9",l.fillRect(0,0,qe,qe);for(let f=0;f<900;f++){l.fillStyle=`rgba(${t()<.6?"60,55,48":"240,235,225"},${t()*.09})`;let d=6+t()*70;l.beginPath(),l.ellipse(t()*qe,t()*qe,d,d*.6,t()*3,0,7),l.fill()}},l=>{for(let f=0;f<qe;f++){let d=205+Math.sin(f/qe*Math.PI*2*26)*38;l.fillStyle=`rgb(${d},${d},${d})`,l.fillRect(f,0,1,qe)}for(let f=0;f<110;f++)l.fillStyle=`rgba(${t()<.6?"120,62,30":"40,36,32"},${.04+t()*.14})`,l.fillRect(t()*qe,t()*qe,10+t()*60,30+t()*220);for(let f of[0,256])l.fillStyle="rgba(0,0,0,.3)",l.fillRect(0,f,qe,5)},l=>{l.fillStyle="#3c3936",l.fillRect(0,0,qe,qe);for(let f=0;f<150;f++){let d=62+t()*46;l.fillStyle=`rgb(${d+5},${d+2},${d})`;let p=22+t()*40;l.beginPath(),l.ellipse(t()*qe,t()*qe,p,p*.7,t()*3,0,7),l.fill(),l.strokeStyle="#8d877c",l.lineWidth=3,l.stroke()}s.push([0,0,qe,qe])},l=>{for(let f=0;f<qe;f++){let d=190+Math.sin(f/qe*Math.PI*2*20)*42;l.fillStyle=`rgb(${d},${d*.99},${d*.97})`,l.fillRect(f,0,1,qe)}for(let f=0;f<70;f++)l.fillStyle=`rgba(130,64,28,${.05+t()*.2})`,l.fillRect(t()*qe,t()*qe,8+t()*50,40+t()*260);l.fillStyle="rgba(0,0,0,.35)",l.fillRect(170,0,5,qe),l.fillRect(400,0,5,qe)},l=>{l.fillStyle="#8f8b83",l.fillRect(0,0,qe,qe);let f=qe/13;for(let d=0;d<13;d++)for(let p=-1;p<6;p++){let g=146+t()*30;l.fillStyle=`rgb(${g},${g-3},${g-10})`,l.fillRect(p*96+d%2*48+3,d*f+3,90,f-6)}s.push([0,0,qe,qe])},l=>{i(l),r(l,140,130,232,382,"#4b2c18"),l.fillStyle="#6a4024",l.fillRect(140,130,232,58);for(let f=0;f<14;f++)l.fillStyle="#8a5a34",l.beginPath(),l.arc(156+f*16.5,160,6,0,7),l.fill();for(let f of[158,264]){l.fillStyle="#5d361d",l.fillRect(f,200,92,300);for(let d=216;d<490;d+=44)for(let p of[22,70])l.fillStyle="#c79a4b",l.beginPath(),l.arc(f+p,d,7,0,7),l.fill()}l.fillStyle="#3a2110",l.fillRect(250,196,14,316)},l=>{l.fillStyle="#fff",l.fillRect(0,0,qe,qe)}].forEach((l,f)=>{let[,d]=Ef(qe);s.length=0,l(d);let p=d.getImageData(0,0,qe,qe).data,g=f*qe*qe*4;for(let x=0;x<qe;x++)e.set(p.subarray((qe-1-x)*qe*4,(qe-x)*qe*4),g+x*qe*4);for(let[x,m,_,y]of s)for(let v=Math.max(0,m);v<Math.min(qe,m+y);v++)for(let E=Math.max(0,x|0);E<Math.min(qe,x+_);E++)e[g+((qe-1-(v|0))*qe+E)*4+3]=0});let h=new ro(e,qe,qe,17);return h.format=ii,h.colorSpace=yt,h.minFilter=Zn,h.magFilter=en,h.wrapS=h.wrapT=Ls,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,h}function dl(n,e,t){let i=new Float32Array(n*n),s=1,r=0;for(let o=0,a=4;o<e;o++,a*=2,s*=.55){r+=s;let c=Zt(t+o),u=Float32Array.from({length:a*a},c);for(let h=0;h<n;h++)for(let l=0;l<n;l++){let f=l/n*a,d=h/n*a,p=f|0,g=d|0;f-=p,d-=g,f=f*f*(3-2*f),d=d*d*(3-2*d);let x=u[g*a+p],m=u[g*a+(p+1)%a],_=u[(g+1)%a*a+p],y=u[(g+1)%a*a+(p+1)%a];i[h*n+l]+=s*(x+(m-x)*f+(_-x)*d+(x-m-_+y)*f*d)}}for(let o=0;o<i.length;o++)i[o]/=r;return i}function Um(){let e=dl(256,6,3),t=dl(256,4,40),i=dl(256,5,90),s=new Uint8Array(256*256*4),r=Zt(5);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let c=o*256+a;s[c*4]=Math.min(255,(e[c]*.75+r()*.25)*255),s[c*4+1]=t[c]*255,s[c*4+2]=128+(i[o*256+(a+1)%256]-i[c])*1500,s[c*4+3]=128+(i[(o+1)%256*256+a]-i[c])*1500}return Dm(s,256,256)}function Nm(){let e=dl(512,7,11),t=new Uint8Array(512*512*4);for(let i=0;i<512*512;i++)t[i*4]=t[i*4+1]=t[i*4+2]=255,t[i*4+3]=Math.max(0,Math.min(1,(e[i]-.5)*4.2))*255;return Dm(t,512,512)}function zm(){let[n,e]=Ef(1024,512),t=Zt(9);e.lineCap="round";for(let o=0;o<150;o++){let a=o/150,c=10+a*490,u=(1-a*a*.75)*125*Math.min(1,a*7+.25);for(let h of[-1,1]){let l=90+t()*70;e.strokeStyle=`rgb(${l*.78|0},${l|0},${l*.45|0})`,e.lineWidth=7-3*a,e.beginPath(),e.moveTo(c,256),e.quadraticCurveTo(c+34,256+h*u*.6,c+58+t()*10,256+h*u),e.stroke()}}e.strokeStyle="#b0a45c",e.lineWidth=9,e.beginPath(),e.moveTo(0,256),e.lineTo(505,256),e.stroke();for(let o=0;o<520;o++){let a=t()*7,c=Math.sqrt(t())*218,u=768+Math.cos(a)*c,h=256+Math.sin(a)*c,l=70+t()*95;e.fillStyle=`rgb(${l*.74|0},${l|0},${l*.44|0})`,e.beginPath(),e.ellipse(u,h,24+t()*12,9+t()*5,t()*7,0,7),e.fill()}let i=e.getImageData(0,0,1024,512),s=i.data;for(let o=0;o<s.length;o+=4)s[o+3]<8&&(s[o]=70,s[o+1]=110,s[o+2]=40);e.putImageData(i,0,0);let r=new oi(n);return r.colorSpace=yt,r.anisotropy=4,r}function Fm(n){let[e,t]=Ef(2048,2048),i=42,s=Zt(21),r=0,o=0,a={p:["#1d7a45","#fff"],b:["#143f7a","#fff"],r:["#b23a22","#fff3d6"],f:["#e0b400","#1b1b1b"],h:["#134a50","#f3e6c0"],m:["#8a4b12","#fff"],e:["#e9e3d2","#1f3a5c"],s:0,o:0},c=[["#e8e2d2","#a3271c"],["#f2c230","#1d1d1d"],["#1f5fa0","#fff"],["#a3271c","#fff"],["#22604a","#fff"],["#f0ede4","#1d4f7a"],["#d86a1f","#fff"],["#35302b","#f0d9a0"]];for(let h of n){t.font='700 25px "Segoe UI",Arial,sans-serif';let l=Math.min(620,Math.ceil(t.measureText(h.t).width)+28);if(r+l>2048&&(r=0,o+=i),o+i>2048){h.uv=null;continue}let[f,d]=a[h.k]||Wt(s,c);t.fillStyle=f,t.fillRect(r,o,l,i),t.strokeStyle=d,t.globalAlpha=.5,t.lineWidth=2,t.strokeRect(r+3,o+3,l-6,i-6),t.globalAlpha=1,t.fillStyle=d,t.textAlign="center",t.textBaseline="middle",t.fillText(h.t,r+l/2,o+i/2+1,l-18),h.uv=[r/2048,1-(o+i)/2048,(r+l)/2048,1-o/2048],h.a=l/i,r+=l}let u=new oi(e);return u.colorSpace=yt,u.anisotropy=8,u}var qe,Dm,pl=_n(()=>{jn();ui();qe=512;Dm=(n,e,t)=>{let i=new ri(n,e,t);return i.wrapS=i.wrapT=Ls,i.minFilter=Zn,i.magFilter=en,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}});function yl(n){n.uniforms.uOv=xn.ov,n.uniforms.uDt=xn.dt,n.uniforms.uOvB=xn.ovB,n.uniforms.uDtC=xn.dtC,n.uniforms.uOrOn=xn.on}async function km(n){let e=new ri(new Uint8Array(4),1,1);e.needsUpdate=!0,xn.ov.value=xn.dt.value=e;try{fi=await(await fetch("./ortho/ortho.json")).json()}catch{return xn.on.value=0,null}fi.have&&(Rf=new Set(fi.have));let t=await new Jc().loadAsync("./ortho/vue.webp");t.colorSpace=yt,t.flipY=!1,t.needsUpdate=!0,t.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),t.wrapS=t.wrapT=ls,xn.ov.value=t,xn.ovB.value.set(fi.x0,fi.z0,fi.size,0);let i=1024,s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(t.image,0,0,i,i);let o=r.getImageData(0,0,i,i).data;xl=new Float32Array(i*i);for(let a=0;a<i*i;a++){let c=o[a*4],u=o[a*4+1],h=o[a*4+2],l=o[a*4+3];xl[a]=l<128?-1:(2*u-c-h)/Math.max(30,c+u+h)}return _o=i,zn=new ri(new Uint8Array(Mi*_i*Mi*_i*4),Mi*_i,Mi*_i),zn.colorSpace=yt,zn.flipY=!1,zn.wrapS=zn.wrapT=Ls,zn.anisotropy=xn.ov.value.anisotropy,zn.minFilter=Zn,zn.magFilter=en,zn.generateMipmaps=!0,zn.needsUpdate=!0,n.initTexture(zn),zn.image.data=null,xn.dt.value=zn,Hm=n,gl=new ri(new Uint8Array(_i*_i*4),_i,_i),gl.colorSpace=yt,gl.needsUpdate=!0,fi}function Vm(n,e){if(!xl)return-1;let t=Math.floor((n-fi.x0)/fi.size*_o),i=Math.floor((e-fi.z0)/fi.size*_o);return t<0||i<0||t>=_o||i>=_o?-1:xl[i*_o+t]}function Wm(n,e,t){if(!zn||(xn.dtC.value.z=t?1:0,!t))return;for(;Af.length;){let{k:c,sk:u,bm:h}=Af.shift(),l=wf.get(u);if(!l||l.k!==c){h.close();continue}let f=new Tn(h);f.colorSpace=yt,f.flipY=!1,f.generateMipmaps=!1,f.minFilter=en,Om(f,u),f.dispose(),h.close(),l.ok=!0;break}let i=Math.floor(n/ml),s=Math.floor(e/ml),r=n/ml-i<.5?-2:-1,o=e/ml-s<.5?-2:-1;Tf.clear();for(let c=0;c<Mi;c++)for(let u=0;u<Mi;u++)Tf.add(i+r+u+","+(s+o+c));xn.dtC.value.x=n,xn.dtC.value.y=e,xn.dtC.value.w=370;let a=0;for(let c of Tf){let u=fM(c),h=wf.get(u);if(h&&h.k===c)continue;if(Sf>3||a>1)break;h&&h.ok&&!h.v&&(Om(gl,u),a++);let l={k:c,ok:!1,v:!1};if(wf.set(u,l),Bm.has(c)||Rf&&!Rf.has(c)){l.ok=l.v=!0;continue}let[f,d]=c.split(",");Sf++,fetch(`./ortho/d/${f}_${d}.webp`).then(p=>{if(!p.ok)throw 0;return p.blob()}).then(p=>createImageBitmap(p,{premultiplyAlpha:"none",colorSpaceConversion:"none",resizeWidth:_i,resizeHeight:_i})).then(p=>Af.push({k:c,sk:u,bm:p})).catch(()=>{Bm.add(c),l.ok=l.v=!0}).finally(()=>Sf--)}}var xn,fi,zn,gl,Hm,Rf,wf,Tf,Sf,ml,Mi,_i,vl,Bm,xl,_o,Gm,hM,Af,Om,fM,_l=_n(()=>{jn();xn={ov:{value:null},dt:{value:null},ovB:{value:new _t(0,0,1,0)},dtC:{value:new _t(0,0,0,0)},on:{value:1}},fi=null,zn=null,gl=null,Hm=null,Rf=null,wf=new Map,Tf=new Set,Sf=0,ml=256,Mi=4,_i=512,vl=`
uniform sampler2D uOv,uDt;uniform vec4 uOvB,uDtC;uniform float uOrOn;
vec4 orthoAt(vec2 xz){vec4 o=texture2D(uOv,(xz-uOvB.xy)/uOvB.z);
  float wd=uDtC.z*(1.-smoothstep(uDtC.w*.55,uDtC.w,length(xz-uDtC.xy)));
  if(wd>0.){vec4 d=texture2D(uDt,xz/1024.);wd*=d.a;o.rgb=mix(o.rgb,d.rgb,wd);o.a=max(o.a,wd);}
  o.a*=uOrOn;return o;}`;Bm=new Set,xl=null,_o=0;Gm=()=>xn.ov.value&&xn.ov.value.image&&fi?{img:xn.ov.value.image,...fi}:null,hM=new Ae,Af=[],Om=(n,e)=>{let[t,i]=e.split(",").map(Number);zn.generateMipmaps=!0,Hm.copyTextureToTexture(n,zn,null,hM.set(t*_i,i*_i))};fM=n=>{let[e,t]=n.split(",").map(Number);return(e%Mi+Mi)%Mi+","+(t%Mi+Mi)%Mi}});function Ml(n,e,t=.66,i=0){let s=new ar(n.map(c=>new Ae(c[0],c[1])),e),r=s.attributes.position,o=n[0][1],a=n[n.length-1][1];for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getY(c),l=r.getZ(c),f=Math.atan2(u,l),d=1+i*Math.sin(f*7)*Re(1-(h-o)/(a-o)*1.5,0,1);r.setXYZ(c,u*d,h,l*d*t)}return s.computeVertexNormals(),s}function Xm(){let n=new nt;for(let e of[-1,1]){let t=e>0?2:1,i=t+4;n.piece(new Bt(.078,.32,3,9),"#2b3a55",k(e*.088,.68,0),.99,t),n.piece(new Bt(.058,.32,3,8),"#2b3a55",k(e*.088,.27,0),.99,i),n.piece(pr(.085,.065,.25),"#d9d6cf",k(e*.088,.035,.045),.99,i),qm(n,e,"#ffffff",!1,.225)}return n.piece(Ml([[.001,.82],[.15,.84],[.158,.98],[.165,1.12],[.195,1.3],[.185,1.41],[.09,1.475],[.05,1.49]],12,.6),"#ffffff",null),Cf(n,1.62),n.piece(va(.108,12,8,0,7,0,1.45),"#15100d",k(0,1.635,-.012,-.18,0,0,[.9,1.12,1.02])),n.geo()}function Ym(){let n=new nt;for(let e of[-1,1]){let t=e>0?2:1;n.piece(new Bt(.045,.3,2,6),Mo,k(e*.09,.24,0),.99,t+4),n.piece(pr(.09,.045,.25),"#4a3220",k(e*.09,.03,.045),.99,t+4),qm(n,e,"#ffffff",!0,.235,1.42,1.25)}return n.piece(Ml([[.255,.15],[.25,.17],[.225,.5],[.2,.85],[.195,1.1],[.21,1.3],[.195,1.42],[.1,1.49],[.055,1.51]],16,.66,.06),"#ffffff",null,.99,7),Cf(n,1.64),n.piece(Yi(.098,.104,.1,14),"#f3ead2",k(0,1.735,-.004),Pe.tissu),n.piece(Yi(.098,.098,.006,14),"#efe4c8",k(0,1.787,-.004)),n.geo()}function $m(n){for(let e of[-1,1]){let t=e>0?2:1;n.piece(pr(.08,.045,.23),"#5a3a26",k(e*.08,.03,.05),.99,t+4),n.piece(va(.042,8,6),Mo,k(e*.27,.88,.1,0,0,0,[.7,1.15,.9]),.99,e>0?4:3),n.piece(new Bt(.05,.2,3,7),"#ffffff",k(e*.262,1.03,.06,-.25),Pe.tissu,e>0?4:3)}n.piece(Ml([[.29,.07],[.285,.09],[.25,.45],[.215,.8],[.2,1],[.215,1.2]],16,.72,.07),"#ffffff",null,Pe.tissu,7),n.piece(Ml([[.3,.92],[.295,.94],[.27,1.12],[.24,1.3],[.17,1.44],[.105,1.5]],16,.74,.05),"#ffffff",null,Pe.tissu),Cf(n,1.58),n.piece(va(.135,16,12),"#ffffff",k(0,1.585,-.035,0,0,0,[.95,1.13,1]),Pe.tissu),n.piece(Yi(.09,.16,.14,12),"#ffffff",k(0,1.45,-.015),Pe.tissu)}function Zm(){let n=new nt;return $m(n),n.geo()}function Jm(){let n=new nt;$m(n),n.piece(Yi(.27,.19,.13,16),"#c9542c",k(0,1.815,-.02)),n.piece(Yi(.05,.09,.05,10),"#e8dcc0",k(0,1.745,-.02));let e=["#e3a22c","#f0cf3a","#7aa336","#d8602a"];for(let t=0;t<9;t++)n.piece(new an(.075,1),e[t%4],k(Math.cos(t*2.4)*(t?.13:0),1.89,Math.sin(t*2.4)*(t?.13:0)-.02));return n.geo()}function jm(){let n=new nt,e=new Mt(3.6,1.9,12,1,2,10).toNonIndexed(),t=e.attributes.position;for(let o=0;o<t.count;o++){let a=t.getZ(o)/6,c=t.getY(o),u=(a>0?1-a*a*.96:1-a*a*.3)*(c<-.5?.45:c<.2?.86:1);t.setX(o,t.getX(o)*u),c>.5&&t.setY(o,c+Math.max(0,a)**2*1.25+Math.max(0,-a)**2*.7)}e.computeVertexNormals(),n.piece(e,"#6e4a2c",k(0,.45,0)),n.piece(pr(2.7,.06,8.6),"#8b6a45",k(0,1.18,-.4)),n.piece(Yi(.09,.13,8.5,8),"#7b5a38",k(0,5.2,.7,.06)),n.piece(Yi(.05,.07,10.5,7),"#7b5a38",k(0,6.7,.9,.85));let i=new st,s=[0,10.1,-3,0,3.6,4.6,0,1.9,-3.9],r=[];for(let o=0;o<2;o++)for(let a of o?[0,2,1]:[0,1,2])r.push(s[a*3]+(o?-.02:.02),s[a*3+1],s[a*3+2]);return i.setAttribute("position",new Oe(r,3)),i.computeVertexNormals(),n.piece(i,"#efe6cf",null),n.piece(pr(1.6,1,1.8),"#7f5a37",k(0,1.6,-4)),n.geo()}function Km(){let n=new nt;return n.piece(Yi(.05,.09,6.6,8),"#8d9296",k(0,3.3,0),Pe.chrome),n.piece(Yi(.035,.04,1.5,6),"#8d9296",k(0,6.6,.66,Math.PI/2-.12),Pe.chrome),n.piece(pr(.24,.09,.62),"#62676b",k(0,6.72,1.5)),n.piece(pr(.18,.03,.5),"#ffe2ae",k(0,6.665,1.5),Pe.ampoule),n.geo()}var Pe,nt,k,pr,Yi,va,Mo,qm,Cf,bl=_n(()=>{jn();ui();Pe={phare:-9,feu:-8,ampoule:-7,tissu:-6,verre:-5,peinture:-4,chrome:-3},nt=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}add(e,t,i,s){e=e.index?e.toNonIndexed():e,i&&e.applyMatrix4(i);let r=new Qe(t),o=e.attributes.position,a=e.attributes.normal,c=e.attributes.uv;for(let u=0;u<o.count;u++){this.p.push(o.getX(u),o.getY(u),o.getZ(u)),this.n.push(a.getX(u),a.getY(u),a.getZ(u));let h=s?Ge(s,1,Re(a.getY(u)*.5+.5,0,1)):1;this.c.push(r.r*h,r.g*h,r.b*h),this.u.push(c?c.getX(u):.99,c?c.getY(u):.01)}return this}piece(e,t,i,s=.99,r=-1){let o=this.u.length;this.add(e,t,i);for(let a=o;a<this.u.length;a+=2)this.u[a]=s,this.u[a+1]=r<0?.01:10+r;return this}geo(){let e=new st;return e.setAttribute("position",new Oe(this.p,3)),e.setAttribute("normal",new Oe(this.n,3)),e.setAttribute("color",new Oe(this.c,3)),e.setAttribute("uv",new Oe(this.u,2)),e}},k=(n,e,t,i=0,s=0,r=0,o=1)=>new tt().compose(new W(n,e,t),new tn().setFromEuler(new on(i,s,r,"YXZ")),Array.isArray(o)?new W(...o):new W(o,o,o)),pr=(n,e,t)=>new Mt(n,e,t),Yi=(n,e,t,i=6)=>new Yt(n,e,t,i,1),va=(n,e=10,t=8,...i)=>new Nn(n,e,t,...i),Mo="#7a5038";qm=(n,e,t,i,s=.24,r=1.4,o=1)=>{let a=e>0?4:3;n.piece(new Bt(.047*o,.23,3,8),t,k(e*s,r-.15,0,0,0,e*.12),.99,a),n.piece(new Bt(i?.05*o:.034,.22,3,8),i?t:Mo,k(e*(s+.035),r-.4,.045,-.32),.99,a),n.piece(va(.042,8,6),Mo,k(e*(s+.035),r-.56,.1,0,0,0,[.7,1.15,.9]),.99,a)},Cf=(n,e=1.6)=>{n.piece(Yi(.052,.058,.12,8),Mo,k(0,e-.13,0)),n.piece(va(.102,14,11),Mo,k(0,e,.008,0,0,0,[.86,1.14,.98]))}});function Hf(n,e){for(let t of t0.near(n,e,1))if(Xi(t,n,e))return!0;return!1}function n0(){let n=(e,t,i,s,r)=>{for(let o=0;o<he.nz;o++)for(let a=0;a<he.nx;a++){let c=he.x0+a*he.cell,u=he.z0+o*he.cell,h=Math.hypot(c-e,u-t);if(h>s)continue;let l=o*he.nx+a;if(he.H[l]<1.2)continue;let f=Re((h-i)/(s-i),0,1);f=f*f*(3-2*f),he.H[l]=Ge(r(c,u),he.H[l],f)}};n(16,24,44,96,(e,t)=>3.3+Re((t+12)*.045,0,4)+Re((e-20)*.02,0,1)),n(400,58,34,80,()=>34.4)}function $i(n,e,t,{t:i=.4,type:s="plein",o:r=.72,haut:o=.5,bas:a=0,fl:c=1}={}){let u=new vi([Bs(-n/2,0),Bs(n/2,0),Bs(n/2,e),Bs(-n/2,e)]),h=n/t,l=h*r/2;for(let d=0;d<t;d++){let p=-n/2+h*(d+.5),g=new or,x=s==="plein"?l*c:l*1.35*c,m=Math.max(a+.3,e-o-x);g.moveTo(p-l,a+.01),g.lineTo(p+l,a+.01),g.lineTo(p+l,m),s==="plein"?g.absellipse(p,m,l,x,0,Math.PI,!1,0):(g.quadraticCurveTo(p+l*.96,m+x*.62,p,m+x),g.quadraticCurveTo(p-l*.96,m+x*.62,p-l,m)),g.lineTo(p-l,a+.01),u.holes.push(g)}let f=new Li(u,{depth:i,bevelEnabled:!1,curveSegments:s==="plein"?9:4});return f.translate(0,0,-i),f}function Sl(n,e){return new Li(new vi(n.map(i=>Bs(...i))),{depth:e,bevelEnabled:!1})}function mr(n,e,t,i,s=.85,r=.34){let o=(c,u)=>Me(e.x,0,e.z,e.r).multiply(Me(c,u,-.18));n.a(bt(e.l,.1,.2),i,o(0,t+s),0).a(bt(e.l,.1,.2),i,o(0,t+.06),0);let a=Math.max(1,Math.round(e.l/r));for(let c=0;c<a;c++)n.b(Tt(.055,.085,s-.12,5,!0),i,o(-e.l/2+(c+.5)*e.l/a,t+s/2),0)}function gs(n,e,t,i,s,r,o=1){let a=Math.max(2,Math.round(e.l/r));for(let c=0;c<a;c++){let u=Me(e.x,0,e.z,e.r).multiply(Me(-e.l/2+(c+.5)*e.l/a,t,-.16));s==="rond"?n.b(new nn(.2*o,.065*o,4,9),i,u.multiply(Me(0,.24*o,0)),0):s==="pointe"?n.b(Sl([[-.32*o,0],[.32*o,0],[.32*o,.3*o],[0,.72*o],[-.32*o,.3*o]],.2),i,u,0):n.b(bt(r*.5,.5*o,.24),i,u.multiply(Me(0,.25*o,0)),0)}}function s0(n,e,t,i,s,r,o=6,a=.17,c=.32){let u=Math.max(1,Math.round(s/a));for(let h=0;h<u;h++)n.box(e+0,s*(u-h)/u+1.2,c+.02,t,-1.2-0,i+c*(h+.5),r,o);return u*c}function xs(n,e,t,i,s,r,o,{ry:a=0,fg:c="#1b1b1b",bg:u=null,ar:h=!1}={}){i0.push({t:[].concat(e),w:t,h:i,fg:c,bg:u,m:n.B.clone().multiply(Me(s,r,o,a))})}function Rl(n,e,t,i,s,r=.3,o=0){n.a(bt(e.l+.02,i,r),s,Me(e.x,0,e.z,e.r).multiply(Me(0,t+i/2,-r/2)),o)}function gM(){let n=new Rn(Pf,Math.PI-.12),e=3.95,t=n.cotes();n.y=Math.max(De(1,-9),De(-12,-5))+.35,n.B=Me(n.x,n.y,n.z,n.f),n.dalle(-3.5,4.45,Xe,0,1.004),n.dalle(e+.55,.35,Xe,0,1.012),n.dalle(e*2+.75,.3,Xe,0,1.016),n.dalle(e*2+1.05,.05,"#d9d5c8",6,.985),n.dalle(.9,e*2,"#efe6cf",7,.76);for(let h of t){let l=Me(h.x,0,h.z,h.r),f=h.i<7;for(let d=0;d<2;d++){let p=.95+d*e,g=e-.12;if(f){let x=Math.max(2,Math.round(h.l/2.3));n.a($i(h.l+.12,g,x,{t:.42,o:.74,haut:.62}),Xe,l.clone().multiply(Me(0,p,0)),0),mr(n,h,p,Xe,.82)}else{Rl(n,h,p,g,"#ebe6d9");for(let x=-h.l/2+2;x<h.l/2-1;x+=3.1)n.b(ms(1,1.9),"#2c3a3a",l.clone().multiply(Me(x,p+.9,0)),2)}}n.a(bt(h.l+.1,.42,.3),Xe,l.clone().multiply(Me(0,e*2+1.25,-.15)),0),gs(n,h,e*2+1.45,Xe,"rond",.46)}for(let h of t)if(h.i<7)for(let l=0;l<2;l++){let f=Math.max(1,Math.round(h.l/3.4));for(let d=0;d<f;d++)n.b(ms(1.15,2.6),l?"#5b4028":"#3f5a4c",Me(h.x*.765,0,h.z*.765,h.r).multiply(Me((-h.l/2+(d+.5)*h.l/f)*.75,.95+l*e,.02)),8)}let[i,s]=n.uv(-6.2-n.x,-3.4-n.z),r=e*2+1.05,o=3.5;n.box(o,8.2,o,i,r,s,Xe,0);for(let h of[2.3,5.6,7.9])n.box(o+.35,.2,o+.35,i,r+h,s,Xe,0);for(let h=0;h<4;h++){let l=Me(i,0,s,h*zt);for(let[f,d]of[[.35,1.75],[2.9,2.4],[6,1.6]])for(let p of[-.72,.72])n.a(ms(.72,d,.05),"#39433f",l.clone().multiply(Me(p,r+f,o/2-.02)),7),n.b(new nn(.4,.06,4,8,Math.PI),Xe,l.clone().multiply(Me(p,r+f+d-.36,o/2+.03)),0)}n.box(o+.5,.75,o+.5,i,r+8.1,s,ya,8);for(let h=0;h<4;h++)gs(n,{x:i+Math.sin(h*zt)*(o/2+.25),z:s+Math.cos(h*zt)*(o/2+.25),l:o+.5,r:h*zt},r+8.8,ya,"pointe",.62,.8);for(let h of[-1,1])for(let l of[-1,1])n.a(new cr(.24,1.5,6),ya,Me(i+h*(o/2),r+9.6,s+l*(o/2)),8);n.a(Tt(1.25,1.35,.7,10),Xe,Me(i,r+9,s),0);let a=[];for(let h=0;h<=9;h++){let l=h/9;a.push(Bs(1.3*Math.cos(l*zt)*(1+.12*Math.sin(l*Math.PI)),l*2.5+(l>.85?(l-.85)*2:0)))}n.a(new ar(a,14),ya,Me(i,r+9.3,s),8),n.a(Tt(.05,.05,1.1,5),"#d8b64a",Me(i,r+12.5,s),8);let c=t[6],u=Me(c.x,0,c.z,c.r);for(let h=0;h<5;h++)n.a(bt(3.6,.9-h*.18+2,.34),"#dcd6c8",u.clone().multiply(Me(-1,(.9-h*.18)/2-1,.17+h*.32)),6);Fn.push(Pf);for(let[h,l]of[[-15,-12],[2,-14],[17,-6]])Os.push([h,n.y+4.2,l]);return Object.assign(n,{k:20})}function xM(){let n=new Rn(Lf,Math.PI),e=n.cotes(),t=5.3;n.dalle(-3,3.15,"#e4dfd2",6,1.012),n.dalle(t,.35,Xe,0,1.004),n.dalle(t+.34,.04,"#bdb8ac",6,.98),n.dalle(.15,t-.2,"#f3efe2",7,.86);for(let o of e){let a=Me(o.x,0,o.z,o.r),c=Math.max(1,Math.round(o.l/3.7));o.i===9?(n.a($i(o.l,t,3,{t:.5,type:"ogive",o:.86,haut:.35,fl:.8}),Xe,a.clone().multiply(Me(0,.1,0)),0),n.a($i(o.l,t-.05,3,{t:.5,type:"ogive",o:.8,haut:.55,fl:.8}),bo,a.clone().multiply(Me(0,.1,-.5)),0)):(n.a($i(o.l,t,c,{t:.4,type:"ogive",o:.78,haut:.4}),Xe,a.clone().multiply(Me(0,.1,0)),0),n.a($i(o.l,t-.05,c,{t:.4,type:"ogive",o:.71,haut:.62}),bo,a.clone().multiply(Me(0,.1,-.4)),0),mr(n,o,.15,Xe,.8,.4)),n.a(bt(o.l,.5,.3),Xe,a.clone().multiply(Me(0,t+.6,-.15)),0),gs(n,o,t+.85,Xe,"carre",1.7);for(let h=0;h<c;h++)n.b(Al(1.5,3.1),"#43615c",Me(o.x*.865,0,o.z*.865,o.r).multiply(Me((-o.l/2+(h+.5)*o.l/c)*.86,.15,.02)),2)}let i=e[9];for(let o=0;o<4;o++)n.a(bt(9,2+(.6-o*.15),.36),"#dcd6c8",Me(i.x,0,i.z,i.r).multiply(Me(0,.15-o*.15-(2+(.6-o*.15))/2,.2+o*.34)),6);let[s,r]=n.uv(-82.3-n.x,253-n.z);n.a(Tt(4.5,4.6,1.1,20),Xe,Me(s,t+.9,r),0),n.dome(4.35,s,t+1.4,r,"#dcc47a",.86,8);for(let o=0;o<12;o++)n.b(new nn(4.38,.07,4,10,zt).scale(1,.86,1),"#f4ecd0",Me(s,t+1.4,r,o*Math.PI/6),0);n.a(Tt(.07,.07,1.6,5),"#d8b64a",Me(s,t+5.9,r),8);for(let[o,a]of[[-101.6,288.5],[-65.6,289]]){let[c,u]=n.uv(o-n.x,a-n.z);n.box(2.8,t+1.6,2.8,c,0,u,Xe,0),n.a(Tt(.95,1.15,6.4,10),Xe,Me(c,t+4.6,u),0),n.a(Tt(1.75,1,.7,10),Xe,Me(c,t+7.9,u),0),n.a(Tt(1.72,1.72,.7,10,!0),Xe,Me(c,t+8.5,u),0),n.a(Tt(.75,.75,2.1,10),Xe,Me(c,t+9.2,u),0);for(let h=0;h<5;h++)n.b(Al(.5,1.4),"#4a6a64",Me(c,t+8.5,u,h*Math.PI*.4).multiply(Me(0,0,.72)),7);n.a(Tt(1.05,.8,.35,10),Xe,Me(c,t+10.4,u),0),n.a(new Nn(.95,12,9).scale(1,1.55,1),"#f3ead0",Me(c,t+11.8,u),0),n.a(Tt(.05,.05,1.1,5),"#d8b64a",Me(c,t+13.6,u),8)}Fn.push(Lf);for(let[o,a]of[[-78,226],[-110,268],[-50,268]])Os.push([o,n.y+4.5,a]);return Object.assign(n,{k:21})}function vM(){let n=new Rn(If,Math.PI-.1),e=n.cotes(),t=4.4;n.dalle(-2.5,3.05,"#e6e0d2",0,1.004),n.dalle(t+.5,.3,Xe,0,1.03),n.dalle(.55,t-.05,"#f1ecdd",7,.72);for(let i of e){let s=Me(i.x,0,i.z,i.r);if(i.i===3){n.a($i(i.l+.2,t,4,{t:.4,type:"ogive",o:.8,haut:.45}),Xe,s.clone().multiply(Me(0,.55,.1)),0),mr(n,i,.55,"#efe6c9",.85);for(let o=0;o<=4;o++)n.b(Tt(.2,.24,.3,8),"#d9b765",s.clone().multiply(Me(-i.l/2+o*i.l/4,2.75,.1)),8);n.b(Al(1.5,2.4),"#7a4a34",s.clone().multiply(Me(i.l/8,2.9,-.2)),8)}else{Rl(n,i,.55,t,"#ece6d6");for(let o=-i.l/2+1.6;o<i.l/2-1;o+=2.6)n.b(Al(.9,2),"#33423f",s.clone().multiply(Me(o,1.4,0)),2)}gs(n,i,t+.78,Xe,"pointe",.55,.55)}return n.a(Tt(1.1,1.2,1.6,8),Xe,Me(1.5,t+1.5,1.5),0),n.dome(1.25,1.5,t+2.3,1.5,Xe,1.1),Fn.push(If),n}function yM(){let n=new Rn(Df,-zt-.18),e=n.cotes(),t=6.4,i=n.lo-n.y;n.dalle(i-1.5,-i+1.55,"#cfc8b8",0,1),n.dalle(t,.3,Xe,0,1.006),n.dalle(.05,t-.05,"#e9e3d3",7,.7);for(let a of e){let c=Me(a.x,0,a.z,a.r);if(a.i===1)n.a($i(a.l,3.3,6,{t:.4,type:"ogive",o:.76,haut:.4}),Xe,c.clone().multiply(Me(0,t-3.3,0)),0),Rl(n,a,0,t-3.3,"#e7e2d4"),mr(n,a,t-3.3,bo,.8,.4);else{Rl(n,a,0,t,"#e2dccd");for(let h=-a.l/2+1.8;h<a.l/2-1.2;h+=3.4)n.b(bt(.85,1.7,.08),"#2e3734",c.clone().multiply(Me(h,3.4,.01)),2)}n.a(bt(a.l,.55,.32),bo,c.clone().multiply(Me(0,t+.5,-.16)),0),gs(n,a,t+.75,bo,"pointe",.85,.95)}let[s,r]=n.uv(44.6-n.x,-161-n.z),o=3.1;n.box(o,16.5+1,o,s,-1,r,"#e4dfd1",0);for(let a of[4.2,8.1,12,15.6])n.box(o+.28,.2,o+.28,s,a,r,"#d3cdbd",0);for(let a=0;a<4;a++){let c=Me(s,0,r,a*zt);for(let h of[5.4,9.3,13.1])n.a(ms(.75,1.6,.05),"#2b322f",c.clone().multiply(Me(0,h,o/2-.02)),7);let u={x:s+Math.sin(a*zt)*(o/2+.2),z:r+Math.cos(a*zt)*(o/2+.2),l:o+.4,r:a*zt};n.a(bt(u.l,.7,.25),Xe,Me(u.x,0,u.z,u.r).multiply(Me(0,16.7,-.12)),0),gs(n,u,17,bo,"pointe",.6,.8)}for(let a=0;a<8;a++)n.b(Tt(.09,.09,1.7,5),Xe,Me(s+Math.sin(a*Math.PI/4)*.85,17.3,r+Math.cos(a*Math.PI/4)*.85),0);return n.a(Tt(1.15,1.15,.2,10),Xe,Me(s,18.2,r),0),n.dome(1.05,s,18.3,r,"#d9ddd6",.8),n.a(Tt(.05,.05,.9,5),"#d8b64a",Me(s,19.5,r),8),Fn.push(Df),Os.push([38,n.y+5,-152]),n}function _M(){let n=new Rn(Uf,zt-.24),e=n.w,t=n.d,i=t/2,s=n.lo-n.y-1.2;n.box(e,-s,t,0,s,0,"#d9d4c7",0);let r=e*.06,o=e*.56,a=8.6;n.box(o,a,t-2.2,r,0,-1.1,"#f0ece1",0),n.a($i(o,3,14,{t:.45,o:.68,haut:.5,bas:.55}),Xe,Me(r,a-3,i-.05),0),n.box(o,3,.2,r,a-3,i-1.6,"#cfd6cc",7),n.a(bt(o,a-3,.45),Xe,Me(r,(a-3)/2,i-.28),0),n.box(o+.3,.35,1.8,r,a,i-.9,Xe,0),n.box(o+.3,.18,.3,r,a-3.1,i+.02,Xe,0);for(let d of[-3.6,0,3.6])n.a(ms(2.3,3.9,.08),ya,Me(r+d,.05,i-.05),8);for(let d of[-7,7])n.b(ms(1.3,2.6,.08),"#2b4a40",Me(r+d,1,i-.05),2);xs(n,"BANQUE",4.2,.62,r,a-3.65,i+.04,{fg:"#25302c"}),gs(n,{x:r,z:i,l:o,r:0},a+.3,Xe,"rond",.62);let c=r-o/2-e*.1,u=e*.2;n.box(u,9.4,t-1.2,c,0,-.7,"#f0ece1",0);for(let d of[.1,4.7])n.a($i(u,4.3,3,{t:.5,o:.72,haut:.6,bas:.1}),Xe,Me(c,d,i+.6),0),n.box(u,4.2,.15,c,d,i-.6,"#c7d0c6",7),mr(n,{x:c,z:i+.6,l:u,r:0},d+.1,Xe,.75,.3);n.box(u+.5,.4,t,c,9.3,0,Xe,0),gs(n,{x:c,z:i+.6,l:u,r:0},9.65,Xe,"rond",.62);let h=-e/2+e*.07,l=e*.16;n.box(l,7.2,t-4,h,0,-1.6,"#ece8dc",0);for(let d of[.7,4.1])for(let p of[-1.4,1.4])n.b(ms(1.35,2.4,.08),"#2f6b52",Me(h+p,d,i-3.6),8);let f=e/2-2.9;n.box(4.6,13.2,4.8,f,0,i-2.2,Xe,0);for(let d of[3,6.9,10.4])n.b(ms(1,2.1,.08),"#3a4f49",Me(f,d,i+.2),2),n.b(ms(1,2.1,.08),"#3a4f49",Me(f+2.32,d,i-2.2,zt),2),n.box(5,.22,5.2,f,d-.5,i-2.2,Xe,0);n.box(5.1,.4,5.3,f,13.2,i-2.2,Xe,0);for(let d=0;d<4;d++)gs(n,{x:f+Math.sin(d*zt)*2.5,z:i-2.2+Math.cos(d*zt)*2.6,l:5,r:d*zt},13.6,Xe,"pointe",.7,.8);return n.dome(1.7,f,13.6,i-2.2,Xe,.9),s0(n,o,r,i,.75,"#d2cdc0"),n.box(e-1,.3,t-2,0,a+.1,-1,"#7c9a86",3),Fn.push(Uf),n.bloc(r-o/2,i-1,r+o/2,i+1.4),Os.push([...n.monde(0,i+7),0].reduce((d,p,g)=>g===2?[d[0],n.y+5,d[1]]:[...d,p],[])),n}function MM(){let n=new Rn(Nf,-zt+.1),e=n.w,t=10.6,i=n.cotes(),s=n.lo-n.y-1.5;n.dalle(s,-s+.1,"#4b4744",1,1),n.dalle(.1,t-.3,"#e9b95c",0,.93),n.dalle(t-.2,.5,Xe,0,1.02);for(let a of i){if(a.l<2.2)continue;let c=Me(a.x,0,a.z,a.r),u=Math.max(1,Math.round(a.l/3.1));n.a($i(a.l+.1,t-.2,u,{t:.4,o:.82,haut:.55}),Xe,c.clone().multiply(Me(0,.1,0)),0);for(let h of[1.3,4.7])n.a(bt(a.l*.93,1.75,.1),"#416a86",Me(a.x*.95,0,a.z*.95,a.r).multiply(Me(0,h+.9,0)),2);n.a(bt(a.l*.93,2.2,.1),"#e6e1d3",Me(a.x*.95,0,a.z*.95,a.r).multiply(Me(0,8.6,.02)),0)}let[r,o]=[0,n.d/2-1.5];n.box(9,.35,5,r,3.6,o+2,Xe,0);for(let a of[-4,-1.4,1.4,4])n.box(.5,3.6,.5,r+a,0,o+4.1,Xe,0);return n.box(9.2,.8,.25,r,3.9,o+4.5,Xe,0),xs(n,"BANQUE CENTRALE DES COMORES",8,.5,r,4.3,o+4.64,{fg:"#22423a"}),s0(n,9,r,o+4.3,Math.max(.6,-n.g(r,o+6)),"#dcd8cc"),Fn.push(Nf),n.bloc(r-4.5,o,r+4.5,o+5),n}function bM(){let n=new Rn(zf,Math.PI+.15,{}),e=n.w,t=n.d,i=t/2,s=3.4,r=n.lo-n.y-1;n.box(e,-r+s,t,0,r,0,"#ece8de",0),n.box(e-1.4,3.5,t-3.6,0,s,-1.1,"#d8d2c4",0),n.box(e+1,.55,t+1,0,s+3.6,0,"#e6e2d6",6),n.box(e+1.3,.18,t+1.3,0,s+4.15,0,"#8f8b82",6);for(let u=-e*.12;u<e/2-.6;u+=.42)n.b(bt(.12,3.3,.55),"#6b2f28",Me(u,s+1.7,i-2.7,.5),8);n.box(e*.62,3.3,.1,e*.19,s,i-3.05,"#3a2320",2),n.box(.35,3.5,t-3,-e/2+.35,s,-1,"#8a3a30",0);let o=-e*.27;n.box(e,.25,2.6,0,s-.2,i-1.2,"#d9d4c8",6);for(let u of[.5,.95])n.box(e*.62,.09,.08,e*.19,s+u,i-.05,"#9c4a3e",8);for(let u=-e*.1;u<e/2;u+=1.6)n.b(bt(.08,1,.08),"#9c4a3e",Me(u,s+.5,i-.05),8);n.box(5.4,.4,4.6,o,s+3.2,i+1.2,Xe,0);for(let u of[-2.3,2.3])n.box(.35,3.2,.35,o+u,s,i+.2,Xe,0);xs(n,["\u062F\u0627\u0631 \u0627\u0644\u0642\u0636\u0627\u0621 \u0628\u0645\u0648\u0631\u0648\u0646\u064A","PALAIS DE JUSTICE"],4.8,1.15,o,s+4.25,i+3.5,{fg:"#1c4a37",bg:"#f4f2ea"});let a=s-n.g(o,i+5),c=Math.round(a/.18);for(let u=0;u<c;u++)n.box(4.6,.22,.36,o,s-.2-u*a/c,i+.3+u*.33,"#cfcabd",6);for(let u of[-2.45,2.45]){let h=Math.hypot(c*.33,a);n.a(bt(.3,.75,h),Xe,Me(o+u,s-a/2+.1,i+.3+c*.165,0,Math.atan2(a,c*.33)),0)}for(let u=-e*.05;u<e/2-1;u+=2.7)n.b(bt(1.3,.9,.08),"#2c3638",Me(u,1.9,i+.01),2);return n.a(Tt(.05,.05,5,5),"#c9c9c4",Me(o+3,s+6.6,i),8),kf(n,o+3,s+8.5,i,1.9),Fn.push(zf),n.bloc(o-2.4,i-.5,o+2.4,i+.3+c*.33),n}function EM(){let n=new Rn(Ff,-zt+.46),e=n.w,t=n.d,i=t/2,s=3.7,r=n.lo-n.y-1;n.box(e,-r+s,t,0,r,0,"#eae6da",0),n.box(e-4.4,3.3,t-4.6,0,s,0,"#efe9da",7),n.box(e+.3,.25,t+.3,0,s-.05,0,"#dcd7ca",0);for(let[p,g,x]of[[0,e,i],[Math.PI,e,i],[zt,t,e/2],[-zt,t,e/2]]){let m=Me(0,0,0,p),_={x:Math.sin(p)*x,z:Math.cos(p)*x,l:g,r:p};mr(n,_,s+.2,Xe,.85,.3);for(let y=-g/2+.25;y<=g/2;y+=(g-.5)/Math.round(g/3.1))n.a(Tt(.13,.16,2.6,7),Xe,m.clone().multiply(Me(y,s+2.1,x-.25)),0);for(let y=-g/2+2.6;y<g/2-1.5;y+=3.6)n.b(bt(1.1,1.5,.08),"#333f42",m.clone().multiply(Me(y,1.9,x)),2),n.b(bt(1.1,.07,.12),Xe,m.clone().multiply(Me(y,1.9,x)),0),g>20&&n.b(bt(1.1,2.3,.08),"#6a4a30",m.clone().multiply(Me(y,s+1.3,x-2.28)),8)}let o=new st,a=e/2+1.1,c=i+1.1,u=s+3.35,h=u+2.7,l=e/2-i,f=[[-a,u,c],[a,u,c],[a,u,-c],[-a,u,-c],[-l,h,0],[l,h,0]],d=[[0,1,5],[0,5,4],[1,2,5],[2,3,4],[2,4,5],[3,0,4]];return o.setAttribute("position",new Oe(d.flat().flatMap(p=>f[p]),3)),o.computeVertexNormals(),n.a(o,"#8f8a80",Me(0,0,0),3),n.box(e+2.2,.12,t+2.2,0,u-.12,0,"#5a5148",8),xs(n,"MUS\xC9E NATIONAL DES COMORES",6.5,.55,0,3.05,i+.05,{fg:"#26322f",bg:"#f1eee3"}),Fn.push(Ff),n}function wM(){let n=new Rn(Bf,-zt+.13),e=n.w,t=n.d,i=t/2,s=n.lo-n.y-1.5,r=11.2,o="#cbbfa8";n.box(e,-s+.1,t,0,s,0,"#a9a294",6),n.box(e,r,15,0,0,i-8.6,o,6);for(let u of[-e/2+9,0,e/2-9])n.box(u?18:22,r-2.4,t-15,u,0,-7.5,o,6);n.box(e-16,r-3.4,9,0,0,-i+4.5,o,6),n.box(e+1.2,.7,17,0,r,i-8.2,"#dcd2bd",6);let a=16,c=e/a;for(let u=0;u<a;u++){let h=-e/2+(u+.5)*c,l=c*.33;n.a(Sl([[-l,.5],[-l*.72,0],[l*.72,0],[l,.5],[l,4.6],[l*.72,5.2],[-l*.72,5.2],[-l,4.6]],.12),"#44648f",Me(h,5,i-1.1),2);for(let f of[-1,1])n.box(.42,6.5,1,h+f*c*.41,4.4,i-.75,"#ddd3bf",6);n.b(bt(l*2,.09,.1),"#e7e0cf",Me(h,7.4,i-.98),0),n.b(bt(.09,5.1,.1),"#e7e0cf",Me(h,7.6,i-.98),0)}n.box(e,.55,1.6,0,4,i-.6,"#ddd3bf",6);for(let u=0;u<=a;u++)n.box(.6,4.1,.6,-e/2+.3+u*(e-.6)/a,0,i-.7,"#d3c8b2",6);n.box(e-1,3.6,.12,0,.1,i-1.05,"#33505a",2);for(let u=0;u<7;u++)n.box(e*.62,1.5+-.15*u+1.5,.42,0,-3,i+.2+u*.4,"#b9b2a4",6);xs(n,["\u0642\u0635\u0631 \u0627\u0644\u0634\u0639\u0628","PALAIS DU PEUPLE"],13,2,0,r+1.5,i+.5,{fg:"#17553c",bg:"#eee7d6"});for(let u of[-9,0,9]){let h=n.g(u,i+9);n.a(Tt(.06,.09,11,6),"#d4d6d6",Me(u,h+5.5,i+9),8),kf(n,u,h+9.9,i+9,2.6)}Fn.push(Bf),n.bloc(-e*.31,i-.5,e*.31,i+2.8);for(let u of[-30,0,30]){let[h,l]=n.monde(u,i+8);Os.push([h,n.y+6,l])}return n}function TM(){let n=new Rn(Tl,.32),e=n.w,t=n.d,i=t/2,s=n.lo-n.y-1.5,r=24;n.box(e,-s+.05,t,0,s,0,"#8f8d88",6);let o=6;for(let[d,p,g,x]of[[-e*.33,e*.27,2,t*.72],[e*.33,e*.27,2,t*.72],[0,e*.3,-6,t*.5]]){n.box(p,r,x,d,0,g,"#3f6d96",2);for(let m=0;m<7;m++)n.box(p+.5,.32,x+.5,d,m*4,g,"#cfd6dc",6);if(d)for(let m of[-1,1]){let _=m===Math.sign(d),y=_?p*.34:p*.16;n.box(y,r,.5,d+m*(p/2-y/2),0,g+x/2+.35,"#ffffff",5),_&&n.box(.5,r,x*.6,d+m*(p/2+.3),0,g+x*.2,"#ffffff",5)}}n.box(e*.36,5,t*.62,0,0,-1,"#b9c2c8",6);let a=new vi,c=30,u=d=>Math.sin(d*Math.PI*2.35+.5)*2.3;for(let d=0;d<=c;d++)d?a.lineTo((d/c-.5)*(e+7),u(d/c)):a.moveTo(-(e+7)/2,u(0));for(let d=c;d>=0;d--)a.lineTo((d/c-.5)*(e+7),u(d/c)+.75);a.closePath();let h=new Li(a,{depth:t*.86,bevelEnabled:!1});n.a(h,"#c8431f",Me(0,r+2.4,-t*.4),8);let l=new vi;for(let d=0;d<=c;d++)d?l.lineTo((d/c-.5)*(e+7.6),u(d/c)+.76):l.moveTo(-(e+7.6)/2,u(0)+.76);for(let d=c;d>=0;d--)l.lineTo((d/c-.5)*(e+7.6),u(d/c)+1.25);l.closePath(),n.a(new Li(l,{depth:t*.88,bevelEnabled:!1}),"#d9dcdc",Me(0,r+2.4,-t*.41),6);for(let d of[-e*.44,-e*.22,e*.22,e*.44])for(let p of[-8,i*.62])n.box(.7,3.2,.7,d,r-.2,p,"#d0d4d6",6);let f=-e*.33;n.box(e*.3,1.5,13,f,o,i-2,"#dfe3e5",6),n.box(e*.3,.12,13,f,o-.13,i-2,"#7d8a92",8);for(let d of[-9,9])for(let p of[-1,1])n.a(Tt(.32,.42,o+.8,8),"#c9ced1",Me(f+d+p*1.5,o/2,i+2.4,0,0,-p*.42),6);return xs(n,"URGENCES",10,1.2,f,o+.75,i+4.56,{fg:"#f4f8fb",bg:"#2a4f86"}),xs(n,"H\xD4PITAL EL MAAROUF",17,1.5,e*0,6.2,i*.55,{fg:"#ffffff",bg:"#23508c"}),Fn.push(Tl),n}function SM(){let n=new Rn(Qm,-.32,{y:0}),e=Zt(31),t=n.w-20,i=-n.w/2+1,s=n.d-1,r=12,o=11,a=t/r,c=s/o,u=(v,E)=>De(...n.monde(v,E)),h=[];for(let v=0;v<r;v+=3){let E=-1e9;for(let M=0;M<=3;M++)for(let R=0;R<=6;R++)E=Math.max(E,u(i+(v+M)*a,-s/2+R*s/6));h.push(E+4.7)}let l=v=>h[Re(v/3|0,0,3)],f="#b3aea3";for(let v=0;v<r;v++)for(let E=0;E<o;E++){let M=i+(v+.5)*a,R=-s/2+(E+.5)*c;v>2&&v<7&&E>4&&E<9||e()<.05||n.box(a-.4,.14,c-.4,M,l(v)+.46,R,e()<.2?"#96928a":f,6)}for(let v=0;v<=r;v++){let E=Math.max(l(v),l(Math.max(0,v-1)));n.box(.42,.8,s,i+v*a,l(Math.min(r-1,v)),0,"#a29d92",6),v%3===0&&v&&n.box(.4,Math.abs(l(Math.min(r-1,v))-l(v-1))+.8,s,i+v*a,Math.min(l(Math.min(r-1,v)),l(v-1)),0,"#a29d92",6)}for(let v=0;v<=o;v++)for(let E=0;E<4;E++)n.box(a*3,.8,.42,i+(E*3+1.5)*a,h[E],-s/2+v*c,"#a29d92",6);for(let v=0;v<=r;v+=2)for(let E=0;E<=o;E+=2){let M=i+v*a,R=-s/2+E*c,I=u(M,R),w=l(Math.min(r-1,v));n.a(Tt(.3,.34,w-I+.8,10),"#c9c4b8",Me(M,(w+I-.8)/2,R),0),n.bloc(M-.3,R-.3,M+.3,R+.3)}for(let v=1;v<r;v+=2)for(let E=1;E<o;E+=2){if(e()<.25||v>2&&v<7&&E>4&&E<9)continue;let M=i+(v+0)*a+a,R=-s/2+E*c+c*.5,I=u(M,R);n.box(3.6,1.25,1.15,M,I-.4,R,"#d9d6cc",0),n.box(3.8,.09,1.35,M,I+.85,R,"#eceae2",8);for(let w=0;w<9;w++){let b=["#d8432f","#e79a2b","#f0cf3a","#6da23a","#8a4a2a","#c7b98a","#3f7d3a"][e()*7|0];n.b(new an(.13+e()*.09,0),b,Me(M-1.6+w*.4,I+1.02,R+(e()-.5)*.7),0)}n.bloc(M-1.8,R-.6,M+1.8,R+.6)}let d=n.w/2-9.2,p=17,g=Math.max(u(d,-s/2),u(d,s/2),u(d+8,0))+.2,x=Math.min(u(d-8,-s/2),u(d-8,s/2))-1;n.box(p-3,g-x+7,s-2,d-1.4,x,0,"#ece6d6",0),n.box(p,.3,s-1,d,g+3.3,0,"#e6e0d0",0);let m={x:d+p/2,z:0,l:s-1,r:zt},_=n.B;mr(n,m,g+3.6,"#f0ebdd",.9,.36);for(let v=-s/2+1;v<s/2;v+=3.7)n.box(.35,g-x+3.4,.35,d+p/2-.3,x,v,"#ece6d6",0),n.box(.3,3,.3,d+p/2-.3,g+3.6,v,"#ece6d6",0),n.b(bt(.1,2.6,2.6),v%2>0?"#8f3a30":"#3f6f86",Me(d+p/2-2.88,g+1.35,v+1.8),8),n.b(bt(.1,1.9,1.3),"#5b4632",Me(d+p/2-2.88,g+4.7,v+1.8),8);n.a(bt(p+1.4,.12,s+.6),"#dfe1df",Me(d,g+7.1,0,0,0,-.05),3),xs(n,"MARCH\xC9 VOLO-VOLO",9,1,d+p/2+.02,g+3.05,0,{ry:zt,fg:"#fff6de",bg:"#1f6a4d"}),n.bloc(d-p/2+.1,-s/2+1,d+p/2-2.8,s/2-1);let y=[];for(let[v,E]of[[i,-s/2],[i+t,-s/2],[i+t,s/2],[i,s/2]])y.push(...n.monde(v,E));wl(y,"#a8a398",El.beton,.1),n.halle=y;for(let v of[.25,.75])for(let E of[-.25,.25]){let[M,R]=n.monde(i+t*v,s*E);Os.push([M,l(v*12)-.35,R])}return n}function AM(){let n=new Rn([-2087,4381,-2062,4371.5,-2058,4384,-2083,4392],.36),e=25,t=12,i=t/2-1,s=Zt(8),r="#4d4844",o=n.lo-n.y-1.5,a=(c,u,h,l,f,d,p=0)=>{let g=Math.hypot(h-c,l-u),x=Math.atan2(-(l-u),h-c),m=Math.ceil(g/1.05);for(let _=0;_<m;_++){let y=(_+.5)/m,v=Ge(f,d,y)+(s()-.5)*.75,E=Ge(c,h,y),M=Ge(u,l,y);p&&_%3===1?(n.box(g/m+.03,1.5-o,.62,E,o,M,r,1,x),n.box(g/m+.03,Math.max(.3,v-3),.62,E,3,M,r,1,x)):n.box(g/m+.03,v-o,.62,E,o,M,r,1,x)}};n.box(e,-o+.9,t,0,o,0,"#57514b",1),a(-e/2,i,-1.8,i,4.6,4.2,1),a(1.8,i,e/2,i,4.2,5.6,1),a(-e/2,i,-e/2,-t/2,5.4,3),a(e/2,i,e/2,-t/2,6.2,4.4,1),a(-e/2,-t/2,2,-t/2,3,1.8),a(5,-t/2,e/2,-t/2,2,4.4),a(-3.5,i,-3.5,-t/2,3.8,1.4),n.a(Sl([[-1.9,0],[-.75,0],[-.75,3.6],[.75,3.6],[.75,0],[1.9,0],[1.9,5.6],[1.55,6.3],[1.1,5.7],[0,7.3],[-1.1,5.7],[-1.55,6.3],[-1.9,5.6]],.95),"#55504a",Me(0,.8,i-.45),1);for(let c of[-e/2,e/2])n.a(Sl([[-.7,0],[.7,0],[.7,1.2],[0,2.6],[-.7,1.2]],.62),r,Me(c,c<0?5:5.9,i-.3),1);for(let c of[-1,1])for(let u=0;u<7;u++){let h=.95-u*.16;n.box(.5,h-o,2,c*(1.7+u*.48),o,i+1.6,"#6b655c",1)}n.box(2.6,.95-o,2,0,o,i+1.6,"#6b655c",1);for(let c of[-1,1])n.a(bt(3.7,.8,.35),"#5d574f",Me(c*3,.75,i+2.65,0,0,-c*.32),1);return Fn.push(n.rect(-e/2,-t/2,e/2,i+2.7)),n}function RM(){let n=new Rn([36,-4,47,-4,47,7,36,7],0,{y:0}),e=0,t=0;n.x=41.6,n.z=1.7;let i=-1e9;for(let p=0;p<6.3;p+=.7)i=Math.max(i,De(41.6+Math.cos(p)*6,1.7+Math.sin(p)*6));n.lo=i-1,n.y=i,n.B=Me(41.6,i,1.7,0),n.a(Tt(7.6,7.8,2.2,20),"#94604c",Me(0,-.95,0),4),n.a(Tt(5.1,5.3,1.4,5),"#e9e5da",Me(0,.3,0,.3),0),n.a(Tt(4.6,4.6,.06,5),"#3b7f93",Me(0,1,0,.3),9);let s=new vi;for(let p=0;p<10;p++){let g=p%2?1.65:4.1,x=p*Math.PI/5+zt;p?s.lineTo(Math.cos(x)*g,Math.sin(x)*g):s.moveTo(Math.cos(x)*g,Math.sin(x)*g)}s.closePath(),n.a(new Li(s,{depth:.4,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:1}),"#3f8fdc",Me(0,1.75,0,-.5,-1.22),8),n.a(Tt(1.5,2.1,1.5,5),"#e9e5da",Me(0,1,0,.3),0),n.a(Tt(.06,.09,9,6),"#d6d8d8",Me(0,5,-6.2),8),kf(n,0,8.6,-6.2,2.2);let r=(p,g,x,m=10)=>{let _=[];for(let y=0;y<m;y++)_.push(p+Math.cos(y/m*6.283)*x,g+Math.sin(y/m*6.283)*x);return _};Fn.push(r(41.6,1.7,7.5));{let m=new Rn([-135.4,129.4,-117.4,129.4,-117.4,147.4,-135.4,147.4],0);m.x=-126.4,m.z=138.4;let _=De(-126.4,138.4);m.y=_,m.B=Me(-126.4,_,138.4),wl(r(-126.4,138.4,9.2+1,28),"#94604c",El.pave,.14);let y=E=>De(-126.4+Math.sin(E)*5.6,138.4+Math.cos(E)*5.6)-_,v=Zt(5);for(let E=0;E<8;E++){let M=E*Math.PI/4;m.a(bt(1.7,1.42,4.6),"#e4dfd2",Me(Math.sin(M)*5.6,y(M)-.2,Math.cos(M)*5.6,M),0),m.a(bt(1.4,1.5,4.3),"#4f7f38",Me(Math.sin(M)*5.6,y(M)-.14,Math.cos(M)*5.6,M),0);for(let R=0;R<11;R++)m.b(new an(.17+v()*.12,0),["#e2466a","#f2c23c","#f4f1ea","#d8522d"][v()*4|0],Me(Math.sin(M)*(3.7+R*.38)+(v()-.5)*.9*Math.cos(M),y(M)+.7,Math.cos(M)*(3.7+R*.38)-(v()-.5)*.9*Math.sin(M)),0)}m.a(Tt(1.9,2.1,2,14),"#e9e5da",Me(0,-.05,0),0),m.a(Tt(1.7,1.7,.05,14),"#3b7f93",Me(0,.96,0),9),m.a(Tt(.25,.4,2.4,8),"#e9e5da",Me(0,1.5,0),0),m.a(Tt(.95,.3,.35,12),"#e9e5da",Me(0,2.6,0),0),Fn.push(r(-126.4,138.4,9.2)),l0(m)}let o=Math.max(De(16.5,21.5),De(34.6,20.8))-i,a=(p,g)=>[p-41.6,g-1.7],[c,u]=a(16.6,21.6),[h,l]=a(34.4,20.9),f=Math.hypot(h-c,l-u),d=Math.atan2(-(l-u),h-c);for(let[p,g]of[[c,u],[h,l]])n.a(Tt(.11,.13,5.6,8),"#2b2d2f",Me(p,o+2.3,g),8),Fn.push(r(p+41.6,g+1.7,.2,5));n.a(bt(f,1.25,.14),"#e8e4d6",Me((c+h)/2,o+4.7,(u+l)/2,d),8);for(let p of[0,Math.PI])xs(n,["\u0645\u0631\u062D\u0628\u0627 \u0628\u0643\u0645 \u0641\u064A \u0633\u0627\u062D\u0629 \u0628\u062F\u062C\u0646\u0627\u0646\u064A","BIENVENUE \xC0 LA PLACE BADJANANI"],11,1.1,(c+h)/2+Math.sin(d+p)*.09,o+4.7,(u+l)/2+Math.cos(d+p)*.09,{ry:d+p,fg:"#2b3a33",bg:"#f2efe4"});return wl(dM,"#b9b4a4",El.pave,.12),wl(r(41.6,1.7,10.2,20),"#94604c",El.pave,.14),Os.push([25,De(25,36)+5.2,36]),n}function kf(n,e,t,i,s){r0.push({m:n.B.clone().multiply(Me(e+s*.85,t,i)),h:s})}function wl(n,e,t,i){Fs||(Fs=new nt);let s=[];for(let a=0;a<n.length;a+=2)s.push(Bs(n[a],n[a+1]));let r=new Qe(e),o=(a,c,u,h)=>{let l=a.distanceTo(c),f=c.distanceTo(u),d=u.distanceTo(a),p=Math.max(l,f,d);if(p>3.5&&h<9){if(p===l){let x=a.clone().lerp(c,.5);o(a,x,u,h+1),o(x,c,u,h+1)}else if(p===f){let x=c.clone().lerp(u,.5);o(a,c,x,h+1),o(a,x,u,h+1)}else{let x=a.clone().lerp(u,.5);o(a,c,x,h+1),o(x,c,u,h+1)}return}let g=(c.y-a.y)*(u.x-a.x)-(c.x-a.x)*(u.y-a.y)<0?[a,u,c]:[a,c,u];for(let x of g)Fs.p.push(x.x,De(x.x,x.y)+i,x.y),Fs.n.push(0,1,0),Fs.c.push(r.r,r.g,r.b),Fs.u.push(t,De(x.x,x.y))};for(let a of gi.triangulateShape(s,[]))o(s[a[0]],s[a[1]],s[a[2]],0)}function l0(n){for(let[e,t]of[[n.K,0],[n.D,1]]){if(!e.p.length)continue;let i=e.geo();i.computeBoundingSphere();let s=new je(i,a0.monu);s.castShadow=!t,s.receiveShadow=!0,s.matrixAutoUpdate=!1,s.userData.det=t,o0.add(s),c0.push(s)}return n}function*u0(n,e,t,i,s){o0=n,a0=e,c0=t;for(let[_,y]of Object.entries({ancienne:gM,grande:xM,badjanani:vM,salmata:yM,banqueFrance:_M,banqueCentrale:MM,justice:bM,musee:EM,palaisPeuple:wM,hopital:TM,volo:SM,kavhiridjewo:AM,places:RM})){let v=l0(y());v.cx=v.x,v.cz=v.z,v.p=v.poly,Ni[_]=v,v.k&&s.push(v),yield _}for(let _ of Fn){_.monu=!0;let y=Of(_);i.add(_,y[0],y[1],y[2],y[3]),(y[2]-y[0])*(y[3]-y[1])>30&&rl(_)}{let _=Ni.volo.halle,y=Of(_);for(let v=y[0];v<y[2];v+=3)for(let E=y[1];E<y[3];E+=3)Xi(_,v,E)&&sl(v,E,1,4)}if(Fs){let _=new je(Fs.geo(),e.monuSol);_.receiveShadow=!0,_.renderOrder=-2,_.matrixAutoUpdate=!1,n.add(_)}let r=document.createElement("canvas");r.width=1024,r.height=2048;let o=r.getContext("2d"),a=[],c=[],u=[],h=[],l=0,f=new W,d=new W,p=(_,y,v,E,M,R,I,w=0)=>{let b=w?8:1,C=a.length/3;f.set(0,0,1).transformDirection(_);for(let H=0;H<=b;H++)for(let Z of[-1,1]){let J=H/b,N=w?Math.sin(J*7)*w*J:0;d.set((J-.5)*y,Z*v/2-(w?J*J*.12*v:0),N).applyMatrix4(_),a.push(d.x,d.y,d.z),c.push(E+(R-E)*J,Z<0?M:I),u.push(f.x,f.y+.15,f.z)}for(let H=0;H<b;H++){let Z=C+H*2;h.push(Z,Z+2,Z+1,Z+1,Z+2,Z+3)}};for(let _ of i0){let y=Math.min(1020/_.w,150/_.h),v=_.w*y,E=_.h*y;_.bg&&(o.fillStyle=_.bg,o.fillRect(0,l,v,E)),o.fillStyle=_.fg,o.textAlign="center",o.textBaseline="middle";let M=E/_.t.length;_.t.forEach((R,I)=>{let w=M*.8;o.font=`700 ${w}px "Segoe UI",Tahoma,Arial,sans-serif`;let b=o.measureText(R).width;b>v*.95&&(w*=v*.95/b,o.font=`700 ${w}px "Segoe UI",Tahoma,Arial,sans-serif`),o.fillText(R,v/2,l+M*(I+.54))}),p(_.m,_.w,_.h,1/1024,1-(l+E-1)/2048,(v-1)/1024,1-(l+1)/2048),l+=Math.ceil(E)+6}{l=1864,["#ffc61e","#ffffff","#ce1126","#3a75c4"].forEach((v,E)=>{o.fillStyle=v,o.fillRect(0,l+E*180/4,300,180/4+1)}),o.fillStyle="#3d8e33",o.beginPath(),o.moveTo(0,l),o.lineTo(300*.5,l+180/2),o.lineTo(0,l+180),o.fill(),o.fillStyle="#fff",o.beginPath(),o.arc(44,l+180/2,33,0,7),o.fill(),o.fillStyle="#3d8e33",o.beginPath(),o.arc(58,l+180/2,31,0,7),o.fill(),o.fillStyle="#fff";for(let v=0;v<4;v++){o.beginPath();for(let E=0;E<10;E++){let M=E%2?2.8:7,R=E*Math.PI/5-zt;o.lineTo(62+Math.cos(R)*M,l+180/2-22.5+v*15+Math.sin(R)*M)}o.fill()}for(let v of r0)p(v.m,v.h*1.67,v.h,0,1-(l+180)/2048,300/1024,1-l/2048,.22)}let g=new st;g.setAttribute("position",new Oe(a,3)),g.setAttribute("uv",new Oe(c,2)),g.setAttribute("normal",new Oe(u,3)),g.setIndex(h);let x=new oi(r);x.colorSpace=yt,x.anisotropy=8;let m=new je(g,e.ecrit(x));m.matrixAutoUpdate=!1,n.add(m),yield"textes"}var El,zt,Bs,bt,Tt,Me,Xe,ya,bo,Pf,If,Lf,Df,Uf,Nf,zf,Ff,Bf,Tl,Qm,dM,pM,e0,Of,mM,t0,Rn,Fn,i0,Os,Fs,Al,ms,r0,o0,a0,c0,Ni,h0,Vf=_n(()=>{jn();ui();bl();El={enduit:0,lave:1,vitre:2,tole:3,pave:4,panneau:5,beton:6,interieur:7,laque:8,eau:9},zt=Math.PI/2,Bs=(n,e)=>new Ae(n,e),bt=(n,e,t)=>new Mt(n,e,t),Tt=(n,e,t,i=8,s=!1)=>new Yt(n,e,t,i,1,s),Me=(n,e,t,i=0,s=0,r=0)=>new tt().compose(new W(n,e,t),new tn().setFromEuler(new on(s,i,r,"YXZ")),new W(1,1,1)),Xe="#f6f3ea",ya="#1f7a55",bo="#6fc9b8",Pf=[-17.5,2,-13.2,-5.4,-7.4,-8.6,1,-8.8,9,-6,13.4,-1.6,15.8,6,16.3,15.4,8.8,15.8,-13.6,4.3],If=[22.5,62,11.5,62.1,13.6,52.8,14.1,50.8,22.9,51.7],Lf=[-88.2,235.1,-100.4,245.6,-103.7,288.3,-108.9,295.5,-88.7,291.2,-78.8,290.9,-79.1,297.3,-61.5,292.3,-58.3,249,-68.2,234.5],Df=[67,-137.1,45.6,-140.3,41.1,-163.1,46.9,-165.1,52.1,-165.7,57.2,-163.9,56.7,-155.2,67.9,-154.1,67.7,-150.8,64.3,-147.3],Uf=[360,20.4,375.4,24.3,369.4,47.5,366.3,46.7,364.3,54.3,360.4,53.5,351.1,50.8,352.1,46.8,349,46,349.8,43.2,345.6,42.1,350.3,24.2],Nf=[409.8,137.6,404,135.2,398.3,127.1,395.6,118.7,398.6,105.9,395.3,104.9,401.1,83.2,417.1,86.9,412.2,107,414,111.9,416.5,114,414.7,126.2],zf=[376.6,-222.8,374,-216.2,349.5,-220,351.3,-234.9,376.9,-231.1],Ff=[421.5,-78,434,-84.5,458.5,-33.5,446.5,-27.5],Bf=[-534.1,1563.4,-545.6,1654.2,-593.1,1650.1,-580.7,1552.7],Tl=[333.2,-1013.6,215.5,-1052.6,196.4,-996.1,314,-956.8],Qm=[444.9,-1307.7,461.4,-1370.2,539.6,-1344.5,517.6,-1283.9],dM=[16.8,22.9,34.2,22.2,36.1,47.3,23.2,51.4,14.9,49.6],pM=[Pf,If,Lf,Df,Uf,Nf,zf,Ff,Bf,Tl,Qm],e0=n=>{let e=0,t=0;for(let i=0;i<n.length;i+=2)e+=n[i],t+=n[i+1];return[e*2/n.length,t*2/n.length]},Of=n=>{let e=1e9,t=1e9,i=-1e9,s=-1e9;for(let r=0;r<n.length;r+=2)e=Math.min(e,n[r]),i=Math.max(i,n[r]),t=Math.min(t,n[r+1]),s=Math.max(s,n[r+1]);return[e,t,i,s]},mM=(n,e)=>{let[t,i]=e0(n);return n.map((s,r)=>r%2?i+(s-i)*e:t+(s-t)*e)},t0=new Kn(64);for(let n of pM){let e=n===Tl?mM(n,1.16):n;t0.add(e,...Of(e))}Rn=class{constructor(e,t,i={}){this.poly=e,this.K=new nt,this.D=new nt;let[s,r]=i.c||e0(e),o=this.f=t;this.C=Math.cos(o),this.S=Math.sin(o);let a=1e9,c=1e9,u=-1e9,h=-1e9,l=1e9,f=-1e9;for(let g=0;g<e.length;g+=2){let[x,m]=this.uv(e[g]-s,e[g+1]-r);a=Math.min(a,x),u=Math.max(u,x),c=Math.min(c,m),h=Math.max(h,m);let _=De(e[g],e[g+1]);l=Math.min(l,_),f=Math.max(f,_)}let d=(a+u)/2,p=(c+h)/2;this.x=s+d*this.C+p*this.S,this.z=r-d*this.S+p*this.C,this.w=u-a,this.d=h-c,this.lo=l,this.hi=f,this.y=i.y??f+.25,this.B=Me(this.x,this.y,this.z,o)}uv(e,t){return[e*this.C-t*this.S,e*this.S+t*this.C]}monde(e,t){return[this.x+e*this.C+t*this.S,this.z-e*this.S+t*this.C]}g(e,t){return De(...this.monde(e,t))-this.y}put(e,t,i,s,r=0){let o=e.u.length;e.add(t,i,this.B.clone().multiply(s));for(let a=o;a<e.u.length;a+=2)e.u[a]=r,e.u[a+1]=this.lo;return this}a(e,t,i,s){return this.put(this.K,e,t,i,s)}b(e,t,i,s){return this.put(this.D,e,t,i,s)}box(e,t,i,s,r,o,a,c,u=0){return this.a(bt(e,t,i),a,Me(s,r+t/2,o,u),c)}det(e,t,i,s,r,o,a,c,u=0){return this.b(bt(e,t,i),a,Me(s,r+t/2,o,u),c)}bloc(e,t,i,s){let r=[];for(let[o,a]of[[e,t],[i,t],[i,s],[e,s]])r.push(...this.monde(o,a));Fn.push(r)}dome(e,t,i,s,r,o=1.1,a=0){return this.a(new Nn(e,18,8,0,7,0,zt).scale(1,o,1),r,Me(t,i,s),a)}cotes(e=this.poly){let t=[],i=e.length/2,s=0;for(let r=0;r<i;r++){let o=(r+1)%i;s+=e[r*2]*e[o*2+1]-e[o*2]*e[r*2+1]}for(let r=0;r<i;r++){let o=(r+1)%i,[a,c]=this.uv(e[r*2]-this.x,e[r*2+1]-this.z),[u,h]=this.uv(e[o*2]-this.x,e[o*2+1]-this.z),l=Math.hypot(u-a,h-c),f=s>0?1:-1;t.push({x:(a+u)/2,z:(c+h)/2,l,r:Math.atan2((h-c)/l*f,-(u-a)/l*f),i:r})}return t}dalle(e,t,i,s,r=1,o=this.K){let a=new vi,c=[];for(let h=0;h<this.poly.length;h+=2){let[l,f]=this.uv(this.poly[h]-this.x,this.poly[h+1]-this.z);c.push(Bs(l*r,-f*r))}a.setFromPoints(c);let u=new Li(a,{depth:t,bevelEnabled:!1});return u.rotateX(-zt),this.put(o,u,i,Me(0,e,0),s)}},Fn=[],i0=[],Os=[],Fs=null;Al=(n,e,t=.06)=>{let i=n/2,s=new vi;return s.moveTo(-i,0),s.lineTo(i,0),s.lineTo(i,e-i*1.35),s.quadraticCurveTo(i*.96,e-i*.5,0,e),s.quadraticCurveTo(-i*.96,e-i*.5,-i,e-i*1.35),s.closePath(),new Li(s,{depth:t,bevelEnabled:!1,curveSegments:4})},ms=(n,e,t=.06)=>{let i=n/2,s=new vi;return s.moveTo(-i,0),s.lineTo(i,0),s.lineTo(i,e-i),s.absarc(0,e-i,i,0,Math.PI,!1),s.closePath(),new Li(s,{depth:t,bevelEnabled:!1,curveSegments:8})};Rn.prototype.rect=function(n,e,t,i){let s=[];for(let[r,o]of[[n,e],[t,e],[t,i],[n,i]])s.push(...this.monde(r,o));return s};r0=[];o0=null,a0=null,c0=null;Ni={};h0=Os});function qf(n=!0){sn.noise.value=sn.noise.value||Um();let e=n?la:yi,t=c=>n?{...c,roughness:1,metalness:0,envMapIntensity:.85}:c,i=(c,u,h)=>{c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+u).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(1.,fR,uFxMat);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=fM*uFxMat;`)},s=ft.wall=new e(t({vertexColors:!0})),r=f0||(f0={value:Lm()});s.onBeforeCompile=c=>{c.uniforms.uWave=sn.wave,c.uniforms.uArr=r,c.uniforms.uN=sn.noise,yl(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aU;attribute vec4 aS;varying vec3 vU;varying vec3 vS;varying vec3 vWP;uniform float uWave;`).replace("#include <begin_vertex>","vec3 transformed=position;vWP=position;float gr=clamp((uWave-length(position.xz))/260.,0.,1.);gr=1.-(1.-gr)*(1.-gr);transformed.y=mix(aU.w,position.y,gr);vU=aU.xyz;vS=aS.xyz;"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler2DArray uArr;uniform sampler2D uN;varying vec3 vU;varying vec3 vS;varying vec3 vWP;${vl}${yo}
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
fR=mix(fR,.18,uMouille*step(9.5,st));`).replace("#include <color_fragment>",""),i(c,"float dist0=length(vViewPosition);if(uFxRelief>0.&&bs>0.)normal=bumpN(-vViewPosition,normal,bh*(1.-smoothstep(25.,90.,dist0)),uFxRelief);"),Ui(c,"vWP",{emis:CM})};let o=ft.ground=new e(t({vertexColors:!0}));o.onBeforeCompile=c=>{c.uniforms.uN=sn.noise,yl(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;uniform sampler2D uN;`+vl+yo).replace("#include <color_fragment>",`float n1=texture2D(uN,vP.xz*.21).r,n2=texture2D(uN,vP.zx*.013).g,n3=texture2D(uN,vP.xz*.0021).g,n4=texture2D(uN,vP.xz*.045).r;float fR=.97,fM=0.;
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
float wet=uMouille*smoothstep(.6,.68,n4*.55+n2*.45);vec2 rv=vec2(0.);c*=1.-uMouille*.22-wet*.25;fR=mix(mix(fR,.72,uMouille),.1,wet);diffuseColor.rgb=c;`),i(c,"float dg=length(vViewPosition);if(uFxRelief>0.)normal=bumpN(-vViewPosition,normal,(n1*.05+n4*.09)*(1.-smoothstep(15.,70.,dg)),uFxRelief);"),Ui(c,"vP",{fin:d0("wet*.9")})};let a=ft.road=new e(t({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}));a.onBeforeCompile=c=>{c.uniforms.uN=sn.noise,yl(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;uniform sampler2D uN;`+vl+yo).replace("#include <color_fragment>",`float n1=texture2D(uN,vP.xz*.35).r,n2=texture2D(uN,vP.zx*.03).g,n5=texture2D(uN,vP.xz*.08).g;float fR=.84,fM=0.;
float bit=smoothstep(.035,.0,abs(vColor.r-vColor.b)),fin=texture2D(uN,mat2(.8,.6,-.6,.8)*vP.xz*.57).r,dv=length(vViewPosition);float pres=1.-smoothstep(10.,60.,dv);
vec3 bc=vColor*(.66+.5*n1+.55*(n2-.3));vec4 o=orthoAt(vP.xz);bc=mix(bc,o.rgb*(.8+.4*n1),o.a*.45);
vec3 as=vec3(.092,.09,.088)*(.7+.35*n1+.5*n2)*(1.+(fin-.5)*.9*pres);as*=1.-.35*smoothstep(.6,.63,texture2D(uN,vP.zx*.021+.3).g);
float fi=smoothstep(.02,.0,abs(texture2D(uN,vP.xz*.075).g-.5))*smoothstep(.42,.6,n2);as*=1.-.55*fi*pres;
as=mix(as,vec3(.30,.235,.16)*(.7+.5*n1),smoothstep(.56,.78,n5)*.5);as=mix(as,o.rgb*.8,o.a*.22);
float mq=smoothstep(.55,.65,vColor.r);bc=mix(bc,mix(as,vColor*(.55+.5*fin),clamp(.1/max(length(fwidth(vP.xz)),1e-4),0.,1.)*.85),mq); // peinture au sol, usee, sans scintiller de loin
diffuseColor.rgb*=mix(bc*(1.+(fin-.5)*.5*pres*(1.-mq)),as,bit);
diffuseColor.rgb*=mix(1.,1.-.3*aoAt(vP.xz),uFxAO);
float pud=uMouille*smoothstep(.5,.62,n5+n2*.2);vec2 rv=vec2(0.);if(uPluie>.02&&dv<26.)rv=(rondsP(vP.xz*2.3)+rondsP(vP.zx*3.1+4.).yx)*uPluie*smoothstep(26.,9.,dv);diffuseColor.rgb*=1.-uMouille*.3-pud*.25;fR=mix(mix(fR,.35,uMouille),.03,pud);`),i(c,"float dr=length(vViewPosition);if(uFxRelief>0.)normal=bumpN(-vViewPosition,normal,(n1*.012+fin*.006+smoothstep(.62,.7,n5)*.02)*(1.-uMouille*.8)*(1.-smoothstep(12.,60.,dr)),uFxRelief);normal=normalize(normal+(viewMatrix*vec4(rv.x,0.,rv.y,0.)).xyz*.16*(.25+pud));"),Ui(c,"vP",{fin:d0("pud+uMouille*.16")})};for(let c of[0,1]){let u=ft[c?"monuSol":"monu"]=new e(t(c?{vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-10}:{vertexColors:!0}));u.onBeforeCompile=h=>{h.uniforms.uN=sn.noise,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vP;varying vec3 vNo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;vK=uv;vNo=normal;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vP;varying vec3 vNo;uniform sampler2D uN;`+yo).replace("#include <color_fragment>",PM),i(h,"float dm=length(vViewPosition);if(uFxRelief>0.&&bh!=0.)normal=bumpN(-vViewPosition,normal,bh*(1.-smoothstep(20.,80.,dm)),uFxRelief);"),Ui(h,"vP",{emis:"if(k>6.5&&k<7.5)totalEmissiveRadiance+=vColor*vec3(1.,.66,.34)*uNuit*(.34+.3*smoothstep(4.5,.5,mod(hh,4.)));if(k>1.5&&k<2.5)totalEmissiveRadiance+=mix(vec3(1.,.62,.3),vec3(.8,.92,1.),step(.6,fract(al*7.)))*step(.6,al)*uNuit*.5;"})}}ft.solid=p0(n,!1),ft.gens=p0(n,!0),ft.ecrit=c=>{let u=new yi({map:c,transparent:!0,alphaTest:.3,side:Qt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});return u.onBeforeCompile=h=>Ui(h,null,{emis:"totalEmissiveRadiance+=diffuseColor.rgb*uNuit*.3;"}),u},ft.gensOmbre=new ta({depthPacking:df}),ft.gensOmbre.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+g0).replace("#include <begin_vertex>","vec3 transformed=position;vec3 nul=vec3(0.,1.,0.);marcher(transformed,nul);")}}function p0(n,e){let t=n?new la({vertexColors:!0,roughness:1,metalness:0,envMapIntensity:1}):new yi({vertexColors:!0});return t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vL0;`+(e?g0:"")).replace("#include <beginnormal_vertex>","vec3 objectNormal=normal;vK=uv;vL0=position;vec3 pM=position;"+(e?"marcher(pM,objectNormal);":"")).replace("#include <begin_vertex>","vec3 transformed=pM;").replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_INSTANCING_COLOR
if(min(color.r,min(color.g,color.b))<.95&&(uv.x>-3.5||uv.x<-4.5))vColor=color;
#endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vL0;`).replace("#include <color_fragment>",`float k=floor(vK.x+.5);float fR=.88,fM=0.;
if(k>-6.5&&k<-5.5){ // tissu a motifs : bandes, rosaces, points, dans la couleur du vetement
  vec2 q=vec2(atan(vL0.x,vL0.z)*1.59,vL0.y*5.5);vec2 g=fract(q)-.5;float r=length(g),a=atan(g.y,g.x);float mo=smoothstep(.05,.0,abs(r-.27-.07*cos(a*6.)))+smoothstep(.11,.07,r);float bd=smoothstep(.42,.46,abs(fract(vL0.y*1.4)-.5));
  vec3 cl=vColor;float lu=dot(cl,vec3(.33));vec3 op=mix(vec3(.93,.88,.74),cl.gbr*.5,step(.45,lu));diffuseColor.rgb*=mix(cl,op,clamp(mo*.8+bd,0.,1.));}
else{diffuseColor.rgb*=vColor;if(k<-3.5&&k>-4.5){fR=.28;fM=.12;diffuseColor.rgb*=mix(vec3(.72,.66,.58),vec3(1.),smoothstep(.25,.75,vL0.y+hash2(floor(vL0.zy*9.))*.12));}else if(k<-4.5&&k>-5.5){fR=.06;fM=.2;}else if(k<-2.5&&k>-3.5){fR=.3;fM=.85;}}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(1.,mix(fR,fR*.45,uMouille),uFxMat);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=fM*uFxMat;`),Ui(i,null,{emis:"if(k<-6.5)totalEmissiveRadiance+=(k<-8.5?vec3(7.,6.,4.4):k<-7.5?vec3(3.2,.16,.08):vec3(8.,5.2,2.6))*uNuit;"})},t}function cn(n,e,t=40,i=2){let s=null,r=t;for(let o of vr.near(n,e,t)){if(o.c>i)continue;let a=Re(((n-o.ax)*o.dx+(e-o.az)*o.dz)/o.l2,0,1),c=o.ax+o.dx*a,u=o.az+o.dz*a,h=Math.hypot(c-n,u-e);h<r&&(r=h,s={x:c,z:u,d:h,s:o})}return s}function DM(n,e,t,i,s,r){let o=i.length/2,a=1e9,c=-1e9,u=0,h=0,l=0;for(let C=0;C<o;C++){let H=(C+1)%o,Z=De(i[C*2],i[C*2+1]);a=Math.min(a,Z),c=Math.max(c,Z),u+=i[C*2]*i[H*2+1]-i[H*2]*i[C*2+1],h+=i[C*2]/o,l+=i[C*2+1]/o}if(u=Math.abs(u)/2,Hf(h,l))return;if(Zi.add(i,Math.min(...i.filter((C,H)=>!(H&1))),Math.min(...i.filter((C,H)=>H&1)),Math.max(...i.filter((C,H)=>!(H&1))),Math.max(...i.filter((C,H)=>H&1))),rl(i),e<20&&c-a>1.4&&(c=a+1.4+(c-a-1.4)*.35),e>=20){Eo.push({k:e,p:i,g:c,cx:h,cz:l});return}let f=Math.hypot(h,l),d=f<330&&h<230,p=f<1500;t||(t=e===3?1+(u>140):e===7||e===5?1:e===6||e===4?2:e===2?1+(s()<.55)+(s()<.2):u<45||s()<(d?.3:p?.52:.72)?1:s()<.82?2:3);let g=e===2?1:e===3?2:e===4||e===6?3:e===5||e===7?4:d?5:s()<.09?6:0,x=[...IM.near(h,l,2)];g===0&&p&&s()<.13&&(g=1);let m=s()*250|0,_=g===2?[255,255,250]:d?Wt(s,[gr[0],gr[3],gr[9],gr[13],gr[15],gr[1]]):g===4?Wt(s,Cl):g===6?Gf[1]:Wt(s,gr),y=.9+s()*.13;_=_.map(C=>Math.min(255,C*y));let v=a-1.2,E=t*3,M=c+E,R=o===4&&e!==3&&e!==4&&u<330&&t<=2&&!d&&s()<(p?.56:.74),I=!R,w=I&&e!==7?g===6?0:.55:0,b=0;for(let C=0;C<o;C++){let H=(C+1)%o,Z=i[C*2],J=i[C*2+1],N=i[H*2],D=i[H*2+1],q=N-Z,F=D-J,K=Math.hypot(q,F);if(K<.05)continue;b+=K;let A=[F/K,0,-q/K],V=v-c,G=E+w,ce=n.v(Z,v,J,A,_,K,V,K,v,g,m,t),X=n.v(N,v,D,A,_,0,V,K,v,g,m,t),B=n.v(N,M+w,D,A,_,0,G,K,v,g,m,t),U=n.v(Z,M+w,J,A,_,K,G,K,v,g,m,t);n.i.push(ce,B,X,ce,U,B)}if(R){let C=O=>[i[O%4*2],i[O%4*2+1]],H=Math.hypot(C(1)[0]-C(0)[0],C(1)[1]-C(0)[1]),Z=Math.hypot(C(2)[0]-C(1)[0],C(2)[1]-C(1)[1]),J=H>=Z?0:1,N=C(J),D=C(J+1),q=C(J+2),F=C(J+3),K=Math.min(H,Z),A=K*(.17+s()*.1),V=Wt(s,Cl).map(O=>O*(.85+s()*.2)),G=.35,ce=(O,ee,le)=>{let ve=Math.hypot(O[0]-ee[0],O[1]-ee[1])||1;return[O[0]+(O[0]-ee[0])/ve*le,O[1]+(O[1]-ee[1])/ve*le]},X=ce(N,D,G),B=ce(D,N,G),U=ce(q,F,G),z=ce(F,q,G),j=[(X[0]+z[0])/2,(X[1]+z[1])/2],Y=[(B[0]+U[0])/2,(B[1]+U[1])/2],ie=G*A/(K/2),fe=ce(X,z,G),ne=ce(B,U,G),re=ce(U,B,G),L=ce(z,X,G),_e=Math.max(H,Z);for(let[O,ee,le,ve]of[[fe,ne,Y,j],[re,L,j,Y]]){let ue=O[0]+ee[0]-le[0]-ve[0],S=O[1]+ee[1]-le[1]-ve[1],T=Math.hypot(ue,S)||1,Q=2*A/K,se=1/Math.hypot(1,Q),pe=[ue/T*Q*se,se,S/T*Q*se],te=n.v(O[0],M-ie,O[1],pe,V,0,0,1,v,11,0,0),me=n.v(ee[0],M-ie,ee[1],pe,V,_e,0,1,v,11,0,0),ye=n.v(le[0],M+A,le[1],pe,V,_e,K/2,1,v,11,0,0),Se=n.v(ve[0],M+A,ve[1],pe,V,0,K/2,1,v,11,0,0);n.i.push(te,ye,me,te,Se,ye,te,me,ye,te,ye,Se)}for(let[O,ee,le]of[[D,q,Y],[F,N,j]]){let ve=Math.hypot(ee[0]-O[0],ee[1]-O[1])||1,ue=[(ee[1]-O[1])/ve,0,-(ee[0]-O[0])/ve],S=(O[0]+ee[0])/2,T=(O[1]+ee[1])/2,Q=n.v(O[0],M,O[1],ue,_,ve,E,ve,v,0,1,0),se=n.v(ee[0],M,ee[1],ue,_,0,E,ve,v,0,1,0),pe=n.v(S,M+A,T,ue,_,ve/2,E+A,ve,v,0,1,0);n.i.push(Q,pe,se)}}else{let C=[];for(let D=0;D<o;D++)C.push(new Ae(i[D*2],i[D*2+1]));let H=g===2?[245,245,238]:Wt(s,Gf),Z=n.p.length/3,J=[0,1,0],N=g===4||s()<.22&&g!==2?11:10;for(let D of C)n.v(D.x,M,D.y,J,N===11?Wt(s,Cl):H,D.x,D.y,1,v,N,0,0);for(let D of gi.triangulateShape(C,[]))n.i.push(Z+D[0],Z+D[2],Z+D[1]);if(e!==3&&e!==5&&e!==7&&u>60){let D=Math.atan2(i[3]-i[1],i[2]-i[0]),q=s()*o|0,F=Ge(i[q*2],h,.35),K=Ge(i[q*2+1],l,.35);if(s()<.24&&n.box(F,M+1,K,.7,1,.7,s()<.7?[34,34,36]:[70,120,170],v,D),s()<.3)for(let A=0;A<o&&A<8;A++)n.box(Ge(i[A*2],h,.03),M+w+.5,Ge(i[A*2+1],l,.03),.13,.6,.13,[150,145,136],v,D);u>90&&t<4&&s()<.3&&n.box(Ge(i[0],h,.5),M+1.25,Ge(i[1],l,.5),1.6,1.25,1.5,_,v,D)}}if(e!==3&&e!==5&&e!==7&&u>38&&f<4200){let C=cn(h,l,34,3);if(C&&C.d<C.s.w/2+Math.sqrt(u)+7){let H=-1,Z=.35,J=0;for(let N=0;N<o;N++){let D=(N+1)%o,q=i[D*2]-i[N*2],F=i[D*2+1]-i[N*2+1],K=Math.hypot(q,F);if(K<3.2)continue;let A=(i[N*2]+i[D*2])/2,V=(i[N*2+1]+i[D*2+1])/2,G=C.x-A,ce=C.z-V,X=(G*F-ce*q)/K/(Math.hypot(G,ce)||1);X>Z&&(Z=X,H=N,J=K)}if(H>=0){let N=(H+1)%o,D=(i[N*2]-i[H*2])/J,q=(i[N*2+1]-i[H*2+1])/J,F=q,K=-D,A=(i[H*2]+i[N*2])/2,V=(i[H*2+1]+i[N*2+1])/2,G=Math.atan2(q,D),ce=(B,U,z,j,Y,ie,fe)=>r.box(A+D*B+F*z,U,V+q*B+K*z,j,Y,ie,fe,v,G),X=s()<.5?_:Wt(s,[[70,72,74],[235,232,222],[120,84,54]]);if(t>=2&&s()<.62)for(let B=1;B<t;B++){let U=c+B*3,z=J*(.3+s()*.18),j=.5+s()*.18;ce(0,U-.07,j,z,.09,j,Gf[B%4]),ce(0,U+.92,j*2-.04,z,.035,.035,X);for(let Y of[-1,1])ce(Y*(z-.03),U+.48,j,.03,.46,j,X);if(X===_)ce(0,U+.45,j*2-.04,z,.45,.04,X);else for(let Y=-z+.25;Y<z;Y+=.42)ce(Y,U+.45,j*2-.04,.014,.45,.014,X)}else if((g===1||s()<.2)&&t<3){let B=J*(.36+s()*.12),U=Wt(s,Cl);ce(0,c+2.72,.72,B,.035,.74,U);for(let z of[-1,1])ce(z*(B-.08),c+1.3,1.38,.035,1.42,.035,[120,112,100])}t>1&&s()<.3&&ce((s()-.5)*J*.6,c+3*(t-1)+2.35,.2,.42,.27,.18,[232,232,226])}}}if(e===3){let C=0,H=1e9,Z=cn(h,l,60);for(let V=0;V<o;V++){let G=Z?Math.hypot(i[V*2]-Z.x,i[V*2+1]-Z.z):V;G<H&&(H=G,C=V)}let J=Re(Math.sqrt(u)*.07,.75,1.5),N=Ge(i[C*2],h,.1),D=Ge(i[C*2+1],l,.1),q=Math.atan2(i[3]-i[1],i[2]-i[0]),F=E+Re(Math.sqrt(u)*.5,5,12),K=[250,250,244],A=Wt(s,[[60,130,90],[230,225,205],[90,150,160]]);n.box(N,c+F/2,D,J,F/2,J,K,v,q),n.box(N,c+F+.12,D,J*1.35,.14,J*1.35,A,v,q),n.box(N,c+F+1.1,D,J*.66,1.05,J*.66,K,v,q);for(let V=0;V<5;V++){let G=V/5*Math.PI/2;n.box(N,c+F+2.15+Math.sin(G)*J*1.1,D,J*.82*Math.cos(G)+.03,.13*J+.06,J*.82*Math.cos(G)+.03,A,v,q+V*.5)}n.box(N,c+F+2.6+J*1.1,D,.05,.5,.05,[200,170,70],v)}}function UM(){let n=[];for(let[u,h,l,f]of he.pois){if(u==="q"||u==="w"||Hf(l,f))continue;let d=null,p=26,g=cn(l,f,45);for(let x of Zi.near(l,f,22)){if(x.monu)continue;let m=x.length/2;for(let _=0;_<m;_++){let y=(_+1)%m,v=x[_*2],E=x[_*2+1],M=x[y*2],R=x[y*2+1],I=Math.hypot(M-v,R-E);if(I<2.4)continue;let w=(v+M)/2,b=(E+R)/2,C=(R-E)/I,H=-(M-v)/I;if(g&&(g.x-w)*C+(g.z-b)*H<.5)continue;let Z=Math.hypot(w-l,b-f)+(g?Math.hypot(g.x-w,g.z-b)*.6:0);Z<p&&(p=Z,d={ax:v,az:E,bx:M,bz:R,l:I,mx:w,mz:b,nx:C,nz:H})}}d&&n.push({k:u,t:h.length>26?h.slice(0,25)+"\u2026":h,...d,pr:Math.hypot(l,f)})}n.sort((u,h)=>u.pr-h.pr);let e=Fm(n),t=[],i=[],s=[],r=[],o={};for(let u of n){if(!u.uv)continue;let h=(u.mx|0)+","+(u.mz|0),l=o[h]=(o[h]||0)+1,f=Math.min(u.l*.94,u.a*.78),d=f/u.a,p=Math.max(De(u.ax,u.az),De(u.bx,u.bz))+2.72+(l-1)*.85,g=(u.bx-u.ax)/u.l,x=(u.bz-u.az)/u.l,m=.12,_=t.length/3;for(let[y,v,E,M]of[[1,-1,0,1],[-1,-1,2,1],[-1,1,2,3],[1,1,0,3]])t.push(u.mx+g*y*f/2+u.nx*m,p+v*d/2,u.mz+x*y*f/2+u.nz*m),i.push(u.uv[E],u.uv[M]),s.push(u.nx,.15,u.nz);r.push(_,_+1,_+2,_,_+2,_+3)}let a=new st;a.setAttribute("position",new Oe(t,3)),a.setAttribute("uv",new Oe(i,2)),a.setAttribute("normal",new Oe(s,3)),a.setIndex(r),LM.push(n.length);let c=new yi({map:e,side:Qt,polygonOffset:!0,polygonOffsetFactor:-1});return c.onBeforeCompile=u=>Ui(u,null,{emis:"totalEmissiveRadiance+=diffuseColor.rgb*uNuit*.35;"}),new je(a,c)}function*x0(n){let e=new Map,t=he.b,i=[],s=0;for(;s<t.length;){let a=s,c=t[s+2],u=t[s+3]/10,h=t[s+4]/10;s+=3+c*2;let l=Math.floor(u/_a),f=Math.floor(h/_a),d=l+","+f,p=e.get(d);p||e.set(d,p={d:Math.hypot((l+.5)*_a,(f+.5)*_a),l:[]}),p.l.push(a)}for(let a of u0(n,ft,Ma,Zi,Eo))yield{p:.002,d:0};let r=[...e.values()].sort((a,c)=>a.d-c.d),o=0;for(let a=0;a<r.length;a++){let c=r[a],u=new Pl,h=new Pl,l=Zt(a*77+5);for(let f of c.l){let d=t[f+2],p=[],g=0,x=0;for(let m=0;m<d;m++)g+=t[f+3+m*2],x+=t[f+4+m*2],p.push(g/10,x/10);NM(p)||DM(u,t[f],t[f+1],p,l,h),++o%60===0&&(yield{p:o/he.nb,d:Math.max(0,c.d-_a)})}for(let[f,d]of[[u,0],[h,1]])if(f.i.length){let p=f.mesh(ft.wall);p.userData.det=d,n.add(p),Ma.push(p)}}n.add(UM()),yield{p:1,d:99999}}function v0(){let n=0,e=he.nx;for(let[,t,,i]of he.roads)for(let s=2;s<i.length;s+=2){let r=i[s-2]/10,o=i[s-1]/10,a=i[s]/10-r,c=i[s+1]/10-o,u=Math.hypot(a,c)||1,h=t/2+2;for(let l=0;l<=u;l+=5)for(let f of[-h,0,h]){let d=r+a*l/u+c/u*f,p=o+c*l/u-a/u*f,g=Math.floor((d-he.x0)/he.cell),x=Math.floor((p-he.z0)/he.cell);if(!(g<0||x<0||g>=e-1||x>=he.nz-1))for(let m of[x*e+g,x*e+g+1,(x+1)*e+g,(x+1)*e+g+1])he.H[m]<.95&&he.H[m]>-9&&(he.H[m]=.95,n++)}}return n}function NM(n){let e=0,t=0,i=0,s=n.length/2;for(let r=0;r<n.length;r+=2)e+=n[r]/s,t+=n[r+1]/s;for(let r=0;r<n.length;r+=2)i=Math.max(i,Math.hypot(n[r]-e,n[r+1]-t));for(let r of vr.near(e,t,i)){if(r.c>2)continue;let o=Math.sqrt(r.l2);for(let a=0;a<=o;a+=1.5){let c=r.ax+r.dx*a/o,u=r.az+r.dz*a/o;if(Math.hypot(c-e,u-t)<i&&Xi(n,c,u))return!0}}return!1}function y0(){let n=0;for(let[e,t,i,s]of he.roads){let r=s.map(c=>c/10),o=[0];for(let c=2;c<r.length;c+=2)o.push(o[c/2-1]+Math.hypot(r[c]-r[c-2],r[c+1]-r[c-1]));let a={c:e,w:t,n:he.names[i],p:r,cum:o,len:o[o.length-1],id:n++};Ji.push(a);for(let c=0;c<r.length;c+=2){let u=wo(r[c],r[c+1]);if((xr.get(u)||xr.set(u,[]).get(u)).push([a,c/2]),c){let h=r[c-2],l=r[c-1],f=r[c]-h,d=r[c+1]-l,p=f*f+d*d;if(p<.01)continue;let g={ax:h,az:l,dx:f,dz:d,l2:p,c:e,w:t,n:a.n,r:a,i:c/2-1};vr.add(g,Math.min(h,r[c]),Math.min(l,r[c+1]),Math.max(h,r[c]),Math.max(l,r[c+1]));let x=Math.sqrt(p);for(let m=0;m<=x;m+=2)sl(h+f*m/x,l+d*m/x,t/2+.4,2)}}}}function Bn(n,e,t={}){let i=0,s=n.cum.length-1;for(e=Re(e,0,n.len);s-i>1;){let c=i+s>>1;n.cum[c]<=e?i=c:s=c}let r=n.cum[s]-n.cum[i]||1,o=(e-n.cum[i])/r,a=n.p;return t.dx=(a[s*2]-a[i*2])/r,t.dz=(a[s*2+1]-a[i*2+1])/r,t.x=a[i*2]+(a[s*2]-a[i*2])*o,t.z=a[i*2+1]+(a[s*2+1]-a[i*2+1])*o,t}function _0(n){let e=new Map,t=(h,l,f,d,p)=>{let g=h.p,x=g.length/2,m=[];for(let H=0;H<x;H++){if(H){let Z=h.cum[H]-h.cum[H-1],J=Math.ceil(Z/5);for(let N=1;N<J;N++)m.push([Ge(g[H*2-2],g[H*2],N/J),Ge(g[H*2-1],g[H*2+1],N/J)])}m.push([g[H*2],g[H*2+1]])}let _=m.length;if(_<2)return;let y=Math.floor(g[0]/900)+","+Math.floor(g[1]/900),v=e.get(y);v||e.set(y,v={p:[],c:[],l:[[],[],[],[],[],[],[]]});let E=v.l[p],M=l/2,R=m0(d),I=(H,Z,J)=>(v.p.push(H,J,Z),v.c.push(R[0],R[1],R[2]),v.p.length/3-1),w,b,C;for(let H=0;H<_;H++){let Z=m[Math.max(0,H-1)],J=m[Math.min(_-1,H+1)],N=J[0]-Z[0],D=J[1]-Z[1],q=Math.hypot(N,D)||1;N/=q,D/=q;let[F,K]=m[H],A=F+D*M,V=K-N*M,G=F-D*M,ce=K+N*M,X=I(A,V,De(A,V)+f),B=I(F,K,De(F,K)+f+.03),U=I(G,ce,De(G,ce)+f);if(H&&E.push(w,b,X,X,b,B,b,C,B,B,C,U),w=X,b=B,C=U,(H===0||H===_-1)&&l>2){let z=H?1:-1,j=z>0?X:U;for(let Y=1;Y<=5;Y++){let ie=Y/5*Math.PI,fe=Math.cos(ie),ne=Math.sin(ie),re=z>0?D:-D,L=z>0?-N:N,_e=F+(re*fe+N*z*ne)*M,O=K+(L*fe+D*z*ne)*M,ee=I(_e,O,De(_e,O)+f);E.push(j,B,ee),j=ee}}}};for(let h of Ji){let l=(h.id*37%17-8)*1.6,f=zM[h.c].map(d=>d+l);if(h.c===0&&h.w>5.6?t(h,h.w+2.8,.05,[170,160,140],2):h.c===1&&h.w>4.6&&t(h,h.w+2.2,.045,[166,154,134],2),t(h,h.w,[.18,.14,.11,.08,.06][h.c],f,[5,4,3,0,1][h.c]),h.c===0&&h.w>6.5){let d={},p={};for(let g=4;g<h.len-6;g+=9){Bn(h,g,d),Bn(h,g+3,p);let x=Math.floor(h.p[0]/900)+","+Math.floor(h.p[1]/900),m=e.get(x),_=m.p.length/3,y=d.dz*.07,v=-d.dx*.07;for(let[E,M]of[[d,1],[d,-1],[p,-1],[p,1]])m.p.push(E.x+y*M,De(E.x,E.z)+.235,E.z+v*M),m.c.push(225,220,205);m.l[6].push(_,_+1,_+2,_,_+2,_+3)}}}for(let h of e.values()){let l=new st,f=h.p.length;l.setAttribute("position",new Oe(h.p,3));let d=new Int8Array(f);for(let m=1;m<f;m+=3)d[m]=127;l.setAttribute("normal",new It(d,3,!0)),l.setAttribute("color",new It(new Uint8Array(h.c),3,!0));let p=h.l.flat(),g=h.p;for(let m=0;m<p.length;m+=3){let _=p[m]*3,y=p[m+1]*3,v=p[m+2]*3;if((g[y+2]-g[_+2])*(g[v]-g[_])-(g[y]-g[_])*(g[v+2]-g[_+2])<0){let E=p[m+1];p[m+1]=p[m+2],p[m+2]=E}}l.setIndex(p);let x=new je(l,ft.road);x.receiveShadow=!0,x.renderOrder=1,n.add(x)}let i=[],s=[],r=[],o=[[176,128,88],[98,122,66],[150,146,118],[146,138,124]].map(m0);for(let[h,l]of he.areas){let f=[];for(let p=0;p<l.length;p+=2)f.push(new Ae(l[p]/10,l[p+1]/10));if(f.length<3)continue;let d=(p,g,x,m)=>{let _=Math.max(p.distanceTo(g),g.distanceTo(x),x.distanceTo(p));if(_>12&&m<7){if(_===p.distanceTo(g)){let v=p.clone().lerp(g,.5);d(p,v,x,m+1),d(v,g,x,m+1)}else if(_===g.distanceTo(x)){let v=g.clone().lerp(x,.5);d(p,g,v,m+1),d(p,v,x,m+1)}else{let v=p.clone().lerp(x,.5);d(p,g,v,m+1),d(v,g,x,m+1)}return}let y=i.length/3;for(let v of[p,g,x])i.push(v.x,De(v.x,v.y)+.05,v.y),s.push(...o[h]);(g.y-p.y)*(x.x-p.x)-(g.x-p.x)*(x.y-p.y)<0?r.push(y,y+2,y+1):r.push(y,y+1,y+2)};for(let p of gi.triangulateShape(f,[]))d(f[p[0]],f[p[1]],f[p[2]],0)}let a=new st;a.setAttribute("position",new Oe(i,3));let c=new Int8Array(i.length);for(let h=1;h<c.length;h+=3)c[h]=127;a.setAttribute("normal",new It(c,3,!0)),a.setAttribute("color",new It(new Uint8Array(s),3,!0)),a.setIndex(r);let u=new je(a,ft.road);u.receiveShadow=!0,n.add(u)}function M0(n){let t=he.H,i=he.nx,s=he.nz,r=[[150,142,112],[122,130,78],[84,102,56],[222,204,160],[66,62,60]],o=r.map(d=>d.map(p=>p/255)),a=new Qe;for(let d=0;d<s-1;d+=30)for(let p=0;p<i-1;p+=30){let g=Math.min(30,i-1-p),x=Math.min(30,s-1-d),m=[],_=[],y=[],v=[],E=!1;for(let w=0;w<=x;w++)for(let b=0;b<=g;b++){let C=p+b,H=d+w,Z=H*i+C,J=t[Z];m.push(he.x0+C*he.cell,J,he.z0+H*he.cell);let N=t[H*i+Math.min(i-1,C+1)]-t[H*i+Math.max(0,C-1)],D=t[Math.min(s-1,H+1)*i+C]-t[Math.max(0,H-1)*i+C],q=Math.hypot(N,32,D);_.push(-N/q,32/q,-D/q);let F=o[he.G[Z]];J<0&&(F=[.42,.44,.36]),a.setRGB(F[0],F[1],F[2],yt),y.push(a.r,a.g,a.b)}let M=g+1;for(let w=0;w<x;w++)for(let b=0;b<g;b++){let C=(d+w)*i+p+b;if(t[C]<-1&&t[C+1]<-1&&t[C+i]<-1&&t[C+i+1]<-1)continue;E=!0;let H=w*M+b;v.push(H,H+M,H+1,H+1,H+M,H+M+1)}if(!E)continue;let R=new st;R.setAttribute("position",new Oe(m,3)),R.setAttribute("normal",new Oe(_,3)),R.setAttribute("color",new Oe(y,3)),R.setIndex(v);let I=new je(R,ft.ground);I.receiveShadow=!0,n.add(I)}let c=he.ile,u=[],h=[],l=[];for(let d=0;d<c.nz;d++)for(let p=0;p<c.nx;p++){let g=c.bx+p*c.c,x=c.bz+d*c.c,m=c.H[d*c.nx+p],_=Math.min(g-he.x0,he.x1-g,x-he.z0,he.z1-x);_>0&&(m=De(g,x)<0?-40:m-Math.min(70,6+_*.3)),u.push(g,m,x);let y=Re((m-1500)/700,0,1),v=(p*7349+d*9151)%97/97;a.setRGB(Ge(.29,.36,y)+v*.035,Ge(.375,.33,y)+v*.035,Ge(.22,.28,y),yt),h.push(a.r,a.g,a.b)}for(let d=0;d<c.nz-1;d++)for(let p=0;p<c.nx-1;p++){let g=d*c.nx+p;u[g*3+1]<-30&&u[g*3+4]<-30&&u[(g+c.nx)*3+1]<-30&&u[(g+c.nx)*3+4]<-30||l.push(g,g+c.nx,g+1,g+1,g+c.nx,g+c.nx+1)}let f=new st;f.setAttribute("position",new Oe(u,3)),f.setAttribute("color",new Oe(h,3)),f.setIndex(l),f.computeVertexNormals(),n.add(new je(f,ft.solid))}var sn,_a,Zi,vr,ft,Wf,f0,CM,d0,PM,g0,Pl,gr,Cl,Gf,IM,LM,Eo,Ma,Ji,xr,wo,m0,zM,Hs=_n(()=>{jn();ui();pl();_l();xa();Vf();sn={wave:{value:0},time:{value:0},noise:{value:null}},_a=300,Zi=new Kn(32),vr=new Kn(48),ft={},Wf=n=>{let e=new Qe(n);return[e.r*255,e.g*255,e.b*255]},f0=null,CM="if(uNuit>.05&&st<9.5&&vU.y>0.&&tx.a<.5&&L!=12.&&L!=3.&&L!=7.&&L!=14.&&L!=15.){float hf=h1(vec3(floor(q)+vec2(7.,3.),sd*3.1+floor(vWP.x*.02)));float gv=dot(tx.rgb,vec3(.33));float on=step(L==6.?.35:.64,hf)*smoothstep(.16,.03,gv);totalEmissiveRadiance+=mix(vec3(1.,.55,.22),vec3(.75,.9,1.),step(.9,hf))*on*uNuit*(.55+.9*fract(hf*17.));if(L==6.)totalEmissiveRadiance+=tx.rgb*vec3(1.,.72,.42)*step(.35,hf)*uNuit*.7;}",d0=n=>`if(uMouille>.02&&uRefOn>0.&&uRefY>.5){float dy=abs(vP.y-uRefY);vec4 mr=uRefM*vec4(vP.x,uRefY,vP.z,1.);vec2 ur=mr.xy/mr.w+(n1-.5)*vec2(.012,.03)+rv*.012;vec3 Vv=normalize(cameraPosition-vP);float fr=.06+.94*pow(1.-max(Vv.y,0.),4.);float kr=clamp((${n})*fr*1.15,0.,.85)*smoothstep(1.6,.3,dy)*smoothstep(130.,60.,length(vViewPosition));outgoingLight=mix(outgoingLight,min(texture2D(uRef,clamp(ur,.002,.998)).rgb,vec3(6.)),kr);}`;PM=`float k=floor(vK.x+.5),hh=vP.y-vK.y,fR=.92,fM=0.,bh=0.,al=0.;vec3 No=normalize(vNo);float plat=step(.7,abs(No.y));float u=mix(dot(vP.xz,vec2(No.z,-No.x)),vP.x,plat),v=mix(vP.y,vP.z,plat);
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
diffuseColor.rgb*=c;`,g0=`attribute vec2 iW;
void tourne(inout vec3 p,inout vec3 n,float y,float a){float c=cos(a),s=sin(a);p.y-=y;p.yz=vec2(p.y*c+p.z*s,p.z*c-p.y*s);n.yz=vec2(n.y*c+n.z*s,n.z*c-n.y*s);p.y+=y;}
void marcher(inout vec3 p,inout vec3 n){if(uv.y<9.)return;float m=floor(uv.y-9.5),s=sin(iW.x),a=iW.y;
 if(m>4.5&&m<6.5){float d=m<5.5?1.:-1.;tourne(p,n,.47,-max(0.,cos(iW.x)*d*-1.)*a*1.7);tourne(p,n,.88,s*d*a);}
 else if(m>.5&&m<2.5)tourne(p,n,.88,s*(m<1.5?1.:-1.)*a);
 else if(m>2.5&&m<4.5)tourne(p,n,1.38,-s*(m<3.5?1.:-1.)*a*.75);
 else if(m>6.5){float k=max(0.,.95-p.y);p.z+=s*sign(p.x+.001)*k*k*a*.42*smoothstep(0.,.12,abs(p.x));p.x+=cos(iW.x*2.)*k*.012;}}`;Pl=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.s=[],this.i=[]}v(e,t,i,s,r,o,a,c,u,h,l,f){return this.p.push(e,t,i),this.n.push(s[0]*127,s[1]*127,s[2]*127),this.c.push(r[0],r[1],r[2]),this.u.push(o,a,c,u),this.s.push(h,l,f,0),this.p.length/3-1}quad(e,t,i,s){this.i.push(e,t,i,e,i,s)}mesh(e){let t=new st;t.setAttribute("position",new Oe(this.p,3)),t.setAttribute("normal",new It(new Int8Array(this.n),3,!0)),t.setAttribute("color",new It(new Uint8Array(this.c),3,!0)),t.setAttribute("aU",new Oe(this.u,4)),t.setAttribute("aS",new It(new Uint8Array(this.s),4)),t.setIndex(this.i),t.computeBoundingSphere();let i=new je(t,e);return i.castShadow=i.receiveShadow=!0,i.matrixAutoUpdate=!1,i}box(e,t,i,s,r,o,a,c,u=0){let h=Math.cos(u),l=Math.sin(u);for(let[f,d,p]of[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0]]){let g=d?[1,0,0]:[p,0,-f],x=d?[0,0,-1]:[0,1,0],m=[];for(let[_,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let v=(f+g[0]*_+x[0]*y)*s,E=(d+g[1]*_+x[1]*y)*r,M=(p+g[2]*_+x[2]*y)*o;m.push(this.v(e+v*h-M*l,t+E,i+v*l+M*h,[f*h-p*l,d,f*l+p*h],a,0,0,1,c,16,0,0))}this.quad(...m)}}},gr=["#f2ead8","#efe0bd","#e9cfa0","#f3f1ea","#dfe7df","#cfe0e4","#a9cfd2","#f0c9ae","#e8b394","#d9d3c5","#f4e3a4","#c9d9b6","#b9c9dc","#e7d6cf","#d8a98c","#ffffff"].map(Wf),Cl=["#c4c6c4","#d6d7d2","#b98a6c","#a87457","#94604a","#c8c3b8","#a5b3b8","#6796ae","#b85a48","#79a083","#c9a88a","#d0d2ce"].map(Wf),Gf=["#e2dccf","#d3cdc0","#efeae0","#c6c1b6"].map(Wf),IM=new Kn(40),LM=[];Eo=[],Ma=[];Ji=[],xr=new Map,wo=(n,e)=>Math.round(n*2)+","+Math.round(e*2);m0=n=>n.map(e=>255*Math.pow(Re(e,0,255)/255,2.2)),zM=[[112,112,114],[138,130,118],[160,143,120],[165,133,98],[172,162,146]]});function E0(){let n=Nm(),e=()=>({uC:yr(n),uT:sn.time,uS:{value:ks},uZ:mt.Z,uM:mt.M,uH:mt.H,uSc:mt.S,uG:mt.G,uNt:Ve.nuit,uGr:mt.gris,uDi:mt.disque}),t=s=>{let r=new je(new Nn(1,24,16),new pn({side:Dn,depthWrite:!1,fog:!1,uniforms:e(),vertexShader:OM,fragmentShader:BM(s)}));return r.frustumCulled=!1,r.renderOrder=-10,r},i=t(!1);return i.userData.env=t(!0),i}function w0(){let n=new Uint16Array(he.nx*he.nz);for(let s=0;s<n.length;s++)n[s]=rm.toHalfFloat(he.H[s]);let e=new ri(n,he.nx,he.nz,fr,ai);e.minFilter=e.magFilter=en,e.needsUpdate=!0;let t=new pn({uniforms:{uN:sn.noise,uT:sn.time,uD:yr(e),uS:{value:ks},uH:mt.H,uM:mt.M,uSc:mt.S,uJ:mt.jour,uGr:mt.gris,uAir:Ve.air,uNt:Ve.nuit,uRef:Ve.ref,uRefM:Ve.refM,uRefY:Ve.refY,uRefOn:Ve.refOn,uB:{value:new _t(he.x0-8,he.z0-8,he.nx*he.cell,he.nz*he.cell)}},vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 p;uniform sampler2D uN,uD,uRef;uniform float uT,uJ,uGr,uAir,uNt,uRefY,uRefOn;uniform mat4 uRefM;uniform vec3 uS,uH,uM,uSc;uniform vec4 uB;void main(){vec3 v=cameraPosition-p;float D=length(v);v/=D;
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
}`}),i=new je(new An(1,1).rotateX(-Math.PI/2),t);return i.scale.set(9e4,1,9e4),i.frustumCulled=!1,i}function T0({renderer:n,scene:e,camera:t,sun:i,hemi:s,ciel:r}){let o=9,a=0,c=0,u=150+Math.random()*200,h=0,l=9,f=!0,d=new ao(n),p=new Ns;p.add(r.userData.env);let g=(te,me,ye,Se)=>te.set(Ge(me[0],ye[0],Se),Ge(me[1],ye[1],Se),Ge(me[2],ye[2],Se)),x={sunI:3.5,hemiI:1.8,expo:1},m=new W,_=new W,y=new W;function v(te){if(te<5.6||te>18.4)return ks.set(.42,.72,.38).normalize();let ye=(Re(te,6,18.1)-6)/12*Math.PI;return ks.set(Math.cos(ye),Math.max(.045,Math.sin(ye)*.95),.38).normalize()}function E(te){let me=0;for(;me<Il.length-2&&Il[me+1][0]<=te;)me++;let ye=Il[me],Se=Il[me+1],Be=Re((te-ye[0])/(Se[0]-ye[0]),0,1),be=ct=>Ge(ye[ct],Se[ct],Be),Ce=a;g(mt.Z.value,ye[1],Se[1],Be),g(mt.M.value,ye[2],Se[2],Be),g(mt.H.value,ye[3],Se[3],Be),g(mt.S.value,ye[4],Se[4],Be);let ze=be(5);g(m,ye[6],Se[6],Be),g(_,ye[7],Se[7],Be);let We=mt.M.value.dot(y.set(.25,.55,.2))*.55+mt.H.value.dot(y)*.35;y.set(We*.94,We,We*1.05),mt.Z.value.lerp(y,Ce*.85),mt.M.value.lerp(y,Ce*.8),mt.H.value.lerp(y,Ce*.75),x.sunI=ze*(1-Ce*.86),x.hemiI=be(8)*(1+Ce*.12),x.expo=be(9),Ve.nuit.value=Re(be(10)+Ce*.18,0,1),Ve.air.value=be(11)+Ce*.0011,mt.gris.value=Ce,mt.jour.value=Re(m.y*be(8)/1.12,.03,.8)*(1-.78*Re(be(10),0,1)),i.color.setRGB(mt.S.value.x,mt.S.value.y,mt.S.value.z),i.intensity=x.sunI,s.color.setRGB(m.x,m.y,m.z),s.groundColor.setRGB(_.x,_.y,_.z),s.intensity=x.hemiI;let He=Re(ze/3.9,0,1);mt.S.value.multiplyScalar(He*3*(1-Ce*.8)),Ve.sunC.value.copy(mt.S.value).multiplyScalar(.5),mt.G.value.set(_.x,_.y,_.z).multiplyScalar(x.hemiI*.2),e.fog.color.setRGB(mt.H.value.x,mt.H.value.y,mt.H.value.z),n.toneMappingExposure=x.expo}let M=[[0,0],[5.7,0],[6.5,0],[8.5,0],[13,0],[16.9,0],[17.8,0],[18.5,0],[13,1],[21,1]],R=[];function I(){let te=o,me=a;for(let[ye,Se]of M)a=Se,v(ye),E(ye),R.push(d.fromScene(p,0,.1,10).texture);a=me,o=te,v(te),E(te),d.dispose()}function w(){if(!rt.matiere||!R.length){e.environment=null;return}let te=0,me=1e9;M.forEach(([ye,Se],Be)=>{let be=Math.abs(ye-o);be=Math.min(be,24-be)+Math.abs(Se-(a>.5?1:0))*30,be<me&&(me=be,te=Be)}),e.environment=R[te]}let b=1400,C=new Float32Array(b*6),H=Zt(12);for(let te=0;te<b;te++){let me=H()*24,ye=H()*14,Se=H()*24;C.set([me,ye,Se,me,ye,Se],te*6)}let Z=new Float32Array(b*2);for(let te=0;te<b;te++)Z[te*2+1]=1;let J=new st;J.setAttribute("position",new It(C,3)),J.setAttribute("e",new It(Z,1));let N=new lo(J,new pn({transparent:!0,depthWrite:!1,uniforms:{uT:sn.time,uP:Ve.pluie,uH:mt.H,uSc:mt.S},vertexShader:"attribute float e;uniform float uT,uP;varying float vA;void main(){vec3 b=vec3(24.,14.,24.);vec3 q=position;q.y-=uT*(11.+fract(position.x*7.)*4.);q.x+=uT*1.6;vec3 o=cameraPosition-b*.5;q=o+mod(q-o,b);vA=(1.-e)*uP*smoothstep(12.,6.,length(q.xz-cameraPosition.xz));q+=vec3(-.09,.62,0.)*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:`uniform vec3 uH;varying float vA;void main(){gl_FragColor=vec4(uH*1.2+.06,vA*.5);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));N.frustumCulled=!1,N.visible=!1,N.renderOrder=6,e.add(N);let D=220,q=new Float32Array(D*3),F=new Float32Array(D*4),K=new Float32Array(D),A=[];for(let te=0;te<D;te++)A.push({t:9,d:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,s:1,g:0,c:[1,1,1],a:0});let V=0,G=new st;G.setAttribute("position",new It(q,3)),G.setAttribute("c",new It(F,4)),G.setAttribute("s",new It(K,1));let ce=new ia(G,new pn({transparent:!0,depthWrite:!1,uniforms:{uH:mt.H,uS:mt.S,uE:yr(800),uJ:mt.jour},vertexShader:"attribute vec4 c;attribute float s;uniform float uE;varying vec4 vC;void main(){vC=c;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(uE*s/max(.4,-m.z),220.);vC.a*=smoothstep(.5,2.,-m.z);}",fragmentShader:`uniform vec3 uH,uS;uniform float uJ;varying vec4 vC;void main(){vec2 q=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(q));gl_FragColor=vec4(vC.rgb*(uH*.7+uS*.22+.02),vC.a*a*a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));ce.frustumCulled=!1,ce.renderOrder=5,e.add(ce);let X=(te,me,ye,Se,Be,be,Ce,ze,We,He,ct)=>{let it=A[V=(V+1)%D];Object.assign(it,{t:0,d:Ce,x:te,y:me,z:ye,vx:Se,vy:Be,vz:be,s:ze,g:We,c:He,a:ct})},B=14,U=new ho;U.setAttribute("position",new Oe([0,0,.32,-.95,0,-.05,0,0,-.2,0,0,.32,0,0,-.2,.95,0,-.05,0,.03,.42,-.07,0,-.1,.07,0,-.1,0,.02,-.1,-.12,0,-.45,.12,0,-.45],3));let z=new Ii(new Float32Array(B*4),4),j=new Ii(new Float32Array(B),1);U.setAttribute("b",z),U.setAttribute("ca",j),U.instanceCount=B;let Y=new je(U,new pn({side:Qt,uniforms:{uT:sn.time,uH:mt.H,uJ:mt.jour,uAir:Ve.air},vertexShader:"attribute vec4 b;attribute float ca;uniform float uT;varying float vD,vB;void main(){vec3 q=position;float ph=uT*(6.+fract(ca*9.)*3.)+ca*20.;float bat=sin(ph)*.6*smoothstep(-.6,.5,sin(uT*.6+ca*9.))+.12;q.y+=abs(q.x)*bat;q.x*=1.-abs(bat)*.25;vB=abs(q.x);float C=cos(b.w),S=sin(b.w);q=vec3(q.x*C+q.z*S,q.y,-q.x*S+q.z*C)*.62;vec4 m=viewMatrix*vec4(b.xyz+q,1.);vD=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 uH;uniform float uJ,uAir;varying float vD,vB;void main(){gl_FragColor=vec4(mix(mix(vec3(.05,.045,.045),vec3(.11),vB)*max(uJ,.1),uH,1.-exp(-vD*uAir*3.)),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));Y.frustumCulled=!1,e.add(Y);let ie=Array.from({length:B},(te,me)=>({r:14+H()*45,h:13+H()*22,w:(.12+H()*.14)*(H()<.5?-1:1),p:H()*7,cx:(H()-.5)*70,cz:(H()-.5)*70})),fe=null,ne=0,re=null,L=new Kn(64),_e=null;function O(te){for(let ye of te)L.add(ye,ye[0],ye[2],ye[0],ye[2]);let me=new st;me.setAttribute("position",new Oe(te.flatMap(ye=>[ye[0],ye[1],ye[2]]),3)),re=new ia(me,new pn({transparent:!0,depthWrite:!1,blending:rr,uniforms:{uNt:Ve.nuit,uE:yr(800),uAir:Ve.air},vertexShader:"uniform float uE,uAir;varying float vA;void main(){vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uE*1.5/max(1.,-m.z),2.2,90.);vA=exp(m.z*uAir*1.5)*mix(.75,1.,smoothstep(300.,30.,-m.z));}",fragmentShader:`uniform float uNt;varying float vA;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);gl_FragColor=vec4(vec3(1.,.62,.28)*(smoothstep(.5,0.,d)*smoothstep(.5,0.,d)*.55+smoothstep(.12,.03,d)*2.6)*uNt*vA,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),re.frustumCulled=!1,re.renderOrder=4,e.add(re)}function ee(te){let me=document.createElement("canvas");me.width=64,me.height=128;let ye=me.getContext("2d");for(let be of[20,44]){let Ce=ye.createRadialGradient(be,108,2,be,80,58);Ce.addColorStop(0,"rgba(255,240,205,.95)"),Ce.addColorStop(.5,"rgba(255,225,170,.28)"),Ce.addColorStop(1,"rgba(255,225,170,0)"),ye.fillStyle=Ce,ye.fillRect(0,0,64,128)}let Se=new oi(me);Se.colorSpace=yt;let Be=new Jn({map:Se,transparent:!0,depthWrite:!1,blending:rr,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-16});_e=new Un(new An(4.6,11).rotateX(-Math.PI/2).rotateY(Math.PI).translate(0,.12,7),Be,te),_e.frustumCulled=!1,_e.renderOrder=3,_e.count=0,e.add(_e)}let le=0,ve=0,ue=[],S=[],T=0,Q=new tt;function se(te,{S:me,traffic:ye,stalls:Se,h:Be,onSlope:be}){let Ce=me.mode==="ride";if(rt.moment==="cycle")Ce&&(o=(o+te*24/FM*(o>19||o<5?2:1))%24);else{let $=b0[rt.moment]-o;f?o=b0[rt.moment]:($>12&&($-=24),$<-12&&($+=24),o=(o+Re($,-te*3,te*3)+24)%24)}rt.pluie&&Ce?(u-=te,u<=0&&(c=c?0:1,u=c?55+Math.random()*50:260+Math.random()*260)):!rt.pluie&&!pe&&(c=0),pe&&(pe-=te,c=1,pe<=0&&(pe=0,c=0)),a+=Re(c-a,-te/14,te/9),h+=Re((a>.4?1:0)-h,-te/70,te/12),Ve.pluie.value=zs(.35,.9,a),Ve.mouille.value=h,N.visible=Ce&&Ve.pluie.value>.01,(f||Math.abs(o-l)>.035)&&(l=o,v(o),se.pas=!0),E(o),me.mode!=="load"&&w(),f=!1,Ve.temps.value=me.t%1e3;let ze=me.x,We=me.z,He=n.getDrawingBufferSize(new Ae).y/(2*Math.tan(t.fov*Math.PI/360));ce.material.uniforms.uE.value=He,re&&(re.material.uniforms.uE.value=He,re.visible=Ve.nuit.value>.03);let ct=Ve.nuit.value;if(ct>.02&&(le-=te)<=0&&re){le=.2;let $=ze+Math.sin(me.a)*10,we=We+Math.cos(me.a)*10,de=[...L.near($,we,64)].map(Ie=>[Math.hypot(Ie[0]-$,Ie[2]-we),Ie]).sort((Ie,Ue)=>Ie[0]-Ue[0]),Ee=de[6]?de[6][0]:64;for(let Ie=0;Ie<6;Ie++){let Ue=Ve.lampes.value[Ie];de[Ie]?Ue.set(de[Ie][1][0],de[Ie][1][1]-.15,de[Ie][1][2],5.5*zs(Ee+.1,Ee-14,de[Ie][0])||0):Ue.set(0,-999,0,0)}}if(Ce?(Ve.phare.value.set(ze+Math.sin(me.a)*.75,me.y+1,We+Math.cos(me.a)*.75),Ve.phareD.value.set(Math.sin(me.a-me.st*.3),-.13+Math.sin(me.pitch),Math.cos(me.a-me.st*.3)).normalize()):Ve.phare.value.y=-999,_e){let $=0;if(ct>.25&&Be<200)for(let we of ye.cars)we.R&&Math.hypot(we.x-ze,we.z-We)<130&&$<_e.instanceMatrix.count&&_e.setMatrixAt($++,be(we.x,we.z,we.a,.1));_e.count=$,_e.instanceMatrix.needsUpdate=!0,_e.material.color.setScalar(ct*1.3)}let it=rt.particules;if(ce.visible=it,Y.visible=it&&Be<400&&a<.5,!it)return;if((ve-=te)<=0&&(ve=1.2,ue=[],S=[],Ce)){for(let $=0;$<6.28;$+=.2)for(let we of[8,18,30,44]){let de=ze+Math.cos($)*we,Ee=We+Math.sin($)*we,Ie=De(de,Ee);Ie<.35&&Ie>-.5&&ue.push([de,Ee])}if(Se){let $=0;for(let we of Se.h.near(ze,We,70))++$%9===0&&S.length<4&&S.push(we)}}if(Ce){let $=Math.abs(me.v);if((me.off||me.road&&me.road.s.c>=3)&&$>2&&h<.3&&Math.random()<te*$*3&&X(ze-Math.sin(me.a)*.6+(Math.random()-.5)*.3,me.y+.05,We-Math.cos(me.a)*.6,(Math.random()-.5)*.7,.35+Math.random()*.4,(Math.random()-.5)*.7,1.6,.35,1.1,[.95,.78,.58],.28),h>.5&&$>3&&Math.random()<te*$*4&&X(ze+Math.sin(me.a)*.6,me.y+.05,We+Math.cos(me.a)*.6,(Math.random()-.5)*1.8,1+Math.random(),(Math.random()-.5)*1.8,.5,.1,.2,[1,1.05,1.1],.4),ue.length&&Math.random()<te*7){let[de,Ee]=ue[Math.random()*ue.length|0];for(let Ie=0;Ie<4;Ie++)X(de+Math.random()*2-1,.15,Ee+Math.random()*2-1,Math.random()-.5,1.1+Math.random()*1.5,Math.random()-.5,1.3,.4,.9,[1.2,1.25,1.3],.35)}for(let de of S)Math.random()<te*3.2&&X(de[0]+.5,de[1]+1.1,de[2]+.3,.25+Math.random()*.2,.75+Math.random()*.3,Math.random()*.2-.1,4.2,.28,.75,[.8,.8,.84],.17)}for(let $=0;$<D;$++){let we=A[$];we.t+=te;let de=we.t/we.d;if(de>=1){F[$*4+3]=0,K[$]=0;continue}we.x+=(we.vx+.25)*te,we.z+=we.vz*te,we.y+=we.vy*te,we.d<1.5&&(we.vy-=(we.d<1?6:2.2)*te),q[$*3]=we.x,q[$*3+1]=we.y,q[$*3+2]=we.z,K[$]=we.s+we.g*de,F[$*4]=we.c[0],F[$*4+1]=we.c[1],F[$*4+2]=we.c[2],F[$*4+3]=we.a*Math.min(1,de*6)*(1-de)}G.attributes.position.needsUpdate=G.attributes.c.needsUpdate=G.attributes.s.needsUpdate=!0,(fe===null||Math.hypot(fe-ze,ne-We)>170)&&(fe=ze,ne=We),fe=Ge(fe,ze,te*.05),ne=Ge(ne,We,te*.05);let Ut=Math.max(0,De(fe,ne));ie.forEach(($,we)=>{let de=$.p+me.t*$.w,Ee=fe+$.cx+Math.cos(de)*$.r,Ie=ne+$.cz+Math.sin(de)*$.r;z.setXYZW(we,Ee,Ut+$.h+Math.sin(me.t*.3+we)*2,Ie,Math.atan2(-Math.sin(de)*$.w,Math.cos(de)*$.w)),j.setX(we,$.p/7)}),z.needsUpdate=j.needsUpdate=!0}let pe=0;return{update:se,preparer:I,poserLampes:O,creerFaisceaux:ee,pleuvoir:()=>{pe=75},cacher:[N,ce,Y],get heure(){return o},set heure(te){o=te},regler:(te,me,ye)=>{o=te,me!==void 0&&(a=me,c=me>.5?1:0,h=ye??me,me>.5?pe=1e6:pe=0)},get pluie(){return a}}}var ks,yr,ba,mt,Il,b0,FM,BM,OM,S0=_n(()=>{jn();ui();Hs();pl();xa();ks=new W(-.62,.6,.36).normalize(),yr=n=>({value:n}),ba=(n=0,e=0,t=0)=>({value:new W(n,e,t)}),mt={Z:ba(),M:ba(),H:ba(),S:ba(),G:ba(),jour:yr(1),gris:yr(0),disque:yr(1)},Il=[[0,[.005,.009,.026],[.01,.018,.045],[.022,.032,.058],[.55,.68,1],.75,[.34,.44,.8],[.2,.21,.28],1,1.32,1,1e-4],[4.9,[.006,.012,.034],[.014,.022,.055],[.035,.04,.07],[.55,.68,1],.65,[.34,.44,.8],[.2,.21,.28],1,1.32,1,12e-5],[5.6,[.03,.06,.17],[.17,.18,.3],[.56,.33,.26],[1,.45,.25],0,[.5,.52,.78],[.26,.22,.22],.9,1.18,.7,16e-5],[6.4,[.06,.15,.4],[.33,.42,.56],[.9,.62,.42],[1,.56,.3],2.2,[.62,.7,.92],[.42,.34,.27],1.25,1.06,.08,17e-5],[8,[.08,.23,.53],[.3,.53,.77],[.64,.69,.7],[1,.8,.58],3.9,[.7,.82,.98],[.56,.48,.38],1.25,1.05,0,1e-4],[11,[.085,.25,.56],[.3,.56,.8],[.54,.65,.72],[1,.9,.75],4.3,[.7,.83,.98],[.6,.52,.4],1.35,1.02,0,7e-5],[15,[.085,.25,.56],[.3,.56,.8],[.55,.65,.715],[1,.84,.62],4.2,[.7,.83,.98],[.6,.52,.4],1.35,1.04,0,7e-5],[16.8,[.07,.2,.46],[.4,.5,.61],[.9,.7,.48],[1,.66,.36],3.9,[.7,.74,.9],[.56,.44,.32],1.2,1.08,0,11e-5],[17.7,[.05,.11,.3],[.5,.36,.37],[1.02,.5,.23],[1,.44,.18],2.5,[.68,.6,.76],[.46,.32,.25],1.15,1.1,.18,15e-5],[18.4,[.022,.045,.14],[.24,.15,.24],[.56,.24,.19],[1,.32,.14],0,[.48,.44,.74],[.24,.19,.21],.85,1.2,.72,15e-5],[19.3,[.006,.012,.034],[.014,.022,.055],[.04,.04,.075],[.55,.68,1],.65,[.34,.44,.8],[.2,.21,.28],1,1.32,1,11e-5],[24,[.005,.009,.026],[.01,.018,.045],[.022,.032,.058],[.55,.68,1],.75,[.34,.44,.8],[.2,.21,.28],1,1.32,1,1e-4]],b0={matin:7.2,jour:14.6,coucher:17.55,nuit:21},FM=1440,BM=n=>`varying vec3 d;uniform sampler2D uC;uniform float uT,uNt,uGr,uDi;uniform vec3 uS,uZ,uM,uH,uSc,uG;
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
}`,OM="varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}"});function R0(n){let e=Xf(n);if(!e)return[];let t=i=>{let s=Xf(i.nom);return s.startsWith(e)?0:s.includes(" "+e)?1:s.includes(e)?2:Xf(i.pays).startsWith(e)?3:9};return _r.map(i=>[t(i),i]).filter(i=>i[0]<9).sort((i,s)=>i[0]-s[0]).slice(0,9).map(i=>i[1])}function C0(){let n="";try{n=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}let e=_r.filter(s=>s.tz===n),t=e[0]&&e[0].pays,i=t==="Comores"?["moroni","mutsamudu","fomboni","mitsamiouli","domoni","foumbouni"]:t==="France"?["paris","marseille","lyon","toulouse","dunkerque","nantes"]:[...e.slice(0,4).map(s=>s.id),"moroni","paris","marseille"];return[...new Set(i)].slice(0,6).map(s=>_r.find(r=>r.id===s))}function I0(n){let e=_r.find(t=>t.id===n);e&&(fn={...fn,id:e.id,nom:e.nom.replace(" (La R\xE9union)",""),lat:e.lat,lon:e.lon,tz:e.tz,methode:fn.methodeChoisie?fn.methode:e.m,geo:!1,choisi:!0},Dl())}function L0(n,e){let t="UTC";try{t=Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{}fn={...fn,id:"geo",nom:"ta position",lat:Math.round(n*100)/100,lon:Math.round(e*100)/100,tz:t,methode:fn.methodeChoisie?fn.methode:Math.abs(n)>35?"12":"18",geo:!0,choisi:!0},Dl()}function D0(n){Mr[n]&&(fn.methode=n,fn.methodeChoisie=!0,Dl())}function U0(n,e){n in fn.adj&&(fn.adj[n]=Math.max(-30,Math.min(30,fn.adj[n]+e)),Dl())}function WM(n){let e=n-2451545,t=Ea(357.529+.98560028*e,360),i=Ea(280.459+.98564736*e,360),s=Ea(i+1.915*Math.sin(zi(t))+.02*Math.sin(zi(2*t)),360),r=23.439-36e-8*e,o=Ea(Ll(Math.atan2(Math.cos(zi(r))*Math.sin(zi(s)),Math.cos(zi(s))))/15,24);return{dec:Ll(Math.asin(Math.sin(zi(r))*Math.sin(zi(s)))),eqt:i/15-o}}function $f(n,e){let t=A0[n]||(A0[n]=new Intl.DateTimeFormat("en-US",{timeZone:n,hourCycle:"h23",weekday:"short",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})),i={};for(let s of t.formatToParts(new Date(e)))i[s.type]=s.value;return i}function qM(n,e){let t=$f(n,e);return Math.round((Date.UTC(+t.year,+t.month-1,+t.day,+t.hour%24,+t.minute,+t.second)-Math.floor(e/1e3)*1e3)/6e4)}function XM(n,e,t,i,s){let r=Mr[i.methode]||Mr[18],o=i.lat,a=n,c=e;c<=2&&(a--,c+=12);let u=Math.floor(a/100),h=2-u+Math.floor(u/4),l=Math.floor(365.25*(a+4716))+Math.floor(30.6001*(c+1))+t+h-1524.5-i.lon/360,f=M=>WM(l+M/24),d=Ea(12-f(12).eqt,24)+s-i.lon/15,p=(M,R)=>{let I=zi(f(R).dec),w=zi(o);return Ll(Math.acos((-Math.sin(zi(M))-Math.sin(I)*Math.sin(w))/(Math.cos(I)*Math.cos(w))))/15},g=M=>{let R=f(M).dec,I=-Ll(Math.atan(1/(1+Math.tan(zi(Math.abs(o-R))))));return p(I,M)},x=d-p(.833,6),m=d+p(.833,18),_=d-p(r.f,5),y=d+p(r.i,19.5),v=24-(m-x);(!isFinite(_)||x-_>r.f/60*v)&&(_=x-r.f/60*v),(!isFinite(y)||y-m>r.i/60*v)&&(y=m+r.i/60*v);let E=i.adj||{};return{fajr:_+(E.fajr||0)/60,dhuhr:d+(1+(E.dhuhr||0))/60,asr:d+g(15.5)+(E.asr||0)/60,maghrib:m+(1+(E.maghrib||0))/60,isha:y+(E.isha||0)/60,lever:x,coucher:m}}function N0(n=Date.now(),e=fn){let t=[];for(let i of[-1,0,1]){let s=$f(e.tz,n+i*864e5),r=+s.year,o=+s.month,a=+s.day,c=s.weekday==="Fri",u=qM(e.tz,Date.UTC(r,o-1,a,12)),h=XM(r,o,a,e,u/60),l=Date.UTC(r,o-1,a)-u*6e4;for(let f in To){let d=l+Math.round(h[f]*60)*6e4,p=f==="dhuhr"&&c?VM:kM[f];t.push({n:f,nom:f==="dhuhr"&&c?"Jumu\u2019a":To[f],debut:d,fin:d+p*6e4})}}return t.sort((i,s)=>i.debut-s.debut)}function z0(n=Date.now(),e=fn){if(!e.choisi)return null;for(let t of N0(n,e)){if(n>=t.debut&&n<t.fin)return{ferme:t};if(n>=t.debut-GM*6e4&&n<t.debut)return{bientot:t}}return null}var To,HM,_r,Xf,Mr,kM,VM,GM,P0,Yf,fn,Dl,br,wa,zi,Ll,Ea,A0,F0,So,Zf=_n(()=>{To={fajr:"Fajr",dhuhr:"Dhuhr",asr:"Asr",maghrib:"Maghrib",isha:"Isha"},HM=[["Comores","18","Indian/Comoro",[["moroni","Moroni",-11.7037,43.2516],["mutsamudu","Mutsamudu",-12.1675,44.3994],["fomboni","Fomboni",-12.28,43.7425],["mitsamiouli","Mitsamiouli",-11.3847,43.2844],["foumbouni","Foumbouni",-11.8658,43.4953],["mbeni","Mb\xE9ni",-11.49,43.37],["iconi","Iconi",-11.7486,43.2375],["itsandra","Itsandra",-11.675,43.255],["mitsoudje","Mitsoudj\xE9",-11.8,43.29],["domoni","Domoni",-12.2567,44.5317],["ouani","Ouani",-12.1322,44.4261],["sima","Sima",-12.1958,44.275],["nioumachoua","Nioumachoua",-12.3606,43.7153]]],["Mayotte","18","Indian/Mayotte",[["mamoudzou","Mamoudzou",-12.7806,45.2278],["dzaoudzi","Dzaoudzi",-12.788,45.2822],["chirongui","Chirongui",-12.928,45.148]]],["La R\xE9union","18","Indian/Reunion",[["reunion","Saint-Denis (La R\xE9union)",-20.8823,55.4504],["saint-pierre-la-reunion","Saint-Pierre (La R\xE9union)",-21.3393,55.4781],["saint-paul-la-reunion","Saint-Paul (La R\xE9union)",-21.0096,55.2707],["le-tampon","Le Tampon",-21.2777,55.5154]]],["France","12","Europe/Paris",[["paris","Paris",48.8566,2.3522],["marseille","Marseille",43.2965,5.3698],["lyon","Lyon",45.764,4.8357],["toulouse","Toulouse",43.6047,1.4442],["dunkerque","Dunkerque",51.0343,2.3768],["lille","Lille",50.6292,3.0573],["nantes","Nantes",47.2184,-1.5536],["nice","Nice",43.7102,7.262],["bordeaux","Bordeaux",44.8378,-.5792],["strasbourg","Strasbourg",48.5734,7.7521],["montpellier","Montpellier",43.6108,3.8767],["rennes","Rennes",48.1173,-1.6778],["reims","Reims",49.2583,4.0317],["le-havre","Le Havre",49.4944,.1079],["rouen","Rouen",49.4432,1.0999],["saint-etienne","Saint-\xC9tienne",45.4397,4.3872],["toulon","Toulon",43.1242,5.928],["grenoble","Grenoble",45.1885,5.7245],["dijon","Dijon",47.322,5.0415],["angers","Angers",47.4784,-.5632],["nimes","N\xEEmes",43.8367,4.3601],["avignon","Avignon",43.9493,4.8055],["clermont-ferrand","Clermont-Ferrand",45.7772,3.087],["le-mans","Le Mans",48.0061,.1996],["tours","Tours",47.3941,.6848],["orleans","Orl\xE9ans",47.903,1.9093],["amiens","Amiens",49.8941,2.2958],["limoges","Limoges",45.8336,1.2611],["metz","Metz",49.1193,6.1757],["nancy","Nancy",48.6921,6.1844],["mulhouse","Mulhouse",47.7508,7.3359],["besancon","Besan\xE7on",47.2378,6.0241],["caen","Caen",49.1829,-.3707],["brest","Brest",48.3904,-4.4861],["perpignan","Perpignan",42.6887,2.8948],["poitiers","Poitiers",46.5802,.3404],["la-rochelle","La Rochelle",46.1603,-1.1511],["pau","Pau",43.2951,-.3708],["valence","Valence",44.9334,4.8924],["evreux","\xC9vreux",49.0241,1.1508],["chartres","Chartres",48.4439,1.489],["troyes","Troyes",48.2973,4.0744]]],["Belgique","12","Europe/Brussels",[["bruxelles","Bruxelles",50.8503,4.3517],["liege","Li\xE8ge",50.6326,5.5797],["anvers","Anvers",51.2194,4.4025]]],["Suisse","18","Europe/Zurich",[["geneve","Gen\xE8ve",46.2044,6.1432],["lausanne","Lausanne",46.5197,6.6323],["zurich","Zurich",47.3769,8.5417]]],["Royaume-Uni","18","Europe/London",[["londres","Londres",51.5074,-.1278],["birmingham","Birmingham",52.4862,-1.8904],["manchester","Manchester",53.4808,-2.2426]]],["Allemagne","18","Europe/Berlin",[["berlin","Berlin",52.52,13.405],["francfort","Francfort",50.1109,8.6821],["cologne","Cologne",50.9375,6.9603]]],["Pays-Bas","18","Europe/Amsterdam",[["amsterdam","Amsterdam",52.3676,4.9041]]],["Espagne","18","Europe/Madrid",[["madrid","Madrid",40.4168,-3.7038],["barcelone","Barcelone",41.3874,2.1686]]],["Italie","18","Europe/Rome",[["rome","Rome",41.9028,12.4964],["milan","Milan",45.4642,9.19]]],["Madagascar","18","Indian/Antananarivo",[["antananarivo","Antananarivo",-18.8792,47.5079],["majunga","Majunga",-15.7167,46.3167],["diego-suarez","Diego-Suarez",-12.2787,49.2917],["nosy-be","Nosy Be",-13.4,48.27]]],["Tanzanie","18","Africa/Dar_es_Salaam",[["dar-es-salam","Dar es Salam",-6.7924,39.2083],["zanzibar","Zanzibar",-6.1659,39.2026]]],["Kenya","18","Africa/Nairobi",[["mombasa","Mombasa",-4.0435,39.6682],["nairobi","Nairobi",-1.2921,36.8219]]],["Maurice","18","Indian/Mauritius",[["port-louis","Port-Louis",-20.1609,57.5012]]],["S\xE9n\xE9gal","18","Africa/Dakar",[["dakar","Dakar",14.7167,-17.4677]]],["C\xF4te d\u2019Ivoire","18","Africa/Abidjan",[["abidjan","Abidjan",5.36,-4.0083]]],["Mali","18","Africa/Bamako",[["bamako","Bamako",12.6392,-8.0029]]],["Maroc","18","Africa/Casablanca",[["casablanca","Casablanca",33.5731,-7.5898],["rabat","Rabat",34.0209,-6.8416]]],["Alg\xE9rie","18","Africa/Algiers",[["alger","Alger",36.7538,3.0588],["oran","Oran",35.6971,-.6308]]],["Tunisie","18","Africa/Tunis",[["tunis","Tunis",36.8065,10.1815]]],["\xC9mirats","18","Asia/Dubai",[["dubai","Duba\xEF",25.2048,55.2708]]],["Turquie","18","Europe/Istanbul",[["istanbul","Istanbul",41.0082,28.9784]]],["Canada","15","America/Toronto",[["montreal","Montr\xE9al",45.5019,-73.5674],["ottawa","Ottawa",45.4215,-75.6972],["toronto","Toronto",43.6532,-79.3832]]],["\xC9tats-Unis","15","America/New_York",[["new-york","New York",40.7128,-74.006]]]],_r=HM.flatMap(([n,e,t,i])=>i.map(([s,r,o,a])=>({id:s,nom:r,lat:o,lon:a,tz:t,m:e,pays:n}))),Xf=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();Mr={18:{f:18,i:17,nom:"18\xB0 / 17\xB0",info:"Ligue islamique mondiale, courant aux Comores"},15:{f:15,i:15,nom:"15\xB0 / 15\xB0",info:"Interm\xE9diaire"},12:{f:12,i:12,nom:"12\xB0 / 12\xB0",info:"Courant dans les mosqu\xE9es de France"}},kM={fajr:30,dhuhr:30,asr:30,maghrib:25,isha:30},VM=75,GM=10,P0="mv_lieu",Yf=()=>({..._r.find(n=>n.id==="moroni"),methode:"18",adj:{fajr:0,dhuhr:0,asr:0,maghrib:0,isha:0},choisi:!1}),fn=(()=>{try{let n=JSON.parse(localStorage.getItem(P0));if(n&&isFinite(n.lat)&&isFinite(n.lon)&&n.tz)return{...Yf(),...n,adj:{...Yf().adj,...n.adj}}}catch{}return Yf()})(),Dl=()=>{try{localStorage.setItem(P0,JSON.stringify(fn))}catch{}},br=()=>fn;wa=(n=fn)=>n.geo?"heure locale":`heure de ${n.nom}`,zi=n=>n*Math.PI/180,Ll=n=>n*180/Math.PI,Ea=(n,e)=>(n-=e*Math.floor(n/e),n<0?n+e:n);A0={};F0=(n=Date.now(),e=fn)=>N0(n,e).find(t=>t.debut>n),So=(n,e=fn)=>{let t=$f(e.tz,n);return+t.hour%24+" h "+t.minute}});function Kf(n){jf=n||null,Er=!br().choisi,Ul(),Ao("#lieu").hidden=!1}function Jf(){Ao("#lieu").hidden=!0,jf&&jf()}function Ul(){let n=Ao("#lieu");n.innerHTML="";let e=br(),t=Ht("div",{className:"lieu-in"});t.append(Ht("h2",{textContent:Er?"Tu joues d\u2019o\xF9 ?":"Heures de pri\xE8re"}),Ht("p",{textContent:Er?"Touche ta ville. Le jeu fera une pause aux heures de pri\xE8re de chez toi.":"Le jeu fait une pause pendant chaque pri\xE8re, \xE0 l\u2019heure de ton lieu. Une bande jaune te pr\xE9vient 10 minutes avant."}));let i=()=>{if(Er){Er=!1,t.innerHTML="",t.append(Ht("h2",{textContent:"C\u2019est not\xE9"}),Ht("p",{className:"lieu-etat",textContent:B0()}),Ht("small",{textContent:"Tu peux changer de ville ou r\xE9gler les minutes dans la carte (bouton rond en haut \xE0 droite)."}),Ht("button",{className:"lieu-ok",textContent:"Jouer",onclick:()=>{clearTimeout(h),Jf()}}));let h=setTimeout(()=>{!Ao("#lieu").hidden&&t.isConnected&&Jf()},3500)}else Ul()},s=Ht("p",{className:"lieu-msg"});Er||t.append(Ht("p",{className:"lieu-etat",textContent:B0()+` (${wa()}).`}));let r=Ht("div",{className:"lieu-villes"}),o=h=>{r.innerHTML="";for(let l of h){let f=Ht("button",{textContent:l.nom});e.choisi&&e.id===l.id&&(f.className="on"),f.onclick=()=>{I0(l.id),i()},r.append(f)}h.length||r.append(Ht("small",{textContent:"Ville pas trouv\xE9e. Prends la plus proche, ou utilise ta position."}))},a=()=>{let h=C0();if(e.choisi&&!e.geo&&!h.some(l=>l.id===e.id)){let l=_r.find(f=>f.id===e.id);l&&h.unshift(l)}o(h)};a();let c=Ht("input",{type:"search",className:"lieu-q",placeholder:"Une autre ville\u2026",autocomplete:"off",ariaLabel:"Chercher une ville"});c.oninput=()=>c.value.trim()?o(R0(c.value)):a(),c.onkeydown=h=>{if(h.stopPropagation(),h.key==="Enter"){let l=r.querySelector("button");c.value.trim()&&l&&l.click()}};let u=Ht("button",{className:"lieu-geo",textContent:"Utiliser ma position"});if(u.onclick=()=>{if(!navigator.geolocation){s.textContent="Ton appareil ne donne pas sa position. Choisis une ville.";return}s.textContent="Recherche de ta position\u2026",navigator.geolocation.getCurrentPosition(h=>{L0(h.coords.latitude,h.coords.longitude),i()},()=>{s.textContent="Position refus\xE9e ou introuvable. Touche une ville, m\xEAme juste proche de chez toi."},{timeout:12e3,maximumAge:36e5})},t.append(r,c,u,s,Ht("small",{textContent:"Ta position reste sur ton appareil. Elle n\u2019est envoy\xE9e nulle part."})),!Er){let h=Ht("details");h.append(Ht("summary",{textContent:"R\xE9gler les horaires sur ta mosqu\xE9e"}),Ht("p",{textContent:"Les horaires changent un peu selon les mosqu\xE9es. Choisis la m\xE9thode, puis avance ou recule chaque pri\xE8re de quelques minutes."}));let l=Ht("div",{className:"lieu-meth"});for(let d in Mr){let p=Ht("button",{textContent:Mr[d].nom,title:Mr[d].info});e.methode===d&&(p.className="on"),p.onclick=()=>{D0(d),Ul(),Ao("#lieu details").open=!0},l.append(p)}h.append(l,Ht("small",{textContent:"18\xB0/17\xB0 : Comores. 12\xB0/12\xB0 : beaucoup de mosqu\xE9es de France."}));let f=Ht("div",{className:"lieu-adj"});for(let d in To){let p=e.adj[d]||0,g=(x,m)=>{let _=Ht("button",{textContent:x,ariaLabel:`${x==="\u2212"?"Reculer":"Avancer"} ${To[d]} d\u2019une minute`});return _.onclick=()=>{U0(d,m),Ul(),Ao("#lieu details").open=!0},_};f.append(Ht("span",{textContent:To[d]}),g("\u2212",-1),Ht("b",{textContent:(p>0?"+":"")+p+" min"}),g("+",1))}h.append(f),t.append(h,Ht("button",{className:"lieu-ok",textContent:"C\u2019est bon",onclick:Jf}))}n.append(t)}var Ao,Ht,jf,Er,O0,B0,H0=_n(()=>{Zf();Ao=n=>document.querySelector(n),Ht=(n,e={},...t)=>{let i=Object.assign(document.createElement(n),e);return i.append(...t),i},jf=null,Er=!1;O0=()=>!br().choisi;B0=()=>{let n=br(),e=F0();return`${n.geo?"Ta position":n.nom} \xB7 prochaine pri\xE8re : ${e.nom} \xE0 ${So(e.debut)}`}});function k0(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},u={},h=[],l=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,y=a.length;_<y;_++){let v=a[_],E=n.attributes[v];c[v]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);let M=n.morphAttributes[v];M&&(u[v]||(u[v]=[]),M.forEach((R,I)=>{let w=new R.array.constructor(R.count*R.itemSize);u[v][I]=new R.constructor(w,R.itemSize,R.normalized)}))}let d=e*.5,p=Math.log10(1/e),g=Math.pow(10,p),x=d*g;for(let _=0;_<r;_++){let y=i?i.getX(_):_,v="";for(let E=0,M=a.length;E<M;E++){let R=a[E],I=n.getAttribute(R),w=I.itemSize;for(let b=0;b<w;b++)v+=`${~~(I[l[b]](y)*g+x)},`}if(v in t)h.push(t[v]);else{for(let E=0,M=a.length;E<M;E++){let R=a[E],I=n.getAttribute(R),w=n.morphAttributes[R],b=I.itemSize,C=c[R],H=u[R];for(let Z=0;Z<b;Z++){let J=l[Z],N=f[Z];if(C[N](o,I[J](y)),w)for(let D=0,q=w.length;D<q;D++)H[D][N](o,w[D][J](y))}}t[v]=o,h.push(o),o++}}let m=n.clone();for(let _ in n.attributes){let y=c[_];if(m.setAttribute(_,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),_ in u)for(let v=0;v<u[_].length;v++){let E=u[_][v];m.morphAttributes[_][v]=new E.constructor(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)}}return m.setIndex(h),m}var V0=_n(()=>{});function Tr(n,{loin:e=!1}={}){let t=e?$M:YM,i=Co[n],s=new nt,r=i.L/2,o=i.w/2,a=i.r+.065,c="#ffffff",u=A=>{let V=r-Math.abs(A),G=A>0,ce=G?.42:.26,X=G?.66:.8;return o*(1-.045*(A/r)**2)*(V<ce?Ge(X,1,Math.sqrt(Math.max(0,1-(1-V/ce)**2))):1)},h=A=>{let V=r-Math.abs(A),G=.2;return V<G?Math.sqrt(Math.max(0,1-(1-V/G)**2)):1},l=A=>{let V=Fi(i.haut,A),G=Ge(i.yb,V,.5);return Ge(G+(V-G)*.7,V,h(A))},f=A=>{let V=Fi(i.haut,A),G=Ge(i.yb,V,.5);return Ge(G-(G-i.yb)*.72,i.yb,h(A))},d=(A,V)=>u(A)*Fi(t,Re((V-f(A))/(l(A)-f(A)),0,1)),p=A=>{for(let V of i.ax){let G=Math.abs(A-V);if(G<=a+1e-6)return i.r+Math.sqrt(Math.max(0,a*a-G*G))-.01}return 0},g=[];for(let A of e?[0,.05,.22]:[0,.012,.04,.09,.15,.22,.32])g.push(-r+A,r-A);let x=e?4:10;for(let A of i.ax){for(let V=0;V<=x;V++)g.push(A+a*Math.cos(V*Math.PI/x));g.push(A-a-.004,A+a+.004)}if(!e){for(let A of i.haut)g.push(A[0]);for(let A=-r+.4;A<r-.35;A+=.26)g.push(A)}g=g.filter(A=>Math.abs(A)<=r+1e-9).sort((A,V)=>A-V).filter((A,V,G)=>!V||A-G[V-1]>.0035);let m=A=>{let V=f(A),G=l(A),ce=p(A),X=[],B=t.map(([U])=>Math.max(V+(G-V)*U,ce));for(let U of B)X.push([d(A,U),Math.min(U,G)]);return X.push([d(A,G)*.55,G+.014],[0,G+.02]),[[0,B[0]],...X]},_=t.length+3,y=(A,V,G,ce,X=0,B=9)=>{let U=[],z=[];g.forEach((fe,ne)=>{let re=m(fe);for(let L of[1,-1])for(let _e=A;_e<=V;_e++){let[O,ee]=re[_e];U.push(L*(O+X),Math.min(ee,B),fe)}});let j=V-A+1;for(let fe=0;fe<g.length-1;fe++)for(let ne=0;ne<2;ne++)for(let re=0;re<j-1;re++){let L=(fe*2+ne)*j+re,_e=L+1,O=L+2*j,ee=O+1;ne?z.push(L,O,_e,_e,O,ee):z.push(L,_e,O,_e,ee,O)}let Y=new st;Y.setAttribute("position",new Oe(U,3)),Y.setIndex(z),Y.computeVertexNormals();let ie=Y.attributes.normal;for(let fe=0;fe<ie.count;fe++)ie.getX(fe)**2+ie.getY(fe)**2+ie.getZ(fe)**2<.5&&ie.setXYZ(fe,Math.sign(U[fe*3])||0,U[fe*3]?0:1,0);s.piece(Y,G,null,ce)};if(y(1,_-1,c,Pe.peinture),y(0,1,"#0d0d0e"),i.bas&&!e){let A=i.yb+i.bas,V=[],G=[],ce=g;ce.forEach(B=>{let U=Math.max(f(B),p(B)),z=Math.max(U+.055,Math.min(A,l(B)-.1));for(let j of[1,-1])for(let Y of[U,(U+z)/2,z])V.push(j*(d(B,Y)+.014),Y,B)});for(let B=0;B<ce.length-1;B++)for(let U=0;U<2;U++)for(let z=0;z<2;z++){let j=B*6+U*3+z,Y=j+1,ie=j+6,fe=ie+1;U?G.push(j,ie,Y,Y,ie,fe):G.push(j,Y,ie,Y,fe,ie)}let X=new st;X.setAttribute("position",new Oe(V,3)),X.setIndex(G),X.computeVertexNormals(),s.piece(X,Ta,null)}for(let A of[1,-1]){let V=A*r,G=m(V),ce=[],X=[],B=(G[0][1]+G[G.length-1][1])/2;ce.push(0,B,V);let U=[...G.map(j=>[j[0],j[1]]),...G.slice(1,-1).reverse().map(j=>[-j[0],j[1]])];for(let j of U)ce.push(j[0],j[1],V);for(let j=0;j<U.length;j++){let Y=1+j,ie=1+(j+1)%U.length;A>0?X.push(0,Y,ie):X.push(0,ie,Y)}let z=new st;z.setAttribute("position",new Oe(ce,3)),z.setIndex(X),z.computeVertexNormals(),s.piece(z,c,null,Pe.peinture)}let v=i.cab,E=v[0][1],M=Math.max(...v.map(A=>A[1])),R=o*.93,I=o*i.kp,w=A=>Ge(R,I,Math.pow(Re((A-E)/(M-E),0,1),1.25)),b=i.toit||c,C=(A,V,G,ce,X,B,U)=>{let z=[],j=[];A.forEach(([ie,fe],ne)=>{let re=A[Math.max(0,ne-1)],L=A[Math.min(A.length-1,ne+1)],_e=Math.hypot(L[0]-re[0],L[1]-re[1])||1,O=-(L[1]-re[1])/_e*-1,ee=(L[0]-re[0])/_e,le=-(L[1]-re[1])/_e,ve=w(fe)-V;for(let[ue,S]of[[1,0],[.86,.02],[0,.034],[-.86,.02],[-1,0]]){let T=S+G;z.push(ue*ve,fe+ee*T,ie+le*T)}});for(let ie=0;ie<A.length-1;ie++)for(let fe=0;fe<4;fe++){let ne=ie*5+fe,re=ne+1,L=ne+5,_e=L+1;j.push(ne,re,L,re,_e,L)}let Y=new st;Y.setAttribute("position",new Oe(z,3)),Y.setIndex(j),Y.computeVertexNormals(),s.piece(Y,ce,null,X)};C(v,0,0,b,Pe.peinture);let H=(A,V,G,ce)=>{let X=A.map(U=>new Ae(U[0],U[1])),B=gi.triangulateShape(X,[]);for(let U of[1,-1]){let z=[],j=[];for(let ie of A)z.push(U*(w(ie[1])+V),ie[1],ie[0]);for(let[ie,fe,ne]of B){let re=A[ie],L=A[fe],_e=A[ne];((L[1]-re[1])*(_e[0]-re[0])-(L[0]-re[0])*(_e[1]-re[1]))*U>0?j.push(ie,fe,ne):j.push(ie,ne,fe)}let Y=new st;Y.setAttribute("position",new Oe(z,3)),Y.setIndex(j),Y.computeVertexNormals(),s.piece(Y,G,null,ce)}};if(H(v,0,i.toit?c:b,Pe.peinture),i.toit&&H(v.filter(A=>A[1]>M-.17).concat([]),.004,i.toit,Pe.peinture),e)for(let A of i.vit)H(A,.012,Ro,Pe.verre);else for(let A of i.vit){let V=A.reduce((ce,X)=>ce+X[0],0)/A.length,G=A.reduce((ce,X)=>ce+X[1],0)/A.length;H(A.map(ce=>[V+(ce[0]-V)*1.07,G+(ce[1]-G)*1.08]),.007,vn),H(A,.013,Ro,Pe.verre)}let Z=(A,V,G)=>[Ge(A[0],V[0],G),Ge(A[1],V[1],G)],J=v.length;C([Z(v[J-2],v[J-1],.02),Z(v[J-2],v[J-1],.5),Z(v[J-2],v[J-1],.94)],.075,.01,Ro,Pe.verre);{let A=v[0],V=v[1],G=v[2];C(i.benne||i.galerie||i.secours?[Z(A,V,.18),Z(A,V,.9)]:[Z(A,V,.12),Z(A,V,.95),Z(V,G,.75)],.12,.012,Ro,Pe.verre)}if(e){let A=Fi(i.haut,r)-.14,V=Fi(i.haut,-r)-.14;for(let G of[1,-1]){s.piece(Ye(.36,.13,.05),"#dfe5e4",k(G*(o*.62),A,r-.005,0,G*.25),Pe.phare),s.piece(Ye(.22,.2,.05),"#b3140e",k(G*(o*.68),V,-r+.005,0,G*-.25),Pe.feu);for(let ce of i.ax)s.piece(gt(i.r,i.r,.2,10),vs,k(G*(o-.115),i.r,ce,0,0,et)),s.piece(gt(i.r*.6,i.r*.6,.012,8),"#8d9194",k(G*(o-.008),i.r,ce,0,0,et));s.piece(Ye(.12,.1,.1),c,k(G*(o+.075),E+.1,v[v.length-1][0]-.2),Pe.peinture)}return s.piece(Ye(i.w*.6,.12,.03),vn,k(0,i.prise[2],r)),s.piece(Ye(.46,.1,.02),"#f0c93a",k(0,.55,-r-.012)),i.secours&&s.piece(gt(.33,.33,.2,10),vs,k(-.06,.98,-r-.08,et)),i.galerie&&s.piece(Ye(1.24,.02,2.3),Rt,k(0,M+.12,-.75),Pe.chrome),i.benne&&s.piece(Ye(i.w-.3,.03,1.56),"#17181a",k(0,1.082,-1.64)),s.geo()}let N=(A,V,G=0)=>d(A,V)+G,D=(A,V,G,ce,X,B=Ta,U)=>{let z=Math.hypot(G-A,ce-V),j=(A+G)/2,Y=(V+ce)/2;for(let ie of[1,-1])s.piece(Ye(.012,X,z),B,k(ie*(N(j,Y)-.001),Y,j,-Math.atan2(ce-V,G-A)),U)},q=[...new Set(i.vit.slice(0,2).flatMap(A=>[Math.min(...A.map(V=>V[0])),Math.max(...A.map(V=>V[0]))]).map(A=>+A.toFixed(2)))].sort((A,V)=>A-V),F=[q[0]-.03,(q[1]+q[2])/2,q[3]-.02];for(let A of F){let V=Fi(i.haut,A)-.05,G=Math.max(i.yb+(i.bas||.1)+.02,p(A)+.02);if(V-G>.12)for(let ce=0;ce<3;ce++){let X=Ge(G,V,ce/3),B=Ge(G,V,(ce+1)/3);for(let U of[1,-1])s.piece(Ye(.008,B-X,.011),"#2a2c2e",k(U*N(A,(X+B)/2,.001),(X+B)/2,A,0,0,U*Math.atan2(N(A,X)-N(A,B),B-X)))}}for(let A of[F[1]+.16,F[0]+.17])for(let V of[1,-1]){let G=Fi(i.haut,A)-.12;s.piece(Ye(.022,.028,.16),n==="puce"||n==="mina"?vn:c,k(V*N(A,G,.008),G,A),n==="puce"||n==="mina"?.99:Pe.peinture)}i.bande&&D(-1,.56,.95,.56,.05);{let A=v[J-1][0]-.2,V=Fi(i.haut,A)+.1;for(let G of[1,-1])s.piece(new Bt(.058,.085,4,10),c,k(G*(o+.075),V,A,0,0,et,[1,1,.8]),Pe.peinture),s.piece(Ye(.15,.1,.012),Ro,k(G*(o+.075),V,A-.055),Pe.verre),s.piece(Ye(.09,.03,.05),vn,k(G*(o-.02),V-.035,A))}let K=(A,[V,G,ce,X,B],U,z,j,Y,ie=0,fe=1)=>{let ne=[];for(let O=0;O<=9;O++)ne.push([r-V+V*Math.sin(O/9*et),null]);for(let O=1;O<=4;O++)ne.push([r,O/4]);let _e=ne.length;for(let O of[1,-1]){let ee=[],le=[];ne.forEach(([ue,S],T)=>{let Q=T/(_e-1),se=l(A*ue)-ce,pe=Ge(X,B,Math.sin(Math.min(1,Q*1.25)*et)),te=Math.min(1,Math.min(Q,1-Q)*9+.25),me=se-pe/2,ye=pe/2*Math.sqrt(te)-U;for(let Se=0;Se<=2;Se++){let Be=me+ye*Ge(1-2*ie,1-2*fe,Se/2),be=S===null?d(A*ue,Be):Ge(d(A*r,Be),G,S);T===0&&(be=d(A*(ue+U),Be));let Ce=S===null?Re((r-ue)/.25,0,1):0;ee.push(O*(be+z*Ce),Be,A*(ue+z*(1-Ce)+0))}});for(let ue=0;ue<_e-1;ue++)for(let S=0;S<2;S++){let T=ue*3+S,Q=T+1,se=T+3,pe=se+1;O>0==A>0?le.push(T,se,Q,Q,se,pe):le.push(T,Q,se,Q,pe,se)}let ve=new st;ve.setAttribute("position",new Oe(ee,3)),ve.setIndex(le),ve.computeVertexNormals(),s.piece(ve,j,null,Y)}};K(1,i.phare,0,.007,"#23272a",Pe.verre),K(1,i.phare,.014,.013,"#a9b4ba",Pe.chrome);{let[A,V,G,ce,X]=i.phare,B=l(r-.03)-G-X*.5,U=Ge(d(r,B),V,.45);for(let z of[1,-1])s.piece(gt(X*.36,X*.36,.012,16),"#4a5054",k(z*U,B,r+.012,et),Pe.chrome),s.piece(gt(X*.27,X*.27,.016,16),"#eef2ee",k(z*U,B,r+.013,et),Pe.phare)}if(i.jour)for(let A of[1,-1])s.piece(Ye(.05,.2,.03),"#fff6de",k(A*o*.66,.5,r-.02,0,A*.5),Pe.phare);K(-1,i.feu,0,.007,"#5c0b08",.99),K(-1,i.feu,.012,.013,"#b3140e",Pe.feu,0,.62),K(-1,i.feu,.012,.013,"#e6d9cf",Pe.chrome,.68,1);{let[A,V]=i.grille,G=l(r)-V/2-.025;s.piece(Ye(A,V,.03),vn,k(0,G,r));for(let ce=0;ce<3;ce++)s.piece(Ye(A*.97,.011,.036),Rt,k(0,G-V/2+V*(ce+.5)/3,r),Pe.chrome)}{let[A,V,G]=i.prise;s.piece(Ye(A,V,.05),"#101112",k(0,G,r-.012));for(let ce of[1,-1])s.piece(gt(.045,.045,.04,10),Rt,k(ce*(A/2+.12),G,r-.07,et,0,0),Pe.chrome)}s.piece(Ye(.46,.095,.018),"#f4f4ee",k(0,i.prise[2]+i.prise[1]/2+.045,r+.016)),s.piece(Ye(.5,.11,.018),"#f0c93a",k(i.secours?.45:0,i.benne?.62:Ge(i.yb,Fi(i.haut,-r),.5),-r-.012)),s.piece(Ye(i.w*.72,.09,.05),Ta,k(0,i.yb+.13,-r-.004)),s.piece(gt(.025,.025,.12,7),Rt,k(-.45,i.yb+.02,-r+.03,et),Pe.chrome);for(let A of[1,-1])s.piece(Ye(.018,.018,.52),vn,k(A*.28,v[J-1][1]+.035,v[J-1][0]-.02,0,et+A*.12));if(i.barres)for(let A of[1,-1]){s.piece(gt(.017,.017,1.5,6),Rt,k(A*(I-.07),M+.055,-.55,et),Pe.chrome);for(let V of[-1.25,-.55,.15])s.piece(Ye(.03,.07,.05),Ta,k(A*(I-.07),M+.02,V))}if(i.secours&&(s.piece(gt(.33,.33,.2,18),vs,k(-.06,.98,-r-.08,et)),s.piece(gt(.27,.27,.215,14),c,k(-.06,.98,-r-.08,et),Pe.peinture)),i.benne){s.piece(Ye(i.w-.3,.03,1.56),"#17181a",k(0,1.07+.012,-1.64));for(let V of[1,-1])s.piece(Ye(.09,.06,1.6),c,k(V*(o-.11),1.07+.02,-1.64),Pe.peinture),s.piece(gt(.028,.028,.62,7),Rt,k(V*(o-.2),1.07+.3,-1,.25),Pe.chrome);s.piece(Ye(i.w-.2,.06,.07),c,k(0,1.07+.02,-r+.06),Pe.peinture),s.piece(gt(.028,.028,i.w-.4,7),Rt,k(0,1.07+.6,-.92,0,0,et),Pe.chrome)}if(i.galerie){for(let A of[1,-1])s.piece(gt(.016,.016,2.5,6),Rt,k(A*.62,M+.13,-.75,et),Pe.chrome);for(let A=-1.9;A<.5;A+=.4){s.piece(Ye(1.26,.02,.03),Rt,k(0,M+.1,A),Pe.chrome);for(let V of[1,-1])s.piece(Ye(.02,.1,.02),Rt,k(V*.62,M+.07,A),Pe.chrome)}}for(let A of[1,-1])for(let V of i.ax)ZM(s,A*(o-.115),V,i.r,.2,i.jante,A);return s.geo()}function ZM(n,e,t,i,s,r,o){n.piece(gt(i,i,s,20),vs,k(e,i,t,0,0,et));let a=o*(s/2+.002);if(n.piece(gt(i*.66,i*.66,s+.006,18),"#3a3d40",k(e,i,t,0,0,et)),r)for(let c=0;c<5;c++)n.piece(Ye(.02,i*.62,i*.17),"#b4b7ba",k(e+a,i+Math.cos(c*1.2566)*i*.33,t+Math.sin(c*1.2566)*i*.33,c*1.2566),Pe.chrome);else{n.piece(gt(i*.6,i*.63,.014,16),"#a9adb0",k(e+a,i,t,0,0,et),Pe.chrome);for(let c=0;c<7;c++)n.piece(Ye(.006,i*.13,i*.09),"#2b2d2f",k(e+a+o*.007,i+Math.cos(c*.8976)*i*.44,t+Math.sin(c*.8976)*i*.44,c*.8976))}n.piece(gt(i*.14,i*.14,.022,10),Rt,k(e+a+o*.004,i,t,0,0,et),Pe.chrome)}function G0(n,e,t,i,s){wr(n,e,[0,t[1]-.05,t[2]],.135,Qf),wr(n,[-.13,t[1],t[2]],[.13,t[1],t[2]],.075,Qf);for(let a of[1,-1]){let c=[a*.19,t[1],t[2]],u=[a*i[0],i[1],i[2]],h=[a*(i[0]+.05),(c[1]+u[1])/2-.09,(c[2]+u[2])/2-.03];wr(n,c,h,.052,Qf),wr(n,h,u,.036,Nl),n.piece(ji(.045,8,6),Nl,k(...u))}let r=t[1]+.26,o=t[2]+.05;Et(n,[0,t[1],t[2]],[0,r-.05,o],.05,Nl),n.piece(ji(.102,14,11),Nl,k(0,r,o,0,0,0,[.86,1.14,.98])),s?(n.piece(ji(.145,16,12,0,7,0,1.95),"#1f7a4d",k(0,r+.02,o-.005,-.12),Pe.peinture),n.piece(ji(.147,14,6,et-1,2,1.05,.6),Ro,k(0,r+.02,o-.005),Pe.verre)):n.piece(ji(.108,12,8,0,7,0,1.45),"#15100d",k(0,r+.015,o-.02,-.18,0,0,[.9,1.12,1.02]))}function zl(n,e,t,i=16,s=Rt){let r=new nt;r.piece(new nn(n-e,e,8,30),t,k(0,0,0,0,et)),r.piece(new nn(n-e*2.1,e*.45,6,30),s,k(0,0,0,0,et),Pe.chrome);for(let o=0;o<i;o++)r.piece(Ye(.004,(n-e*2)*2,.004),Rt,k(0,0,0,o*Math.PI/i),Pe.chrome);return r.piece(gt(.03,.03,.09,8),Rt,k(0,0,0,0,0,et),Pe.chrome),r}function W0(n){let e=new Pt,t=y=>{let v=new je(y.geo(),n);return v.castShadow=!0,v},i=.335,s=-.52,r=.58,o="#1f7a4d",a=new nt,c=[0,.3,-.06],u=[0,.86,-.24],h=[0,.82,.36],l=[0,.68,.41];Et(a,c,u,.017,o,Pe.peinture),Et(a,[0,.78,-.21],h,.017,o,Pe.peinture),Et(a,c,l,.02,o,Pe.peinture);for(let y of[1,-1])Et(a,c,[y*.05,i,s],.01,o,Pe.peinture),Et(a,[0,.76,-.2],[y*.05,i,s],.009,o,Pe.peinture);a.piece(Ye(.15,.05,.25),vn,k(0,.9,-.26)),a.piece(Ye(.13,.015,.36),Rt,k(0,.74,-.55),Pe.chrome);for(let y of[1,-1])Et(a,[y*.06,.74,-.66],[y*.05,i,s],.007,Rt,Pe.chrome);a.piece(gt(.095,.095,.012,18),Rt,k(-.05,.3,-.06,0,0,et),Pe.chrome),a.piece(new nn(i+.03,.012,4,14,2.2),o,k(0,i,s,0,et,0).multiply(k(0,0,0,0,0,.6)),Pe.peinture),G0(a,[0,.98,-.24],[0,1.42,.02],[.3,1.02,.42],!1),e.add(t(a));let f=new Pt,d=new nt;f.position.set(0,0,.36);let p=(y,v,E)=>[y,v,E-.36];Et(d,p(0,.66,.415),p(0,1,.33),.016,Rt,Pe.chrome);for(let y of[1,-1])Et(d,p(y*.045,.67,.415),p(y*.05,i,r),.012,o,Pe.peinture),Et(d,p(0,1,.33),p(y*.22,1.03,.36),.012,Rt,Pe.chrome),Et(d,p(y*.22,1.03,.36),p(y*.32,1.01,.24),.014,vn);d.piece(Ye(.32,.2,.22),"#8a5a34",k(0,.86,.2)),d.piece(Ye(.29,.02,.19),"#5d3a20",k(0,.955,.2));for(let y=0;y<4;y++)d.piece(new an(.06,1),y%2?"#d98a2b":"#c9a63a",k(-.09+y*.06,.97,.17+y%2*.06));f.add(t(d));let g=t(zl(i,.02,vs)),x=t(zl(i,.02,vs));g.position.set(0,i,r-.36),f.add(g),x.position.set(0,i,s),e.add(f,x);let m=(y,v,E,M)=>{let R=new nt;return R.piece(new Bt(v,y-.04,4,9),E,k(0,-y/2,0)),M&&R.piece(Ye(.085,.06,.24),"#d9d6cf",k(0,-y-.01,.05)),t(R)},_=[];for(let y of[1,-1]){let v=m(.45,.075,Sa),E=m(.44,.055,Sa,1),M=new nt;M.piece(Ye(.09,.02,.08),vn,null);let R=t(M);e.add(v,E,R),_.push({s:y,c:v,m:E,p:R})}return e.userData={bar:f,wf:g,wr:x,pivot:s,pied(y){for(let v of _){let E=y+(v.s>0?0:Math.PI),M=.3+Math.cos(E)*.165,R=-.06+Math.sin(E)*.165,I=v.s*.1,w=.97,b=-.24,C=M+.09,H=R-.03,Z=C-w,J=H-b,N=Math.min(.885,Math.hypot(Z,J)),D=Math.atan2(J,-Z),q=Math.acos(Re((.45*.45+N*N-.44*.44)/(2*.45*N),-1,1)),F=D+q;v.c.position.set(I,w,b),v.c.rotation.set(-F,0,0);let K=w-Math.cos(F)*.45,A=b+Math.sin(F)*.45;v.m.position.set(I,K,A),v.m.rotation.set(-Math.atan2(H-A,K-C),0,0),v.p.position.set(v.s*.1,M,R)}}},e}function Fl(n,e=!0){let t=new Pt,i=p=>{let g=new je(p.geo(),n);return g.castShadow=!0,g},s=.3,r=-.6,o=.68,a="#b3221d",c=new nt;Et(c,[0,.42,-.1],[0,.82,.4],.03,vn),Et(c,[0,.42,-.1],[0,.74,-.35],.026,vn),Et(c,[0,.72,-.7],[0,.76,.2],.024,vn);for(let p of[1,-1])Et(c,[p*.09,.38,-.1],[p*.09,s,r],.022,Ta),Et(c,[p*.12,.72,-.52],[p*.11,s+.03,r],.02,Rt,Pe.chrome),Et(c,[p*.12,.62,-.54],[p*.115,.4,-.585],.035,vn);c.piece(Ye(.24,.24,.3),"#5d6064",k(0,.42,.05),Pe.chrome),c.piece(gt(.085,.085,.24,12),"#6d7074",k(0,.62,.12,.35),Pe.chrome);for(let p=0;p<5;p++)c.piece(gt(.1,.1,.012,12),"#3b3d40",k(0,.55+p*.034,.1+p*.012,.35));c.piece(gt(.1,.1,.28,14),"#4b4e52",k(0,.38,-.04,0,0,et),Pe.chrome),Et(c,[-.1,.52,.22],[-.13,.3,.18],.022,Rt,Pe.chrome),Et(c,[-.13,.3,.18],[-.15,.32,-.35],.024,Rt,Pe.chrome),Et(c,[-.15,.32,-.35],[-.17,.42,-.95],.042,Rt,Pe.chrome,.05),c.piece(ji(1,16,12),a,k(0,.86,.2,.12,0,0,[.155,.14,.29]),Pe.peinture),c.piece(Ye(.02,.05,.3),"#f3ead2",k(.15,.86,.2,.12)),c.piece(Ye(.02,.05,.3),"#f3ead2",k(-.15,.86,.2,.12)),c.piece(gt(.03,.03,.02,10),Rt,k(0,1,.2),Pe.chrome),c.piece(new Bt(.12,.52,5,12),vn,k(0,.8,-.42,et-.05,0,0,[1,1,.55]));for(let p of[1,-1])c.piece(Ye(.03,.17,.26),a,k(p*.12,.66,-.28,0,0,p*.1),Pe.peinture);if(c.piece(new nn(s+.05,.05,5,14,1.9),a,k(0,s,r,0,et,0).multiply(k(0,0,0,0,0,.75)),Pe.peinture),c.piece(Ye(.12,.07,.05),"#c1170f",k(0,.72,-.83),Pe.feu),c.piece(Ye(.18,.13,.012),"#f0c93a",k(0,.56,-.9,.3)),e){G0(c,[0,.95,-.3],[0,1.42,-.08],[.33,1.06,.3],!0);for(let p of[1,-1])wr(c,[p*.1,.9,-.28],[p*.19,.74,.12],.075,Sa),wr(c,[p*.19,.74,.12],[p*.17,.4,-.06],.056,Sa),c.piece(Ye(.09,.07,.26),"#3a2a1e",k(p*.17,.34,-.02))}t.add(i(c));let u=new Pt,h=new nt;u.position.set(0,0,.44);let l=(p,g,x)=>[p,g,x-.44];for(let p of[1,-1])Et(h,l(p*.085,.98,.4),l(p*.085,s,o),.022,Rt,Pe.chrome),Et(h,l(0,1,.38),l(p*.2,1.06,.36),.013,Rt,Pe.chrome),Et(h,l(p*.2,1.06,.36),l(p*.38,1.04,.28),.017,vn),Et(h,l(p*.2,1.06,.36),l(p*.27,1.24,.36),.006,vn),h.piece(ji(.06,10,7),vn,k(p*.29,1.27,-.08,0,0,0,[1.1,.75,.4])),h.piece(gt(.03,.03,.04,8),"#e08a1e",k(p*.17,.9,0,et));h.piece(gt(.095,.075,.12,16),vn,k(0,.92,.05,et)),h.piece(gt(.085,.085,.02,16),"#fff4d6",k(0,.92,.115,et),Pe.phare),h.piece(new nn(s+.05,.045,5,12,1.5),a,k(0,s,o-.44,0,et,0).multiply(k(0,0,0,0,0,1)),Pe.peinture),u.add(i(h));let f=i(zl(s,.042,vs,5)),d=i(zl(s,.052,vs,5));return f.position.set(0,s,o-.44),u.add(f),d.position.set(0,s,r),t.add(u,d),t.userData={bar:u,wf:f,wr:d,pivot:r},t}function X0(n){let e=new Pt,t=new Pt,i=new nt,s="#17181a",r="#f1ede2",o="#8d6247";for(let f of[-1,1]){Et(i,[0,-.03,.05],[f*.2,.03,.03],.013,Rt,Pe.chrome),Et(i,[f*.2,.03,.03],[f*.4,.01,-.1],.013,Rt,Pe.chrome);let d=k(f*.36,.018,-.075,0,f*-.55,0);i.add(gt(.02,.02,.14,10),s,d.clone().multiply(k(0,0,-.02,et))),q0(i,d,f),i.add(Ye(.012,.012,.15),Rt,d.clone().multiply(k(-f*.012,-.012,.07,.1,-f*.25))),i.add(gt(.036,.075,.95,14),r,k(f*.43,-.06,-.6,et-.1,-f*.1,0)),i.add(gt(.03,.034,.06,10),o,k(f*.38,.012,-.14,et-.12,-f*.2,0)),Et(i,[f*.24,.03,0],[f*.3,.21,.02],.006,s),i.piece(new Bt(.042,.055,4,12),s,k(f*.33,.25,.012,0,0,et,[1,1,.4])),i.piece(new Bt(.036,.05,2,12),"#9fb4c0",k(f*.33,.25,0,0,0,et,[1,1,.2]),Pe.verre),i.add(gt(.018,.018,.05,8),"#2a2c2f",d.clone().multiply(k(-f*.03,0,.07,et)))}i.piece(gt(.062,.055,.07,18),s,k(-.075,.05,.11,-.95)),i.piece(gt(.055,.055,.074,18),"#e9e4d6",k(-.075,.051,.109,-.95)),i.piece(gt(.062,.055,.07,18),s,k(.075,.05,.11,-.95)),i.piece(gt(.055,.055,.074,18),"#e9e4d6",k(.075,.051,.109,-.95));let a=new Pt;{let f=new nt;f.add(Ye(.004,.002,.045),"#c1170f",k(0,0,.018)),f.add(gt(.008,.008,.006,8),s,null),a.add(new je(f.geo(),n)),a.position.set(.075,.076,.09),a.rotation.x=-.95+et-et}i.piece(ji(.11,16,10),s,k(0,-.03,.2,0,0,0,[1,.95,.7])),t.add(new je(i.geo(),n),a),t.position.set(0,1.1,.62);let c=new Pt,u=new nt;u.piece(new nn(.26,.045,8,30),vs,k(0,0,0,0,et));let h=new je(u.geo(),n);c.add(h),c.position.set(0,-.8,.42),t.add(c);{let f=new nt;f.piece(new nn(.34,.05,6,14,1.5),"#b3221d",k(0,-.8,.42,0,et,0).multiply(k(0,0,0,0,0,.95)),Pe.peinture),t.add(new je(f.geo(),n))}let l=new nt;l.piece(ji(1,20,14),"#b3221d",k(0,.86,.2,.12,0,0,[.17,.15,.32]),Pe.peinture),l.piece(gt(.032,.032,.02,14),Rt,k(0,1.012,.2,.12),Pe.chrome);for(let f of[1,-1])wr(l,[f*.12,.86,-.25],[f*.21,.74,.16],.08,Sa);return e.add(new je(l.geo(),n),t),e.userData={bar:t,w:c,aig:a},e}function Y0(n,e,t){let i=Co[e],s=new Pt,r=new nt,o=i.haut[Math.floor(i.haut.length/2)][1]-.94,a=.36,c="#24272a",u="#34383c",h=i.w/2,l=i.cab,f=l[l.length-1],d=l[l.length-2],p=Math.max(...l.map(M=>M[1])),g=f[0]-.32;r.add(new Bt(.1,i.w-.52,5,14),c,k(0,.86+o,g,0,0,et,[1,1,1.5])),r.add(Ye(i.w-.26,.02,.42),c,k(0,.94+o,g+.2,.08)),r.add(Ye(i.w-.3,.3,.12),u,k(0,.68+o,g+.02,.25)),r.add(new Bt(.075,.24,5,12),c,k(a,.965+o,g+.03,0,0,et,[.8,1,1.3])),r.piece(Ye(.27,.075,.01),"#0d1114",k(a,.955+o,g-.075,-.35),Pe.verre);for(let M of[-.09,.09])r.add(gt(.045,.045,.006,18),"#e9e4d6",k(a+M,.957+o,g-.083,et-.35));r.piece(Ye(.2,.11,.012),"#0b0f12",k(0,.86+o,g-.155,-.15),Pe.verre);for(let M of[-.14,.14,-.62,.62])r.add(Ye(.09,.05,.012),"#0f1011",k(M,.88+o,g-.152,-.15));for(let M=0;M<3;M++)r.add(gt(.018,.018,.02,10),"#0f1011",k(-.06+M*.06,.76+o,g-.13,et-.15));let x=h*.93,m=h*i.kp;for(let M of[1,-1]){Et(r,[M*(x-.05),f[1]+0,f[0]-.04],[M*(m-.05),d[1]-0,d[0]-.03],.034,u),Et(r,[M*(m-.05),d[1],d[0]-.03],[M*(m-.04),p-.03,-.5],.04,u),r.add(Ye(.07,.1,1.5),c,k(M*(h-.09),i.haut[Math.floor(i.haut.length/2)][1]+0,.1)),r.add(Ye(.05,.5,1.5),u,k(M*(h-.08),.68+o,.1)),Et(r,[M*(x-.04),1+o,-.16],[M*(m-.05),p-.05,-.12],.04,u);let R=Fi(i.haut,f[0]-.2)+.1;r.piece(new Bt(.062,.085,4,12),t,k(M*(h+.09),R,f[0]-.18,0,0,et,[1,1,.75]),Pe.peinture),r.piece(new Bt(.052,.08,2,12),"#9fb4c0",k(M*(h+.09),R,f[0]-.212,0,0,et,[1,1,.35]),Pe.verre),r.piece(Ye(.02,.02,.52),vn,k(M*.28,f[1]+.05,f[0]+0,0,et+M*.1))}Et(r,[-(m-.05),d[1]+.01,d[0]-.03],[m-.05,d[1]+.01,d[0]-.03],.034,u),r.add(Ye(m*2,.03,1.1),"#cfcabd",k(0,p-.02,d[0]-.6));for(let M of[a,-a])r.add(Ye(.34,.012,.14),"#bdb8ab",k(M,p-.055,d[0]-.12,-.15));r.add(Ye(.02,.09,.02),c,k(0,d[1]-.03,d[0]+0)),r.add(Ye(.25,.065,.03),c,k(0,d[1]-.09,d[0]-.02,.1)),r.piece(Ye(.235,.052,.006),"#8fa2ad",k(0,d[1]-.09,d[0]-.038,.1),Pe.verre);{let M=[],R=[],I=[];for(let b=0;b<=8;b++)I.push(Ge(f[0]-.02,i.L/2-.08,b/8));for(let b of I)for(let C=-4;C<=4;C++){let H=h*(1-.045*(b/(i.L/2))**2)*(b>i.L/2-.42?Ge(.7,1,Math.sqrt(1-(1-(i.L/2-b)/.42)**2)):1)*.9;M.push(C/4*H,Fi(i.haut,b)+.03-Math.abs(C/4)**4*.05,b)}for(let b=0;b<8;b++)for(let C=0;C<8;C++){let H=b*9+C,Z=H+1,J=H+9,N=J+1;R.push(H,J,Z,Z,J,N)}let w=new st;w.setAttribute("position",new Oe(M,3)),w.setIndex(R),w.computeVertexNormals(),r.piece(w,t,null,Pe.peinture)}s.add(new je(r.geo(),n));let _=new Pt,y=new nt;y.add(new nn(.185,.016,9,34),"#141516",null);for(let M of[0,Math.PI,-et])y.add(Ye(.17,.035,.014),"#1b1c1e",k(Math.cos(M)*.09,Math.sin(M)*.09,0,0,0,M));y.add(new Bt(.05,.05,4,12),"#1b1c1e",k(0,0,-.004,0,0,et,[1,1,.5]));for(let M of[1,-1]){let R=k(M*.18,.045,0,0,0,M*-.25).multiply(k(0,0,-.012,-et,0,0));q0(y,R,M),Et(y,[M*.185,.03,-.05],[M*.27,-.16,-.42],.04,"#f1ede2",.99,.07)}let v=new je(y.geo(),n);_.add(v),_.position.set(a,.88+o,g-.22),_.rotation.x=.42,s.add(_);let E=new Pt;{let M=new nt;M.add(Ye(.003,.04,.003),"#c1170f",k(0,.016,0)),E.add(new je(M.geo(),n)),E.position.set(a-.09,.957+o,g-.09),E.rotation.x=-.35}return s.add(E),s.userData={volant:_,aig:E,oeil:[a,Math.min(p-.2,1.2+o),Ge(-.05,g-.5,.55)]},s}var Ye,gt,ji,et,vn,Ta,Rt,Ro,vs,Fi,YM,$M,Co,Et,wr,Nl,Qf,Sa,q0,Bl=_n(()=>{jn();ui();bl();Ye=(n,e,t)=>new Mt(n,e,t),gt=(n,e,t,i=8,s=!1)=>new Yt(n,e,t,i,1,s),ji=(n,e=12,t=8,...i)=>new Nn(n,e,t,...i),et=Math.PI/2,vn="#1c1e20",Ta="#2c2f32",Rt="#c4c8cb",Ro="#12161a",vs="#17181a",Fi=(n,e)=>{if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++)if(e<=n[t][0]){let i=(e-n[t-1][0])/(n[t][0]-n[t-1][0]);return Ge(n[t-1][1],n[t][1],i)}return n[n.length-1][1]},YM=[[0,.86],[.08,.955],[.4,1],[.7,.99],[.9,.955],[1,.88]],$M=[[0,.87],[.4,1],[.85,.97],[1,.88]],Co={puce:{L:3.75,w:1.69,r:.29,ax:[-1.22,1.24],yb:.2,haut:[[-1.875,.86],[-1.72,.97],[-.6,.97],[.7,.94],[1.2,.87],[1.6,.74],[1.875,.73]],cab:[[-1.79,.95],[-1.66,1.24],[-1.46,1.42],[-1.1,1.5],[-.5,1.53],[0,1.52],[.33,1.45],[1.14,.9]],kp:.8,vit:[[[-.12,1],[.86,.95],[.36,1.35],[.18,1.42],[-.08,1.44]],[[-1.02,1.03],[-.2,1],[-.16,1.44],[-.7,1.44],[-1.02,1.34]],[[-1.36,1.08],[-1.1,1.05],[-1.1,1.3],[-1.28,1.26]]],phare:[.62,.42,.02,.09,.2],feu:[.3,.5,0,.33,.3],grille:[.5,.05,.56],prise:[.95,.13,.33],jante:0},mina:{L:3.77,w:1.64,r:.285,ax:[-1.24,1.23],yb:.2,haut:[[-1.885,.8],[-1.76,.92],[-.6,.93],[.7,.9],[1.25,.82],[1.66,.67],[1.885,.66]],cab:[[-1.76,.9],[-1.5,1.16],[-1.28,1.33],[-.95,1.4],[-.45,1.42],[0,1.41],[.28,1.34],[1.04,.86]],kp:.79,vit:[[[-.15,.96],[.78,.92],[.3,1.26],[.12,1.33],[-.11,1.34]],[[-.98,.98],[-.23,.96],[-.19,1.34],[-.75,1.34],[-1,1.26]]],phare:[.5,.34,.02,.1,.17],feu:[.28,.5,.02,.2,.2],grille:[.34,.05,.53],prise:[1,.11,.31],bande:1,jante:0},kapu:{L:4.12,w:1.78,r:.335,ax:[-1.29,1.31],yb:.25,haut:[[-2.06,.98],[-1.9,1.08],[-.7,1.03],[.8,1],[1.4,.94],[1.82,.82],[2.06,.79]],cab:[[-1.97,1.06],[-1.76,1.35],[-1.5,1.49],[-1.05,1.56],[-.5,1.58],[0,1.57],[.36,1.5],[1.22,.97]],kp:.8,toit:"#151719",vit:[[[-.12,1.09],[.9,1.02],[.4,1.4],[.2,1.48],[-.08,1.5]],[[-1,1.14],[-.2,1.09],[-.16,1.5],[-.75,1.49],[-1.02,1.4]],[[-1.42,1.24],[-1.09,1.16],[-1.1,1.37],[-1.32,1.33]]],phare:[.55,.38,.03,.07,.15],feu:[.42,.42,.03,.1,.13],grille:[1,.07,.76],prise:[.8,.17,.42],bas:.17,jante:1,jour:1},ravi:{L:4.15,w:1.735,r:.355,ax:[-1.22,1.25],yb:.32,haut:[[-2.075,1],[-1.95,1.07],[.8,1.05],[1.45,1],[1.85,.9],[2.075,.89]],cab:[[-1.98,1.05],[-1.92,1.42],[-1.8,1.6],[-1.4,1.67],[-.5,1.69],[.08,1.67],[.36,1.6],[1.06,1.03]],kp:.84,vit:[[[-.1,1.12],[.8,1.09],[.38,1.5],[.2,1.58],[-.06,1.59]],[[-.98,1.13],[-.18,1.12],[-.14,1.59],[-.94,1.59]],[[-1.72,1.15],[-1.08,1.13],[-1.05,1.58],[-1.66,1.55]]],phare:[.4,.46,.04,.15,.18],feu:[.16,.6,0,.42,.42],grille:[.62,.11,.82],prise:[.9,.13,.48],bas:.2,secours:1,barres:1,jante:1},tigri:{L:4.4,w:1.85,r:.36,ax:[-1.3,1.33],yb:.27,haut:[[-2.2,1],[-2.02,1.11],[-.6,1.08],[.8,1.02],[1.5,.97],[1.95,.87],[2.2,.86]],cab:[[-2.09,1.09],[-1.82,1.38],[-1.55,1.53],[-1.1,1.61],[-.4,1.64],[.05,1.62],[.42,1.54],[1.28,.99]],kp:.78,vit:[[[-.12,1.15],[.95,1.07],[.44,1.46],[.24,1.54],[-.08,1.56]],[[-1.05,1.2],[-.2,1.15],[-.16,1.56],[-.8,1.55],[-1.08,1.45]],[[-1.55,1.29],[-1.15,1.22],[-1.16,1.43],[-1.4,1.4]]],phare:[.65,.42,.03,.07,.14],feu:[.45,.4,.06,.1,.15],grille:[.92,.13,.81],prise:[1.05,.16,.43],bas:.13,barres:1,jante:1},mbeba:{L:5,w:1.76,r:.385,ax:[-1.46,1.52],yb:.42,haut:[[-2.5,1.06],[-.84,1.07],[-.8,1.07],[1.2,1.08],[1.75,1.02],[2.25,.94],[2.5,.93]],cab:[[-.82,1.06],[-.76,1.5],[-.62,1.68],[-.3,1.75],[.2,1.76],[.5,1.72],[.68,1.66],[1.32,1.06]],kp:.82,vit:[[[.12,1.14],[1.06,1.11],[.66,1.56],[.5,1.64],[.16,1.66]],[[-.66,1.15],[.04,1.14],[.08,1.66],[-.55,1.65]]],phare:[.4,.46,.04,.16,.2],feu:[.12,.66,.03,.42,.42],grille:[.8,.13,.86],prise:[1,.12,.55],bas:.12,benne:1,jante:1},safari:{L:4.7,w:1.7,r:.32,ax:[-1.28,1.42],yb:.27,haut:[[-2.35,1.04],[-2.25,1.08],[1.45,1.06],[1.92,1],[2.2,.84],[2.35,.82]],cab:[[-2.31,1.05],[-2.27,1.6],[-2.18,1.86],[-1.9,1.95],[0,1.98],[.95,1.96],[1.22,1.86],[1.96,1.02]],kp:.86,vit:[[[.42,1.16],[1.5,1.12],[1.14,1.66],[1,1.76],[.46,1.77]],[[-.58,1.17],[.3,1.17],[.3,1.77],[-.58,1.77]],[[-1.5,1.17],[-.68,1.17],[-.68,1.77],[-1.5,1.77]],[[-2.14,1.17],[-1.6,1.17],[-1.6,1.77],[-2.1,1.74]]],phare:[.3,.48,.06,.16,.19],feu:[.14,.64,.06,.4,.4],grille:[.7,.09,.76],prise:[.9,.1,.4],galerie:1,jante:0},doyen:{L:4.35,w:1.69,r:.3,ax:[-1.27,1.31],yb:.22,haut:[[-2.175,.84],[-2.05,.95],[-1.3,.97],[.7,.93],[1.4,.85],[1.9,.74],[2.175,.7]],cab:[[-1.62,.95],[-1.2,1.24],[-.98,1.37],[-.6,1.43],[-.2,1.45],[.1,1.42],[.28,1.37],[1.05,.9]],kp:.78,vit:[[[-.12,1],[.8,.97],[.28,1.31],[.12,1.37],[-.08,1.38]],[[-.95,1],[-.2,1],[-.16,1.38],[-.62,1.36],[-.98,1.2]]],phare:[.4,.36,.03,.1,.13],feu:[.35,.42,.03,.12,.13],grille:[.55,.08,.69],prise:[1,.1,.38],bande:1,jante:0}};Et=(n,e,t,i,s,r=.99,o=i,a=8)=>{let c=new W(...e),u=new W(...t),h=u.clone().sub(c),l=h.length(),f=new tt().compose(c.add(u).multiplyScalar(.5),new tn().setFromUnitVectors(new W(0,1,0),h.normalize()),new W(1,1,1));return n.piece(gt(o,i,l,a),s,f,r)},wr=(n,e,t,i,s)=>{let r=new W(...e),o=new W(...t),a=o.clone().sub(r),c=a.length();return n.piece(new Bt(i,c,4,9),s,new tt().compose(r.add(o).multiplyScalar(.5),new tn().setFromUnitVectors(new W(0,1,0),a.normalize()),new W(1,1,1)))},Nl="#7a5038",Qf="#f1ede2",Sa="#2b3a55";q0=(n,e,t,i="#8d6247")=>{let s=(r,o,a)=>n.add(r,o,e.clone().multiply(a));s(ji(.045,12,9),i,k(0,.014,-.028,0,0,0,[.92,.62,1.12]));for(let r=0;r<4;r++)s(new Bt(.0115,.034,3,7),i,k(t*.02,.004,-.062+r*.023,0,0,t*.55));s(new Bt(.0125,.036,3,7),i,k(-t*.022,.004,.012,et,-t*.4,0))}});function JM(n,e,t,i,s,r,o,a){for(let c=0;c<s;c++){let u=c/s,h=(c+1)/s,l=t*u*u,f=t*h*h,d=e/s;n.add(Ki(Ge(r,o,h),Ge(r,o,u),d*1.04,i).toNonIndexed(),a,k((l+f)/2,e*(u+h)/2,0,0,0,-Math.atan2(f-l,d)))}n.u.fill(-1)}function Q0(n,e,t,i,s,r,o,a,c,u){let h=[],l=0,f=0,d=o;for(let m=0;m<=s;m++)h.push([l,f,d]),l+=Math.cos(d)*i/s,f+=Math.sin(d)*i/s,d-=a/s;let p=Math.cos(r),g=Math.sin(r),x=(m,_)=>{let[y,v]=h[m],E=v-Math.abs(_)*c*.32;return[t+y*p-_*c*g,e+E,y*g+_*c*p]};for(let m=0;m<s;m++)for(let _ of[-1,1]){let y=[[x(m,0),m/s,.5],[x(m+1,0),(m+1)/s,.5],[x(m+1,_),(m+1)/s,.5+_*.5],[x(m,_),m/s,.5+_*.5]];for(let v of[0,1,2,0,2,3]){let[E,M,R]=y[v];n.p.push(...E),n.n.push(p*.25,.95,g*.25);let I=u?.75+.3*M:.6;n.c.push(I,I,I*.95),n.u.push(u?M*.5:-2,R)}}}function jM(n){let e=new nt;JM(e,8.5,1.1,n?6:3,n?6:2,.24,.13,"#8b7a64");let t=n?13:6;for(let i=0;i<t;i++)Q0(e,8.5,1.1,3.7+i%3*.4,n?5:2,i*2.399,.75-i/t*1.05,1.35,n?.95:.7,n);if(n)for(let i=0;i<5;i++)e.add(new an(.16,0),"#7a8a2c",k(1.1+Math.cos(i*1.3)*.25,8.25,Math.sin(i*1.3)*.25));if(n)for(let i=e.u.length-300*2;i<e.u.length;i++)e.u[i]=-1;return e.geo()}function KM(n){let e=new nt;if(e.add(Ki(.16,.3,3.2,n?6:3).toNonIndexed(),"#6b5844",k(0,1.6,0)),n)for(let s=0;s<3;s++)e.add(Ki(.07,.14,2.4,4).toNonIndexed(),"#6b5844",k(Math.cos(s*2.1)*.7,3.6,Math.sin(s*2.1)*.7,Math.sin(s*2.1)*.6,0,-Math.cos(s*2.1)*.6));e.u.fill(-1);let t=Zt(3),i=[[0,5.7,0,2.3],[1.5,4.9,.6,1.7],[-1.4,5,.8,1.75],[.2,4.7,-1.6,1.7],[-.5,6.8,.2,1.4]];if(n)for(let[s,r,o,a]of i)for(let c=0;c<7;c++){let u=t()*7,h=(t()-.3)*1.5,l=Math.cos(u)*Math.cos(h),f=Math.sin(h),d=Math.sin(u)*Math.cos(h),p=new An(a*1.75,a*1.75),g=e.p.length/3;e.add(p,"#fff",k(s+l*a*.45,r+f*a*.45,o+d*a*.45,-h*.7+t()*.5,Math.atan2(l,d),t()*6));for(let x=g;x<e.p.length/3;x++){let m=e.p[x*3]-0,_=e.p[x*3+1]-4.6,y=e.p[x*3+2],v=Math.hypot(m,_,y);e.n[x*3]=m/v,e.n[x*3+1]=_/v,e.n[x*3+2]=y/v;let E=Re(.42+(e.p[x*3+1]-3)*.13,.4,1);e.c[x*3]=e.c[x*3+1]=e.c[x*3+2]=E,e.u[x*2]=.5+e.u[x*2]*.5}}else for(let[s,r,o,a]of[[0,5.5,0,2.9]]){let c=e.p.length/3;e.add(new an(a,0),"#fff",k(s,r,o,0,0,0,[1,.75,1]),.45);for(let u=c;u<e.p.length/3;u++)e.u[u*2]=-2}return e.geo()}function QM(n){let e=new nt;e.add(Ki(.1,.17,2,n?5:3).toNonIndexed(),"#8b9a52",k(0,1,0)),e.u.fill(-1);let t=n?8:4;for(let i=0;i<t;i++){let s=e.u.length;Q0(e,1.9,0,2.3,n?4:2,i*2.4,1.15-i%4*.28,1.9,.36,n);for(let r=s;r<e.u.length;r+=2)e.u[r]=-3}return e.geo()}function eb(n){let e=new nt,t=Zt(8);if(n)for(let i=0;i<7;i++){let s=i*2.4,r=e.p.length/3;e.add(new An(1.7,1.5),"#fff",k(Math.cos(s)*.35,.62,Math.sin(s)*.35,-.35,s,t()));for(let o=r;o<e.p.length/3;o++){e.n[o*3]=0,e.n[o*3+1]=1,e.n[o*3+2]=0;let a=Re(.5+e.p[o*3+1]*.4,.45,1);e.c[o*3]=e.c[o*3+1]=e.c[o*3+2]=a,e.u[o*2]=.5+e.u[o*2]*.5}}else e.add(new an(.9,0),"#fff",k(0,.55,0,0,0,0,[1,.7,1]),.5),e.u.fill(-2);return e.geo()}function eg(n,e){let t=Zt(n*92821^e*68917),i=n*rn,s=e*rn,r=yf(i+rn/2,s+rn/2),o=[],a=[150,150,210,60,30][r]*1.5;for(let c=0;c<a;c++){let u=i+t()*rn,h=s+t()*rn,l=t(),f=.75+t()*.55,d=t()*6.28,p=t(),g=yf(u,h);if(g===4&&p>.12||g===3&&p>.25||Ot(u,h)||Ot(u+2,h)||Ot(u-2,h)||Ot(u,h+2)||Ot(u,h-2))continue;let x=De(u,h);if(x<1.2)continue;let m=Vm(u,h);if(m>=0&&p*.9+.1>(m-.015)/.09)continue;let _=g===1||g===2,y=_?l<.42?0:l<.68?1:l<.82?2:3:l<.24?0:l<.5?1:l<.7?2:3;o.push([y,u,x-.1,h,f*(y===1&&_?1.25:1),d,.8+p*.4])}return o}function cb(n,e){let i=new Gn(768,1024,{type:ai,generateMipmaps:!0,minFilter:Zn,magFilter:en});i.texture.anisotropy=4;let s=new Jn({map:e,vertexColors:!0,side:Qt,alphaTest:.4});s.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",ng)};let r=new Ns,o=new je(Ol[0],s),a=new Us(-Ra,Ra,Ra,-Ra,.1,60);r.add(o);let c=new Qe,u=n.getClearAlpha(),h=n.autoClear;n.getClearColor(c),n.setClearColor(0,0),n.setRenderTarget(i),n.clear(),n.autoClear=!1;for(let l=0;l<3;l++)for(let f=0;f<4;f++){o.geometry=Ol[l];let d=[0,30,60,88][f]*Math.PI/180;a.position.set(0,od+Math.sin(d)*25,Math.cos(d)*25),a.lookAt(0,od,0),i.viewport.set(l*256,f*256,256,256),i.scissor.set(l*256,f*256,256,256),i.scissorTest=!0,n.setRenderTarget(i),n.render(r,a)}return i.scissorTest=!1,i.viewport.set(0,0,256*3,256*4),n.setRenderTarget(null),n.autoClear=h,n.setClearColor(c,u),s.dispose(),i.texture}function*ig(n,e){rd=n;let t=zm();nd=new yi({map:t,vertexColors:!0,side:Qt,alphaTest:.45}),nd.onBeforeCompile=l=>{l.uniforms.uTime=sn.time,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`vec3 transformed=position;
#ifdef USE_INSTANCING
float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.11;float am=max(0.,position.y-1.)*.012;transformed.x+=sin(uTime*1.3+ph)*am;transformed.z+=sin(uTime*1.7+ph*1.7+position.x)*am;
#endif`),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",ng).replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection=1.;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;"),Ui(l,null,{emis:$0})},Ol=[jM(1),KM(1),QM(1),eb(1)].map(l=>k0(l)),ed=new yi({map:cb(e,t),alphaTest:.42}),ed.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA;attribute vec2 iB;varying float vTe;`).replace("#include <beginnormal_vertex>",`vec3 cI=iA.xyz+vec3(0.,iA.w*${od.toFixed(1)},0.);vec3 toC=normalize(cameraPosition-cI);vec3 rtB=normalize(vec3(toC.z,0.,-toC.x)+vec3(1e-5,0.,0.));vec3 upB=cross(toC,rtB);
vec3 objectNormal=normalize(rtB*position.x*.9+upB*position.y*.8+toC*.5+vec3(0.,.65,0.));`).replace("#include <begin_vertex>",`vec3 transformed=cI+(rtB*position.x+upB*position.y)*${Ra.toFixed(1)}*iA.w;vTe=iB.y;float lg=floor(clamp(asin(clamp(toC.y,-1.,1.))*1.90986+.5,0.,3.));float mi=fract(iB.y*37.)>.5?1.:-1.;vMapUv=vec2((iB.x+.5+position.x*mi*.49)/3.,(lg+.5+position.y*.49)/4.);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying float vTe;`).replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv);tx.rgb/=max(tx.a,.04);tx.a*=1.+.4*max(0.,log2(max(1e-5,length(fwidth(vMapUv)*vec2(768.,1024.)))));diffuseColor*=tx;diffuseColor.rgb*=vTe*.92;"),Ui(l,null,{emis:$0})};let i=new An(2,2),s=5,r=Math.floor(he.x0/rn),o=Math.floor(he.x1/rn),a=Math.floor(he.z0/rn),c=Math.floor(he.z1/rn),u=Math.ceil((o-r+1)/s)*Math.ceil((c-a+1)/s),h=0;for(let l=a;l<=c;l+=s)for(let f=r;f<=o;f+=s){let d=[],p=[],g=[];for(let x=l;x<l+s&&x<=c;x++)for(let m=f;m<f+s&&m<=o;m++){if(De((m+.5)*rn,(x+.5)*rn)<-6)continue;let _=eg(m,x),y={o:d.length/4},v=Math.ceil(_.length*ab);for(let E=0;E<v;E++){let M=_[E];M[0]>2||(d.push(M[1],M[2],M[3],M[4]),p.push(M[0],M[6]))}y.n=d.length/4-y.o,g.push([m+","+x,y])}if(d.length){let x=new ho;x.index=i.index,x.setAttribute("position",i.attributes.position),x.setAttribute("normal",i.attributes.normal),x.setAttribute("uv",i.attributes.uv);let m=new Ii(new Float32Array(d),4);x.setAttribute("iA",m),x.setAttribute("iB",new Ii(new Float32Array(p),2)),x.instanceCount=d.length/4;let _=new Ci;for(let v=0;v<d.length;v+=4)_.expandByPoint(tg.set(d[v],d[v+1]+4,d[v+2]));x.boundingSphere=_.getBoundingSphere(new Pi),x.boundingSphere.radius+=9;let y=new je(x,ed);y.boundingSphere=x.boundingSphere,y.matrixAutoUpdate=!1,n.add(y),Pa.push(y);for(let[v,E]of g)E.a=m,id.set(v,E)}yield++h/u}}function sg(n,e,t,i){let s=new Set;if(i)for(let o=Math.floor((n-t)/rn);o<=Math.floor((n+t)/rn);o++)for(let a=Math.floor((e-t)/rn);a<=Math.floor((e+t)/rn);a++){let c=Math.max(o*rn-n,0,n-(o+1)*rn),u=Math.max(a*rn-e,0,e-(a+1)*rn);Math.hypot(c,u)<t&&s.add(o+","+a)}for(let[o,a]of Aa)if(!s.has(o)){for(let u of a)rd.remove(u),u.dispose();Aa.delete(o),sd.delete(o);let c=id.get(o);c&&Z0(c,!1)}let r=0;for(let o of s)if(!Aa.has(o)){let a=id.get(o);if(!a){Aa.set(o,[]);continue}if(r++>1)break;let[c,u]=o.split(",").map(Number),h=[[],[],[],[]],l=[];for(let f of eg(c,u))h[f[0]].push(f),f[0]<3&&l.push({x:f[1],z:f[3],r:f[0]===2?.2:.24*f[4]});sd.set(o,l),Aa.set(o,h.map((f,d)=>{if(!f.length)return null;let p=new Un(Ol[d],nd,f.length);return f.forEach((g,x)=>{p.setMatrixAt(x,ob(g)),p.setColorAt(x,Ca.setRGB(g[6],g[6]*(d===3&&g[6]>1.1?.75:1),g[6]*.95))}),p.castShadow=d<3,p.receiveShadow=!0,p.computeBoundingSphere(),rd.add(p),p}).filter(Boolean)),Z0(a,!0)}}function lb(){let n=new nt,e=new Mt(1.5,.75,6.6,1,1,6).toNonIndexed(),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getZ(i)/3.3,r=s>0?1-s*s*.93:1-s*s*.12;t.setX(i,t.getX(i)*r*(t.getY(i)<0?.62:1)),t.getY(i)>0&&t.setY(i,t.getY(i)+Math.max(0,s)**2*.45)}e.computeVertexNormals(),n.add(e,"#ffffff",k(0,.2,0)),n.add(Bi(1.15,.05,4),"#8b7a5e",k(0,.585,-.6));for(let i of[-1.8,-.3,1.1])n.add(Bi(1.3,.07,.3),"#6b4f33",k(0,.68,i));return n.add(Bi(.35,.8,.35),"#2a2d31",k(0,.8,-3.35)),n.geo()}function Po(n){let e=n.r||Math.hypot(n.hx,n.hz);rg.add(n,n.x-e,n.z-e,n.x+e,n.z+e)}function Ia(n,e,t){let i=[...rg.near(n,e,t)].filter(r=>Math.abs(r.x-n)<t+3&&Math.abs(r.z-e)<t+3),s=sd.get(Math.floor(n/rn)+","+Math.floor(e/rn));if(s)for(let r of s)Math.abs(r.x-n)<t&&Math.abs(r.z-e)<t&&i.push(r);return i}function Io(n,e,t){for(let i of Zi.near(n,e,t)){if(Xi(i,n,e))return!1;for(let s=0,r=i.length-2;s<i.length;r=s,s+=2){let o=i[s]-i[r],a=i[s+1]-i[r+1],c=Re(((n-i[r])*o+(e-i[r+1])*a)/(o*o+a*a||1),0,1);if((i[r]+o*c-n)**2+(i[r+1]+a*c-e)**2<t*t)return!1}}return!0}function ag(n){let e=Zt(99),t={};Hl=new cd(n);let i=new nt;i.add(Ki(.09,.14,7.6,6),"#6f6355",k(0,3.8,0)),i.add(Bi(1.5,.1,.1),"#5d5246",k(0,7.2,0));for(let v of[-.65,0,.65])i.add(Ki(.04,.05,.18,5),"#d9ded8",k(v,7.33,0));let s=new Vs(n,i.geo(),70,210),r=[];for(let v of Ji){if(v.c<2&&v.len>30){let E=null;for(let M=6+e()*8;M<v.len-4;M+=36){Bn(v,M,t);let R=v.w/2+(v.c===0?1.9:.7),I=t.x+t.dz*R,w=t.z-t.dx*R;if(Ot(I,w)&1||!td(v,I,w,.3)){E=null;continue}let C=De(I,w);s.put(I,C-.1,w,Math.atan2(t.dx,t.dz),1,"#fff"),Po({x:I,z:w,r:.14});let H=[I,C,w,t.dz,-t.dx];if(E)for(let Z of[-.65,0,.65]){let J=null;for(let N=0;N<=4;N++){let D=N/4,q=[Ge(E[0]+E[3]*Z,I+H[3]*Z,D),Ge(E[1],C,D)+7.3-Math.sin(D*Math.PI)*.75,Ge(E[2]+E[4]*Z,w+H[4]*Z,D)];J&&r.push(...J,...q),J=q}}E=H}}if(v.c<3&&v.w>3.4)for(let E=8+e()*40;E<v.len-6;E+=14+e()*(v.c===0?60:120)){Bn(v,E,t);let M=e()<.5?1:-1,R=v.w/2+1,I=t.x+t.dz*R*M,w=t.z-t.dx*R*M,b=I*I+w*w>9025&&Io(I+t.dx*1.4,w+t.dz*1.4,1)&&Io(I-t.dx*1.4,w-t.dz*1.4,1)&&td(v,I,w);for(let C of[-2,0,2])Ot(I+t.dx*C+t.dz*M*.8,w+t.dz*C-t.dx*M*.8)&1&&(b=!1);b&&(M<0||e()<.6)&&Hl.garer(pb(e),I,w,Math.atan2(t.dx,t.dz)+(M>0?Math.PI:0),og(e))}}let o=[],a=new Vs(n,Km(),26,200);for(let v of Ji){if(v.c>1||v.len<40)continue;let E=v.c===0?38:62;for(let M=E*.6;M<v.len-6;M+=E){Bn(v,M,t);let R=v.c===0&&(M/E|0)%2?1:-1,I=v.w/2+(v.c===0?1.3:.55),w=t.x+t.dz*I*R,b=t.z-t.dx*I*R;if(Ot(w,b)&1||!td(v,w,b,.3))continue;let C=De(w,b),H=Math.atan2(-t.dz*R,t.dx*R);a.put(w,C-.1,b,H,1,"#fff"),Po({x:w,z:b,r:.12}),o.push([w+Math.sin(H)*1.5,C+6.5,b+Math.cos(H)*1.5])}}let c=new st;c.setAttribute("position",new Oe(r,3));let u=new na({color:"#1c1c1e",transparent:!0,depthWrite:!1});u.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("void main() {","varying float vD;void main(){").replace("#include <fog_vertex>",`#include <fog_vertex>
vD=-mvPosition.z;`),v.fragmentShader=v.fragmentShader.replace("void main() {","varying float vD;void main(){if(vD>170.)discard;").replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a*=.75*smoothstep(170.,20.,vD);`)};let h=new lo(c,u);h.frustumCulled=!1,h.visible=!1,n.add(h);let l=new nt;l.add(Bi(2.1,.08,1.1),"#8a6a48",k(0,.78,0));for(let v of[-.95,.95])for(let E of[-.45,.45])l.add(Bi(.06,.78,.06),"#6b5036",k(v,.39,E));let f=Zt(4),d=["#d8432f","#e79a2b","#f0cf3a","#6da23a","#8a4a2a","#c7b98a","#3f7d3a"];for(let v=0;v<15;v++)l.add(new an(.13+f()*.07,0),Wt(f,d),k(-.88+v%5*.44,.92,-.32+(v/5|0)*.32));for(let v of[-1.1,1.1])l.add(Ki(.025,.025,2.3,4),"#77706a",k(v,1.15,-.55));for(let v of[-1.1,1.1])l.add(Ki(.025,.025,2,4),"#77706a",k(v,1,.75));l.add(Bi(2.7,.04,1.9),"#ffffff",k(0,2.17,.1,.21));let p=new Vs(n,l.geo(),90,150),g=new nt;g.add(Bi(1.7,.08,1.1),"#8a6a48",k(0,.62,0));for(let v of[-.75,.75])for(let E of[-.45,.45])g.add(Bi(.06,.62,.06),"#6b5036",k(v,.31,E));for(let v=0;v<12;v++)g.add(new an(.12+f()*.07,0),Wt(f,d),k(-.66+v%4*.44,.76,-.32+(v/4|0)*.32));g.add(Ki(.03,.03,2.3,5),"#77706a",k(.2,1.15,-.75)),g.add(new cr(1.55,.52,8,1,!0),"#ffffff",k(.2,2.35,-.35,.1)),g.add(new cr(1.54,.5,8,1,!0).scale(-1,1,1),"#b9b9b9",k(.2,2.33,-.35,.1));for(let v=0;v<8;v++){let E=(v+.5)*Math.PI/4;g.add(Bi(1.17,.2,.02),v%2?"#ffffff":"#d8d4c8",k(.2+Math.sin(E)*1.43,2.02-Math.cos(E)*.1,-.35+Math.cos(E)*1.43,0,E))}let x=new Vs(n,g.geo(),80,150);for(let[v,E,M,R]of he.pois){if(v!=="m")continue;let I=/volo/i.test(E)?240:/march/i.test(E)?50:16,w=I>100?105:55;for(let b=0,C=0;b<I*14&&C<I;b++){let H=e()*6.28,Z=8+Math.sqrt(e())*w,J=M+Math.cos(H)*Z,N=R+Math.sin(H)*Z;if(Ot(J,N)&3)continue;let D=cn(J,N,26,2);if(!D||D.d<D.s.w/2+1.5)continue;let q=e()<.45,F=Math.atan2(D.x-J,D.z-N);Po({x:J,z:N,a:F,hx:q?.85:1.05,hz:.55}),(q?x:p).put(J,De(J,N),N,F,1,Wt(e,["#3f7fc0","#e06a3a","#f1ead6","#3f9a6a","#e2c43e","#c9405a","#e8e4da"])),C++}}let m=new Vs(n,lb(),60,700,!1);m.boat=!0;for(let v=0,E=0;v<9e3&&E<150;v++){let M=e()*6.28,R=Math.sqrt(e())*(v<2500?330:3800),I=(v<2500?-150:-300)+Math.cos(M)*R,w=(v<2500?-60:0)+Math.sin(M)*R,b=De(I,w);b>-.9||b<-(v<2500?6:3)||(m.put(I,0,w,e()*6.28,.8+e()*.5,Wt(e,["#f3f1ea","#3d86b8","#e8c94a","#c9493a","#4ba08a","#f3f1ea"])),E++)}let _=new nt;for(let[v,E,M]of he.tanks)_.add(Ki(M,M,8,20),"#e4e4de",k(v,De(v,E)+3.6,E));for(let v of he.piers)for(let E=2;E<v.length;E+=2){let M=Math.hypot(v[E]-v[E-2],v[E+1]-v[E-1]);M>1&&_.add(Bi(3.4,3.2,M+2),"#a29d92",k((v[E]+v[E-2])/2,.35,(v[E+1]+v[E-1])/2,0,Math.atan2(v[E]-v[E-2],v[E+1]-v[E-1])))}if(_.p.length){let v=new je(_.geo(),ft.solid);v.castShadow=v.receiveShadow=!0,n.add(v)}let y=new Vs(n,jm(),7,900,!1);for(let v=0,E=0;v<4e3&&E<6;v++){let M=e()*6.28,R=60+e()*260,I=-120+Math.cos(M)*R,w=-40+Math.sin(M)*R,b=De(I,w);if(b>-1.2||b<-9)continue;let C=!0;for(let H of y.h.near(I,w,40))Math.hypot(H[0]-I,H[2]-w)<32&&(C=!1);C&&(y.put(I,0,w,e()*6.28,.85+e()*.35,Wt(e,["#ffffff","#e9d9c4","#d8c4a8"])),E++)}return ad.push(s,p,m,a,y,x),{pools:ad,wires:h,boats:m.m,dhows:y.m,stalls:p,lampes:o}}function cg(n,e,t){if(!(!t&&Math.hypot(n-j0,e-K0)<14)){j0=n,K0=e,Hl.proches(n,e);for(let i of ad)i.update(n,e)}}function kl(n,e,t,i,s=1.25,r=.74){let o=Math.sin(t),a=Math.cos(t),c=De(n+o*s,e+a*s),u=De(n-o*s,e-a*s),h=De(n+a*r,e-o*r),l=De(n-a*r,e+o*r);return k(n,(c+u+h+l)/4+i,e,-Math.atan2(c-u,2*s),t,Math.atan2(h-l,2*r))}var Bi,Ki,nd,ed,rn,id,Aa,sd,rd,Ol,tb,nb,ib,tg,sb,Ca,rb,ob,ab,Ra,od,ng,$0,Pa,Z0,Vs,ad,ub,hb,rg,fb,td,J0,db,pb,mb,og,Hl,cd,j0,K0,gb,Vl,qt,La=_n(()=>{jn();ui();pl();Hs();_l();V0();xa();Bl();bl();Bi=(n,e,t)=>new Mt(n,e,t),Ki=(n,e,t,i=6)=>new Yt(n,e,t,i,1);rn=128,id=new Map,Aa=new Map,sd=new Map;tb=new tt,nb=new tn,ib=new on,tg=new W,sb=new W,Ca=new Qe,rb=new tt().makeScale(0,0,0),ob=n=>tb.compose(tg.set(n[1],n[2],n[3]),nb.setFromEuler(ib.set(0,n[5],0)),sb.set(n[4],n[4]*(.85+n[6]*.2),n[4])),ab=.5,Ra=6,od=5.2,ng="if(vMapUv.x>-.05){vec4 tx=texture2D(map,vMapUv);tx.a*=1.+.35*max(0.,log2(max(1e-5,length(fwidth(vMapUv)*512.))));diffuseColor*=tx;}else if(vMapUv.x<-2.5)diffuseColor.rgb*=vec3(.3,.45,.12);else if(vMapUv.x<-1.5)diffuseColor.rgb*=vec3(.17,.255,.085);",$0="totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.15,1.3,.35)*uSunC*(pow(max(dot(normalize(-vViewPosition),uSunV),0.),3.)*.5+.05)*uFxSss;";Pa=[],Z0=(n,e)=>{if(!n.a||!n.n)return;let t=n.a.array;if(e){n.b=new Float32Array(n.n);for(let i=0;i<n.n;i++)n.b[i]=t[(n.o+i)*4+3],t[(n.o+i)*4+3]=0}else if(n.b){for(let i=0;i<n.n;i++)t[(n.o+i)*4+3]=n.b[i];n.b=null}n.a.addUpdateRange(n.o*4,n.n*4),n.a.needsUpdate=!0};Vs=class{constructor(e,t,i,s,r=!0){this.h=new Kn(64),this.R=s,this.max=i,this.m=new Un(t,ft.solid,i),this.m.frustumCulled=!1,this.m.castShadow=r,this.m.receiveShadow=!0;for(let o=0;o<i;o++)this.m.setColorAt(o,Ca.set("#fff"));this.m.count=0,e.add(this.m),this.n=0,this.fresh=!1}put(e,t,i,s,r,o){this.h.add([e,t,i,s,r,o],e,i,e,i),this.n++,this.fresh=!0}update(e,t){let i=[];for(let r of this.h.near(e,t,this.R)){let o=(r[0]-e)**2+(r[2]-t)**2;o<this.R*this.R&&i.push([o,r])}i.sort((r,o)=>r[0]-o[0]);let s=Math.min(this.max,i.length);for(let r=0;r<s;r++){let o=i[r][1];this.m.setMatrixAt(r,k(o[0],o[1],o[2],0,o[3],0,o[4])),this.m.setColorAt(r,Ca.set(o[5]||"#fff"))}this.m.count=s,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}},ad=[];ub=["#b8283a","#e08a1e","#2f7fb5","#2f8a5b","#8a3f86","#e6c33a","#d65a86","#1f4f8a","#f0ece0","#7a2f2a","#35a3a0"],hb=["#f2efe8","#c23a30","#2f6aa8","#e2b53c","#3c8a5a","#2c2c30","#f2efe8","#9ac0d8"],rg=new Kn(16);fb=(n,e,t)=>{for(let i of Ia(n,e,t+.3)){let s=n-i.x,r=e-i.z;if(i.r){if(s*s+r*r<(t+i.r)**2)return!1}else{let o=Math.cos(i.a),a=Math.sin(i.a);if(Math.abs(s*o-r*a)<i.hx+t&&Math.abs(s*a+r*o)<i.hz+t)return!1}}return!0},td=(n,e,t,i=2)=>{for(let s of vr.near(e,t,8)){if(s.r===n&&i>1||s.c>2)continue;let r=Re(((e-s.ax)*s.dx+(t-s.az)*s.dz)/s.l2,0,1);if(Math.hypot(s.ax+s.dx*r-e,s.az+s.dz*r-t)<s.w/2+i)return!1}return!0},J0=(n,e)=>{for(let t of vr.near(n,e,1)){if(t.c>1)continue;let i=Re(((n-t.ax)*t.dx+(e-t.az)*t.dz)/t.l2,0,1),s=t.ax+t.dx*i-n,r=t.az+t.dz*i-e,o=t.w/2+.05;if(s*s+r*r<o*o)return!1}return!0},db=[["puce",26],["mina",13],["doyen",14],["ravi",13],["safari",10],["mbeba",10],["kapu",8],["tigri",6]],pb=n=>{let e=n()*100;for(let[t,i]of db)if((e-=i)<=0)return t;return"puce"},mb=["#f2f2ee","#f2f2ee","#eceae2","#d8d8d4","#c2c6c8","#b9bec2","#9a9fa3","#3a3d40","#1f2224","#8f2f2a","#a83a2c","#2d4b73","#4f7d86","#c9b48a","#2f5a3c"],og=n=>new Qe(Wt(n,mb)),cd=class{constructor(e){this.h=new Kn(64),this.p=[],this.m={};for(let t in Co){let i=(s,r)=>{let o=new Un(s,ft.solid,r);return o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,o.setColorAt(0,Ca.set("#fff")),o.count=0,e.add(o),o};this.m[t]=[i(Tr(t),9),i(Tr(t,{loin:!0}),44)]}}garer(e,t,i,s,r){let o=Co[e],a={n:e,x:t,z:i,a:s,col:r,hx:o.w/2,hz:o.L/2,L:o.L/2-.75,w:o.w/2-.12};this.h.add(a,t,i,t,i),Po(a)}proches(e,t){let i=[];for(let s of this.h.near(e,t,190)){let r=(s.x-e)**2+(s.z-t)**2;r<36100&&i.push([r,s])}i.sort((s,r)=>s[0]-r[0]),this.p=i.slice(0,80).map(s=>{let r=s[1];return r.mt||(r.mt=kl(r.x,r.z,r.a,.1,r.L,r.w).clone()),r})}trace(e,t,i){let s=this.m;for(let o in s)s[o][0].count=s[o][1].count=0;let r=(o,a,c,u)=>{let[h,l]=s[o];u<1156&&h.count<h.instanceMatrix.count&&(l=h),!(l.count>=l.instanceMatrix.count)&&(l.setMatrixAt(l.count,a),l.setColorAt(l.count++,c))};for(let o of i)o.R&&r(o.n,kl(o.x,o.z,o.a,.14,o.L,o.w),o.col,(o.x-e)**2+(o.z-t)**2);for(let o of this.p)r(o.n,o.mt,o.col,(o.x-e)**2+(o.z-t)**2);for(let o in s)for(let a of s[o])a.count&&(a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0)}};j0=1e9,K0=1e9;gb=["puce","safari","puce","mina","doyen","ravi","safari","puce","mbeba","kapu","puce","safari","mina","doyen","ravi","puce","safari","tigri","mbeba","puce","mina","safari","doyen","kapu","ravi"],Vl=class{constructor(e){this.r=Zt(17),this.cars=[],this.ppl=[];let t=(i,s)=>{let r=new Un(i,ft.gens,s);return r.frustumCulled=!1,r.castShadow=r.receiveShadow=!0,r.customDepthMaterial=ft.gensOmbre,i.setAttribute("iW",r.pas=new Ii(new Float32Array(s*2),2)),e.add(r),r};this.mp=[t(Ym(),14),t(Xm(),18),t(Zm(),18),t(Jm(),6)],gb.forEach((i,s)=>{let r=Co[i];this.cars.push({car:!0,n:i,i:s,col:og(this.r),hx:r.w/2,hz:r.L/2,L:r.L/2-.75,w:r.w/2-.12,x:1e6,z:1e6})}),this.mp.forEach((i,s)=>{for(let r=0;r<i.count;r++)this.ppl.push({m:i,i:r,t:s,k:this.r()*.4,x:1e6,z:1e6}),i.setColorAt(r,Ca.set(s===0?Wt(this.r,["#f6f3ea","#f6f3ea","#e2dccb","#cdd6d8"]):Wt(this.r,s===1?hb:ub)))})}spawn(e,t,i,s,r){let o=this.cand(t,i,s);if(e.R=null,!!o.length)for(let a=0;a<10;a++){let c=o[this.r()*o.length|0];if(e.car?c.c>1:c.c>1&&this.r()<.55)continue;let u=Math.hypot(c.ax-t,c.az-i);if(u>s||u<(r?e.car?26:5:e.car?90:55))continue;let h=c.r,l=this.r()<.5?1:-1;if(!e.car){e.off=this.r(),e.stand=this.r()<.2,e.R=h,e.s=Re(h.cum[c.i]+this.r()*8,0,h.len),e.dir=this.r()<.5?1:-1,e.side=l;let f=this.voie(e);if(f===null&&(e.side=-l,f=this.voie(e)),f===null){if(h.c<2){e.R=null;continue}f=Math.max(.3,h.w/2-.3)}e.d=f,e.lat=e.side*f,e.top=.85+this.r()*.6,e.ph=this.r()*7,e.pas=e.ph,e.tr=0,e.fu=null,Bn(h,e.s,qt),e.x=qt.x+qt.dz*e.lat,e.z=qt.z-qt.dx*e.lat,e.a=Math.atan2(qt.dx*e.dir,qt.dz*e.dir),e.vit=0;return}e.R=h,e.s=h.cum[c.i],e.dir=l,e.v=0,e.top=5.5+this.r()*4,e.x=1e6,e.att=e.ev=0;return}}cand(e,t,i){this.ccs=this.ccs||{};let s=this.ccs[i];if(s&&Math.hypot(e-s.x,t-s.z)<30)return s.l;let r=[...vr.near(e,t,i)];return this.ccs[i]={x:e,z:t,l:r},r}voie(e){let t=e.R,i=t.w/2,s=i+(t.c===0||t.c===1?.5:.35)+e.off*.55+(e.stand?.35:0);for(let r of[s,s+.7,i+.4,s+1.5,i+2.3,i+.15,i+3.4,i+4.8]){let o=!0;for(let a of[0,1.3]){Bn(t,Re(e.s+a*e.dir,0,t.len),qt);let c=qt.x+qt.dz*e.side*r,u=qt.z-qt.dx*e.side*r;if(!J0(c,u)||!Io(c,u,.3)||!fb(c,u,.3)){o=!1;break}}if(o)return r}return null}passant(e,t,i,s,r,o){if((!e.R||Math.hypot(e.x-i,e.z-s)>130)&&(e.R||o||this.r()<.05)&&this.spawn(e,i,s,120,o),!e.R){e.m.setMatrixAt(e.i,rb),e.x=1e6,e.z=1e6;return}let a=e.R.w/2;if((e.k-=t)<=0){e.k=.35+this.r()*.1;let m=this.voie(e);if(m!==null)e.d=m;else if(e.R.c<2&&!e.tr&&!e.stand){e.side*=-1;let _=this.voie(e);_!==null?(e.d=_,e.tr=1):(e.side*=-1,e.d=J0(e.x,e.z)?e.d:a+.1)}else e.R.c<2?e.d=Math.max(e.d,a+.1):e.d=Math.max(.3,a-.25);if(!e.tr&&!e.stand&&e.R.c<2&&this.r()<.004){let _=Math.hypot(e.x-r.x,e.z-r.z)>11||Math.abs(r.v)<1;for(let y of this.cars)y.R&&Math.abs(y.x-e.x)<20&&Math.abs(y.z-e.z)<20&&(_=!1);if(_){e.side*=-1;let y=this.voie(e);y!==null?(e.d=y,e.tr=1):e.side*=-1}}}let c=e.side*e.d,u=c-e.lat;if(e.tr&&Math.abs(e.lat)>a&&e.lat*e.side>0&&(e.tr=0),e.lat+=Re(u,-(e.tr?1.45:.85)*t,(e.tr?1.45:.85)*t),(!e.stand||e.tr)&&(e.s+=e.top*e.dir*t*(e.tr?.12:Math.abs(u)>.4?.6:1)),e.s<=0||e.s>=e.R.len){let m=e.s<=0?0:e.R.p.length/2-1,_=(xr.get(wo(e.R.p[m*2],e.R.p[m*2+1]))||[]).filter(([y])=>y!==e.R&&y.len>4);if(_.length){let[y,v]=Wt(this.r,_);e.R=y,e.s=Re(y.cum[v],.02,y.len-.02),e.dir=v===0?1:v===y.p.length/2-1?-1:this.r()<.5?1:-1,Bn(y,e.s,qt);let E=(e.x-qt.x)*qt.dz-(e.z-qt.z)*qt.dx;e.side=E<0?-1:1,e.d=y.w/2+.5,e.lat=Re(E,-e.d-2,e.d+2),e.tr=0,e.k=0}else e.dir*=-1,e.s=Re(e.s,.02,e.R.len-.02)}Bn(e.R,e.s,qt);let h=qt.x+qt.dz*e.lat-e.x,l=qt.z-qt.dx*e.lat-e.z;e.fuite>0&&(e.fuite-=t,e.fu&&Io(e.x+e.fu[0]*.5,e.z+e.fu[1]*.5,.3)&&(h=e.fu[0]*9,l=e.fu[1]*9));let f=Math.hypot(h,l),d=Math.min(f,(e.fuite>0?2.3:e.top*1.9)*t),p=f>1e-5?d/f:0;e.x+=h*p,e.z+=l*p;let g=d/t;e.vit+=(g-e.vit)*Math.min(1,t*6);let x=e.vit>.25&&f>1e-4?Math.atan2(h,l):e.stand?Math.atan2(-qt.dz*e.side,qt.dx*e.side):e.a;e.a+=Math.atan2(Math.sin(x-e.a),Math.cos(x-e.a))*Math.min(1,t*5),e.pas+=d*4.4,e.m.pas.setXY(e.i,e.pas%6.2832,e.vit<.15?0:Re(e.vit*.42,.18,.62)),e.m.setMatrixAt(e.i,k(e.x,De(e.x,e.z)+(Math.abs(e.lat)<a?.16:.08)-(e.vit>.15?Math.abs(Math.sin(e.pas))*.018:0),e.z,0,e.a,0,(e.t===0?1.03:e.t===1?1:.97)*(.94+e.ph%1*.1)))}update(e,t,i,s,r,o){let a=qt;for(let c of this.cars){if((!c.R||Math.hypot(c.x-t,c.z-i)>260&&c.x<1e5)&&(c.R||o||this.r()<.03)&&this.spawn(c,t,i,240,o),!c.R){c.x=1e6,c.z=1e6;continue}let u=c.top*(c.R.c===0?1.25:.8);Bn(c.R,c.s,a);let h=a.dx*c.dir,l=a.dz*c.dir,f=(_,y,v,E=1.7)=>{let M=_-c.x,R=y-c.z,I=M*h+R*l,w=Math.abs(M*l-R*h);I>0&&I<v&&w<E&&(u=Math.min(u,Math.max(0,(I-c.hz-2.1)*1.1)))};if(c.x<1e5){let _=u;f(r.x,r.z,14),c.att=u<_&&c.v<.6?(c.att||0)+e:Math.max(0,(c.att||0)-e*.35),c.ev=(c.ev||0)+Re((c.att>2?2.3:0)-(c.ev||0),-e*.9,e*1.1),c.ev>.6&&u<1&&(u=1);for(let y of this.cars)y!==c&&y.R&&Math.abs(y.x-c.x)<14&&Math.abs(y.z-c.z)<14&&(Math.cos(y.a-c.a)>.2||y.i<c.i&&Math.cos(y.a-c.a)>-.7)&&f(y.x,y.z,12);for(let y of this.ppl)y.R&&(y.tr||Math.abs(y.lat)<y.R.w/2-.35)&&Math.abs(y.x-c.x)<13&&Math.abs(y.z-c.z)<13&&f(y.x,y.z,12,y.tr?2.1:1.15)}if(c.v+=Re(u-c.v,-9*e,2.6*e),c.s+=c.v*c.dir*e,c.s<=0||c.s>=c.R.len){let _=c.s<=0?0:c.R.p.length/2-1,y=(xr.get(wo(c.R.p[_*2],c.R.p[_*2+1]))||[]).filter(([v,E])=>v!==c.R&&v.c<2);if(y.length){let[v,E]=Wt(this.r,y);c.R=v,c.s=v.cum[E],c.dir=E===0?1:E===v.p.length/2-1?-1:this.r()<.5?1:-1}else c.dir*=-1,c.s=Re(c.s,.01,c.R.len-.01)}Bn(c.R,c.s,a);let d=Re(c.R.w*.25,1.05,1.9)+(c.ev||0);c.ev>0&&Ot(a.x-a.dz*c.dir*(d+1),a.z+a.dx*c.dir*(d+1))&1&&(d-=c.ev);let p=a.x-a.dz*c.dir*d,g=a.z+a.dx*c.dir*d,x=Math.atan2(a.dx*c.dir,a.dz*c.dir);(c.x>1e5||Math.hypot(p-c.x,g-c.z)>14)&&(c.x=p,c.z=g,c.a=x);let m=1-Math.exp(-5*e);c.x+=(p-c.x)*m,c.z+=(g-c.z)*m,c.a+=Math.atan2(Math.sin(x-c.a),Math.cos(x-c.a))*m}Hl.trace(t,i,this.cars);for(let c of this.ppl)this.passant(c,e,t,i,r,o);for(let c of this.mp)c.instanceMatrix.needsUpdate=!0,c.pas.needsUpdate=!0}},qt={}});function xb(){try{let n=JSON.parse(localStorage.getItem(hg));if(n&&n.v===ug&&Array.isArray(n.panier)){let e={...Ua(),...n,stats:{...Ua().stats,...n.stats},permis:{...Ua().permis,...n.permis}};(!Array.isArray(e.vehicules)||!e.vehicules.includes("velo"))&&(e.vehicules=["velo"]),e.argent=Ws(e.argent);for(let t of e.entreprises)if(t.caisse!==void 0&&(t.caisse=Ws(t.caisse)),t.prix)for(let i in t.prix)t.prix[i]=Math.max(Sr,Ws(t.prix[i]));return e}}catch{}return Ua()}function Da(){if(No){No=!1;try{localStorage.setItem(hg,JSON.stringify(Fe))}catch{}}}function vb(){let n=new Date;return n.getFullYear()*1e3+Math.floor((n-new Date(n.getFullYear(),0,1))/864e5)}function Gl(n){let e=Cn[n];if(!e||e.perdu)return 0;let t=vb()*31+[...n].reduce((s,r)=>s*33+r.charCodeAt(0)|0,7),i=Zt(t)();return Math.max(Sr,Ws(e.p*(.85+i*.3)))}function yb(){let n={},e=()=>new nt,t=(o,a,c,u=8)=>new Yt(o,a,c,u),i=(o,a,c)=>new Mt(o,a,c),s=(o,a=8,c=6)=>new Nn(o,a,c),r=e();r.add(t(.045,.045,.24),"#a9d8ea",k(0,.045,0,0,0,Math.PI/2)),r.add(t(.018,.018,.04),"#1e5fd0",k(.14,.045,0,0,0,Math.PI/2)),n.bouteille=r,r=e(),r.add(t(.033,.033,.12,10),"#c8302c",k(0,.033,0,0,0,Math.PI/2)),r.add(t(.034,.034,.012,10),"#d9d9d9",k(.06,.033,0,0,0,Math.PI/2)),n.canette=r,r=e(),r.add(i(.5,.06,.62),"#b98b55",k(0,.03,0)),r.add(i(.48,.01,.02),"#8d6637",k(0,.062,0)),n.carton=r,r=e(),r.add(t(.04,.04,.22),"#2f6b3a",k(0,.04,0,0,0,Math.PI/2)),r.add(t(.016,.022,.07),"#2f6b3a",k(.14,.04,0,0,0,Math.PI/2)),n.verre=r,r=e(),r.add(i(.55,.04,.8),"#ece4cc",k(0,.02,0,0,.3,0)),r.add(i(.3,.005,.2),"#c0392b",k(0,.043,0,0,.3,0)),n.sac=r,r=e(),r.add(i(.62,.05,.34),"#7a4a2a",k(0,.08,0,.1,0,.08)),r.add(t(.02,.02,.9,5),"#5d3a22",k(.05,.04,.1,0,.6,Math.PI/2)),r.add(i(.25,.2,.03),"#8a5532",k(-.2,.1,-.1,.2,.4,0)),n.ferraille=r,r=e(),r.add(new nn(.3,.1,8,18),"#1f1f1f",k(0,.1,0,Math.PI/2)),n.pneu=r,r=e();for(let o=0;o<4;o++)r.add(t(.025,.03,.9,5),"#7a5a3a",k(0,.03+o%2*.04,-.1+o*.07,0,.2*o,Math.PI/2));n.bois=r,r=e(),r.add(s(.06),"#e3a22c",k(0,.06,0,0,0,0,[1,.85,1.3])),r.add(s(.03),"#6e9a2c",k(0,.09,.05)),n.mangue=r,r=e(),r.add(s(.11,10,8),"#6e5232",k(0,.1,0,0,0,0,[1,.9,1.1])),n.coco=r,r=e(),r.add(i(.11,.025,.09),"#4a2e1a",k(0,.013,0)),n.portefeuille=r,r=e(),r.add(i(.075,.012,.15),"#151515",k(0,.006,0)),r.add(i(.065,.002,.13),"#27445a",k(0,.013,0)),n.telephone=r;for(let o in n)n[o]=n[o].geo();return n}function fg(n){let{scene:e,S:t,keys:i,toast:s,places:r}=n,o=null,a=()=>o?o.sac():12,c=yb(),u={},h=[],l=0,f=null,d=null,p=null,g=!1,x=0;for(let O in Cn){let ee=new Un(c[O],ft.solid,24);ee.count=0,ee.castShadow=!1,ee.receiveShadow=!0,ee.frustumCulled=!1,e.add(ee),u[O]=ee}let m=new Un(new Xc(.11,0),new Jn({color:"#f3c659"}),40);m.count=0,m.frustumCulled=!1,e.add(m);let _=r.find(O=>/Volo/.test(O.n)),y=he.pois.filter(O=>O[0]==="q"&&O[1]!=="Moroni"),v=Object.keys(Cn),E=v.reduce((O,ee)=>O+Cn[ee].w,0),M=Math.random,R=()=>{let O=M()*E;for(let ee of v)if(O-=Cn[ee].w,O<=0)return ee;return"bouteille"};function I(O){for(let ee=0;ee<6;ee++){let le=M()*6.283,ve=O?18+M()*150:90+M()*90,ue=t.x+Math.cos(le)*ve,S=t.z+Math.sin(le)*ve,T=cn(ue,S,30,2);if(!T)continue;let Q=M()<.5?1:-1,se=Math.hypot(T.s.dx,T.s.dz)||1,pe=T.s.dz/se,te=-T.s.dx/se,me=T.s.w/2+.4+M()*.9,ye=T.x+pe*me*Q,Se=T.z+te*me*Q;if(Ot(ye,Se)&1||Ot(ye+.6,Se)&1||Ot(ye,Se+.6)&1)continue;let Be=De(ye,Se);if(Be<.8||h.some(ze=>Math.abs(ze.x-ye)<4&&Math.abs(ze.z-Se)<4))continue;let be=R(),Ce={t:be,x:ye,y:Be,z:Se,ry:M()*6.28};if(Cn[be].perdu){let ze=y.length?y[M()*y.length|0]:null;Ce.owner={nom:lg[M()*lg.length|0],q:ze?ze[1]:"Moroni",x:ze?ze[2]:_.x,z:ze?ze[3]:_.z}}h.push(Ce);return}}let w=new tt,b=new tn,C=new W,H=new W(1,1,1),Z=new on;function J(O){let ee={};for(let ve in u)ee[ve]=0;let le=0;for(let ve of h){let ue=Math.hypot(ve.x-t.x,ve.z-t.z);if(ue>120)continue;let S=u[ve.t];ee[ve.t]>=24||(w.compose(C.set(ve.x,ve.y,ve.z),b.setFromEuler(Z.set(0,ve.ry,0)),H.set(1,1,1)),S.setMatrixAt(ee[ve.t]++,w),ue<45&&le<40&&(w.compose(C.set(ve.x,ve.y+.85+Math.sin(O*2.4+ve.x)*.08,ve.z),b.setFromEuler(Z.set(0,O*1.6,0)),H.set(1,1.4,1)),m.setMatrixAt(le++,w)))}for(let ve in u)u[ve].count=ee[ve],u[ve].instanceMatrix.needsUpdate=!0;m.count=le,m.instanceMatrix.needsUpdate=!0}let N=Uo("#eco"),D=Uo("#act"),q=Uo("#guide");function F(){N.innerHTML="",N.append(wt("span",{className:"eco-a",textContent:Hn(Fe.argent)}),wt("span",{className:"eco-b",textContent:"Bien "+Fe.bien}),ln(`Panier ${Fe.panier.length}/${a()}`,()=>U("panier"),"eco-p")),N.classList.toggle("neuf",!Fe.stats.ramasses&&!Fe.argent&&!Fe.courses),o&&N.append(ln("Travail",()=>o.courses(),"eco-t"));let O=["Ramasse des objets au bord des rues : ralentis pr\xE8s d\u2019un rep\xE8re dor\xE9, puis "+(matchMedia("(pointer:coarse)").matches?"touche le bouton jaune.":"touche E."),"Va au march\xE9 Volo-Volo (il est sur la carte).","Vends ton panier au march\xE9.",`Ouvre ton \xE9tal au march\xE9 : il faut ${Hn(Gs.argent)} et ${Gs.bien} de Bien.`,"Fais une livraison : bouton \xAB Travail \xBB, en haut.","Passe le permis et ach\xE8te une moto au garage (voir la carte).","Ach\xE8te une voiture : il faut le permis voiture et un bon budget."];Fe.guide<O.length&&!Fe.guideOff&&N.append(ln(`\xC9tape ${Fe.guide+1}/${O.length}`,()=>{K=q.hidden?1e9:0,V()},"eco-e")),q.innerHTML="",Fe.guide<O.length&&q.append(wt("b",{textContent:`\xC9tape ${Fe.guide+1} sur ${O.length}`})," ",O[Fe.guide]," ",ln("Fermer",()=>{K=0,V()}),ln("Ne plus afficher",()=>{Fe.guideOff=!0,K=0,On(),F(),s("\xC9tapes masqu\xE9es","Tu peux les remettre depuis ton panier.")})),V()}let K=0,A=0,V=()=>{q.hidden=!(K>0)||Fe.guideOff||Fe.guide>6},G=O=>{let ee=Fe.guide;if(ee!==O)return;let le=Fe;do ee++;while(ee<7&&[()=>le.stats.ramasses,()=>0,()=>le.stats.vendus,()=>Do(),()=>le.courses,()=>le.vehicules.includes("moto"),()=>le.vehicules.includes("puce")][ee]());Fe.guide=ee,On(),O===3&&s("Bravo !","Ton \xE9tal est ouvert. Reviens encaisser tes ventes."),K=ee<7?7:0,F()};function ce(O){if(Fe.panier.length>=a()){s("Panier plein","Va vendre au march\xE9 Volo-Volo.");return}h.splice(h.indexOf(O),1);let ee=Cn[O.t];Fe.panier.push(O.owner?{t:O.t,owner:O.owner}:{t:O.t}),Fe.stats.ramasses++,ee.d&&Fe.bien++,On(),F(),G(0),O.owner?s(`${ee.nom} de ${O.owner.nom}`,`Il ne se vend pas. ${O.owner.nom} habite \xE0 ${O.owner.q} : va le lui rendre (voir la carte).`):s(ee.nom+(ee.d?" \xB7 +1 Bien":""),ee.d?"Dans ton panier. La rue est plus propre.":`Dans ton panier. Prix au march\xE9 : environ ${Hn(Gl(O.t))}.`)}function X(O){let ee=Fe.panier[O];Fe.panier.splice(O,1),Fe.bien+=8,Fe.stats.rendus++,On(),F(),s(`${ee.owner.nom} te remercie !`,`Tu as rendu son ${Cn[ee.t].nom.toLowerCase()}. +8 Bien.`)}function B(O,ee){let le=0,ve=0;for(let ue=Fe.panier.length-1;ue>=0&&ve<ee;ue--)Fe.panier[ue].t===O&&!Fe.panier[ue].owner&&(Fe.panier.splice(ue,1),le+=Gl(O),ve++);ve&&(Fe.argent+=le,Fe.stats.vendus+=ve,Fe.stats.gagne+=le,On(),F(),G(2),Y())}function U(O){p=O,g=!0;for(let ee in i)i[ee]=0;Uo("#ecop").hidden=!1,Y()}function z(){p=null,g=!1,Uo("#ecop").hidden=!0,Da()}let j=!1;function Y(){let O=Uo("#ecop");O.innerHTML="";let ee=wt("div",{className:"ecop-in"});O.append(ee);let le=(ue,S)=>{ee.append(wt("div",{className:"ecop-h"},wt("h2",{textContent:ue}),ln("Fermer",z,"ecop-x"))),S&&ee.append(wt("p",{textContent:S}))},ve=()=>{let ue={};for(let S of Fe.panier)S.owner||(ue[S.t]=(ue[S.t]||0)+1);return ue};if(typeof p=="object"&&p){le(p.titre),p.f(ee,{el:wt,btn:ln,refaire:Y});return}if(p==="panier"){le(`Ton panier (${Fe.panier.length}/${a()})`),Fe.panier.length||ee.append(wt("p",{textContent:"Il est vide. Ramasse des objets au bord des rues."}));let ue=ve();for(let S in ue)ee.append(wt("div",{className:"ecop-l"},wt("span",{textContent:`${ue[S]} \xD7 ${ue[S]>1?Cn[S].pl:Cn[S].nom}`}),wt("small",{textContent:`environ ${Hn(Gl(S))} pi\xE8ce`})));Fe.panier.forEach(S=>{S.owner&&ee.append(wt("div",{className:"ecop-l perdu"},wt("span",{textContent:`${Cn[S.t].nom} de ${S.owner.nom}`}),wt("small",{textContent:`\xC0 rendre \xE0 ${S.owner.q}`})))}),ee.append(wt("p",{className:"ecop-s",textContent:`Argent : ${Hn(Fe.argent)} \xB7 Bien : ${Fe.bien} \xB7 Objets ramass\xE9s : ${Fe.stats.ramasses} \xB7 Objets rendus : ${Fe.stats.rendus}`})),Fe.guideOff&&ee.append(ln("R\xE9afficher les \xE9tapes",()=>{Fe.guideOff=!1,On(),F(),Y()})),j?ee.append(wt("div",{className:"ecop-conf"},wt("p",{textContent:"Tout effacer et recommencer de z\xE9ro ? Ton argent, ton Bien, ton panier, ton \xE9tal et tes v\xE9hicules seront perdus."}),ln("Oui, tout effacer",()=>{Fe=Ua(),No=!0,Da(),j=!1,z(),fe(),F(),n.recommence&&n.recommence(),s("Nouvelle partie","Bonne route !")},"ecop-danger"),ln("Non, je garde ma partie",()=>{j=!1,Y()}))):ee.append(ln("Recommencer",()=>{j=!0,Y()},"ecop-reset"));return}if(p==="marche"){le("March\xE9 Volo-Volo","Les prix changent un peu chaque jour.");let ue=ve(),S=0;Object.keys(ue).length||ee.append(wt("p",{textContent:"Tu n\u2019as rien \xE0 vendre. Ramasse des objets au bord des rues."}));for(let Q in ue){let se=Gl(Q);S+=se*ue[Q],ee.append(wt("div",{className:"ecop-l"},wt("span",{textContent:`${ue[Q]} \xD7 ${ue[Q]>1?Cn[Q].pl:Cn[Q].nom}`}),wt("small",{textContent:`${Hn(se)} pi\xE8ce`}),ln("Vendre 1",()=>B(Q,1)),ln("Tout",()=>B(Q,99))))}S&&ee.append(ln(`Tout vendre : ${Hn(S)}`,()=>{for(let Q in ue)B(Q,99)},"ecop-go")),Fe.panier.some(Q=>Q.owner)&&ee.append(wt("p",{className:"ecop-s",textContent:"Les objets perdus ne se vendent pas : rends-les \xE0 leur propri\xE9taire."}));let T=Do();if(T)ee.append(ln(`G\xE9rer ton \xE9tal \xAB ${T.nom} \xBB`,()=>{p="etal",Y()},"ecop-go"));else{let Q=Fe.argent>=Gs.argent&&Fe.bien>=Gs.bien;if(ee.append(wt("h3",{textContent:"Ouvrir ton \xE9tal"}),wt("p",{textContent:`Il faut ${Hn(Gs.argent)} et ${Gs.bien} de Bien. Tu as ${Hn(Fe.argent)} et ${Fe.bien} de Bien.`})),Q){let se=wt("input",{type:"text",maxLength:24,placeholder:"Invente un nom pour ton \xE9tal",className:"ecop-in-nom"});ee.append(se,wt("small",{textContent:"Invente un nom : pas celui d\u2019un vrai commerce."}),ln(`Acheter l\u2019\xE9tal : ${Hn(Gs.argent)}`,()=>{let pe=se.value.trim().replace(/\s+/g," ");if(pe.length<2){se.focus(),se.placeholder="\xC9cris un nom d\u2019au moins 2 lettres";return}Fe.argent-=Gs.argent,Fe.entreprises.push({type:"etal",nom:pe,stock:{},prix:Object.fromEntries(Object.entries(Lo).map(([te,me])=>[te,me.r])),caisse:0,ventes:0,acc:{}}),On(),fe(),F(),G(3),p="etal",Y()},"ecop-go"))}}return}if(p==="etal"){let ue=Do();le(`Ton \xE9tal \xAB ${ue.nom} \xBB`,"Ach\xE8te du stock chez le grossiste, fixe tes prix. Un prix juste attire les clients et te donne du Bien ; trop cher, ils partent.");for(let S in Lo){let T=Lo[S],Q=ue.stock[S]||0,se=ue.prix[S],pe=se/T.r,te=pe<=1.15?["Prix juste","ok"]:pe<=1.45?["Un peu cher","moy"]:["Trop cher","ko"];ee.append(wt("div",{className:"ecop-l etal"},wt("span",{textContent:`${T.nom} \xB7 stock ${Q}`}),wt("small",{className:te[1],textContent:`${Hn(se)} \xB7 ${te[0]}`}),ln("\u221225",()=>{ue.prix[S]=Math.max(Sr,se-Sr),On(),Y()}),ln("+25",()=>{ue.prix[S]=se+Sr,On(),Y()}),ln(`+10 (${Hn(T.a*10)})`,()=>{if(Fe.argent<T.a*10){s("Pas assez d\u2019argent",`Il faut ${Hn(T.a*10)}.`);return}Fe.argent-=T.a*10,ue.stock[S]=Q+10,On(),F(),Y()})))}ee.append(wt("p",{className:"ecop-s",textContent:`Ventes : ${ue.ventes} \xB7 Dans la caisse : ${Hn(ue.caisse)}`})),ue.caisse>0&&ee.append(ln(`Encaisser ${Hn(ue.caisse)}`,()=>{Fe.argent+=ue.caisse,Fe.stats.gagne+=ue.caisse,ue.caisse=0,On(),F(),Y()},"ecop-go")),ee.append(ln("Retour au march\xE9",()=>{p="marche",Y()}))}}let ie=null;function fe(){ie&&(e.remove(ie),ie=null);let O=Do();if(!O||!_||!_.pose)return;let[ee,le,ve]=_.pose,ue=ee+Math.cos(ve)*3.4,S=le-Math.sin(ve)*3.4;Ot(ue,S)&1&&(ue=ee-Math.cos(ve)*3.4,S=le+Math.sin(ve)*3.4);let T=new nt;T.add(new Mt(2.4,.08,1.1),"#8a6a48",k(0,.8,0));for(let Be of[-1.1,1.1])for(let be of[-.45,.45])T.add(new Mt(.07,.8,.07),"#6b5036",k(Be,.4,be));for(let Be of[-1.2,1.2])T.add(new Yt(.03,.03,2.4,5),"#77706a",k(Be,1.2,-.5));T.add(new Mt(2.8,.05,1.9),"#1f7a4d",k(0,2.4,0,.2));let Q=["#e3a22c","#f0cf3a","#6e5232","#c7a46a","#e06a3a"];for(let Be=0;Be<12;Be++)T.add(new an(.12,0),Q[Be%5],k(-.9+Be%6*.36,.92,-.2+(Be/6|0)*.36));let se=new Pt,pe=new je(T.geo(),ft.solid);pe.castShadow=!0,se.add(pe);let te=document.createElement("canvas");te.width=512,te.height=96;let me=te.getContext("2d");me.fillStyle="#f3c659",me.fillRect(0,0,512,96),me.fillStyle="#1c2a30",me.font='800 46px Figtree,"Segoe UI",sans-serif',me.textAlign="center",me.textBaseline="middle",me.fillText(O.nom,256,50,480);let ye=new oi(te);ye.colorSpace=yt;let Se=new je(new An(2.4,.45),new Jn({map:ye,side:Qt}));Se.position.set(0,2.05,.56),se.add(Se),se.position.set(ue,De(ue,S),S),se.rotation.y=ve+Math.PI,e.add(se),ie=se,O.x=ue,O.z=S}fe(),document.addEventListener("keydown",O=>{if(!document.querySelector("#priere:not([hidden]),#lieu:not([hidden])")){if(g){O.code==="Escape"&&(z(),O.preventDefault()),O.stopPropagation();return}O.code==="KeyE"&&!O.repeat&&t.mode==="ride"&&(O.preventDefault(),O.stopPropagation(),ne())}},!0),D.onclick=()=>ne();function ne(){f&&(f.k==="item"?ce(f.it):f.k==="rendre"?X(f.i):f.k==="plus"?f.faire():U(f.k))}function re(O,ee){if(t.mode!=="ride"){D.hidden=!0;return}if(l-=O,l<=0){l=.4;for(let se=h.length-1;se>=0;se--)Math.hypot(h[se].x-t.x,h[se].z-t.z)>240&&h.splice(se,1);for(let se=0;se<3&&h.length<34;se++)I(h.length<12)}J(ee);let le=Do();if(le)for(let se in Lo){if(!(le.stock[se]||0))continue;let te=le.prix[se]/Lo[se].r,me=te<=1?1+(1-te)*1.5:Math.exp(-3.4*(te-1));for(le.acc[se]=(le.acc[se]||0)+O/60*1.3*me;le.acc[se]>=1&&le.stock[se]>0;)le.acc[se]-=1,le.stock[se]--,le.caisse+=le.prix[se],le.ventes++,te<=1.15&&(Fe.bienFrac+=.2,Fe.bienFrac>=1&&(Fe.bienFrac-=1,Fe.bien++,F())),On();te>1.6&&Math.random()<O/90&&s("Les clients repartent",`Ton prix est trop \xE9lev\xE9 pour : ${Lo[se].nom.toLowerCase()}.`)}A+=O,!Fe.guide&&!Fe.guideOff&&A>120&&A-O<=120&&(K=8,V()),K>0&&K<1e8&&(K-=O)<=0&&V();let ve=Math.abs(t.v);f=null;let ue="",S=null,T=2.7;for(let se of h){let pe=Math.hypot(se.x-t.x,se.z-t.z);pe<T&&(T=pe,S=se)}let Q=o&&o.action(ve);if(Q)ue=Q.txt,Q.faire&&(f={k:"plus",faire:Q.faire});else if(S)ve>2.8?ue=`Ralentis pour ramasser : ${Cn[S.t].nom.toLowerCase()}`:(f={k:"item",it:S},ue=`Ramasser : ${Cn[S.t].nom.toLowerCase()}`);else{let se=Fe.panier.findIndex(pe=>pe.owner&&Math.hypot(pe.owner.x-t.x,pe.owner.z-t.z)<45);if(se>=0){let pe=Fe.panier[se];ve<2.8?(f={k:"rendre",i:se},ue=`Rendre le ${Cn[pe.t].nom.toLowerCase()} \xE0 ${pe.owner.nom}`):ue=`Ralentis : ${pe.owner.nom} est par ici`}else _&&Math.hypot(_.x-t.x,_.z-t.z)<120&&(G(1),ve<2.8?(f={k:"marche"},ue="March\xE9 Volo-Volo : vendre"):ue="Ralentis pour entrer au march\xE9")}D.hidden=!ue,ue&&(D.textContent=ue+(f?" (E)":""),D.classList.toggle("off",!f)),x+=O,x>5&&(x=0,Da())}return addEventListener("pagehide",()=>{No=!0,Da()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(No=!0,Da())}),F(),{...{etat:()=>Fe,kmf:Hn,sauver:On,majHud:F,etape:G,gagner(O){O=Ws(O),Fe.argent+=O,Fe.stats.gagne+=O,On(),F()},bien(O){Fe.bien+=O,On(),F()},payer(O){return Fe.argent<O?!1:(Fe.argent-=O,On(),F(),!0)},page(O,ee){U({titre:O,f:ee})},brancher(O){o=O,F()}},update:re,bloque:()=>g,marques:()=>{let O=[];for(let le of Fe.panier)le.owner&&O.push({x:le.owner.x,z:le.owner.z,n:`${le.owner.nom} (${Cn[le.t].nom.toLowerCase()})`,c:"#f3c659"});let ee=Do();return ee&&ee.x!==void 0&&O.push({x:ee.x,z:ee.z,n:`Ton \xE9tal \xAB ${ee.nom} \xBB`,c:"#1f7a4d"}),o?[...O,...o.marques()]:O},fermer:z,items:h,agir:ne,ouvrir:U}}var Cn,Lo,Gs,lg,Sr,Ws,ug,hg,Ua,Fe,No,On,Do,Hn,Uo,wt,ln,ld=_n(()=>{jn();ui();Hs();La();Cn={bouteille:{nom:"Bouteille en plastique",pl:"Bouteilles en plastique",p:25,w:20,d:1},canette:{nom:"Canette",pl:"Canettes",p:25,w:16,d:1},carton:{nom:"Carton",pl:"Cartons",p:50,w:12,d:1},verre:{nom:"Bouteille en verre",pl:"Bouteilles en verre",p:25,w:8,d:1},sac:{nom:"Sac de riz vide",pl:"Sacs de riz vides",p:50,w:6,d:1},ferraille:{nom:"Ferraille",pl:"Ferraille",p:150,w:6,d:1},pneu:{nom:"Vieux pneu",pl:"Vieux pneus",p:200,w:2,d:1},bois:{nom:"Bois sec",pl:"Bois sec",p:50,w:8,d:0},mangue:{nom:"Mangue tomb\xE9e",pl:"Mangues tomb\xE9es",p:75,w:8,d:0},coco:{nom:"Noix de coco",pl:"Noix de coco",p:125,w:6,d:0},portefeuille:{nom:"Portefeuille",pl:"Portefeuilles",p:0,w:.8,perdu:1},telephone:{nom:"T\xE9l\xE9phone",pl:"T\xE9l\xE9phones",p:0,w:.7,perdu:1}},Lo={mangues:{nom:"Mangues",a:50,r:75},bananes:{nom:"Bananes",a:25,r:50},cocos:{nom:"Noix de coco",a:100,r:150},mkatra:{nom:"Mkatra (galettes)",a:50,r:100},jus:{nom:"Jus de fruits",a:100,r:175}},Gs={argent:5e3,bien:25},lg=["Said","Ali","Fatima","Mariama","Ahmed","Zaharia","Mohamed","Anrifa","Ibrahim","Nassur","Echata","Youssouf","Halima","Abdou","Rachida","Moussa","Faouzia","Hamada"],Sr=25,Ws=n=>Math.max(0,Math.round(n/Sr)*Sr),ug=1,hg="mv_eco",Ua=()=>({v:ug,argent:0,bien:0,bienFrac:0,panier:[],entreprises:[],guide:0,guideOff:!1,vehicules:["velo"],veh:"velo",permis:{moto:!1,auto:!1},courses:0,stats:{ramasses:0,rendus:0,vendus:0,gagne:0}}),Fe=xb();No=!1,On=()=>{No=!0};Do=()=>Fe.entreprises.find(n=>n.type==="etal");Hn=n=>Math.round(n).toLocaleString("fr-FR")+" KMF";Uo=n=>document.querySelector(n),wt=(n,e={},...t)=>{let i=Object.assign(document.createElement(n),e);return i.append(...t),i},ln=(n,e,t="")=>{let i=wt("button",{textContent:n,className:t});return i.onclick=e,i}});function dg({S:n,keys:e,entree:t,toast:i,scene:s,traffic:r,makeBike:o,son:a}){let c=(N,D)=>{let q=new Un(N,ft.solid,1);q.setColorAt(0,new Qe(D)),q.setMatrixAt(0,new tt),q.castShadow=q.receiveShadow=!0,q.frustumCulled=!1;let F=new Pt;return F.add(q),F},u={},h=!1,l=0;try{l=+localStorage.getItem("mv_cabre")||0,h=localStorage.getItem("mv_vue")==="1"}catch{}Object.assign(n,{veh:"velo",wh:0,whv:0,whd:0,chute:0,chocs:0,moteur:0,camA:null});function f(N){if(u[N])return u[N];let D=qn[N],q,F;return N==="velo"?(q=o(),F=W0(ft.solid)):N==="moto"?(q=X0(ft.solid),F=Fl(ft.solid)):(q=Y0(ft.solid,N,D.teinte),F=c(Tr(N),D.teinte)),D.type!=="velo"&&q.traverse(K=>{K.isMesh&&(K.receiveShadow=!0)}),q.visible=F.visible=!1,s.add(q,F),u[N]={p:q,e:F}}let d=f("velo");function p(N){qn[N]&&(d.p.visible=d.e.visible=!1,n.veh=N,n.v=n.st=n.wh=n.whv=n.roll=0,d=f(N),document.body.dataset.veh=qn[N].type)}function g(){h=!h,n.camA=null;try{localStorage.setItem("mv_vue",+h)}catch{}}let x=()=>{d.p.visible=d.e.visible=!1},m=-9,_=(N,D)=>{N<1.6||n.t-m<.7||(m=n.t,n.chocs++,a&&a.choc(Math.min(1,N/9),D))};function y(N,D){let q=0,F=0,K=Math.sin(n.a),A=Math.cos(n.a),V=(G,ce,X,B)=>{n.x+=G*X,n.z+=ce*X;let U=-(K*G+A*ce)*Math.sign(n.v||1);if(q=Math.max(q,U),F=Math.max(F,U*Math.abs(n.v)),N){let z=G*A-ce*K;n.a+=Re(z*X/Math.abs(N)*Math.sign(N)*.7,-.05,.05)}else if(B){let z=-ce,j=G,Y=Math.sign(z*K+j*A)||1,ie=Math.atan2(z*Y,j*Y);n.a+=Math.atan2(Math.sin(ie-n.a),Math.cos(ie-n.a))*.09}};for(let G=0;G<3;G++){let ce=!1,X=()=>n.x+Math.sin(n.a)*N,B=()=>n.z+Math.cos(n.a)*N;for(let U of Zi.near(X(),B(),D+2)){let z=X(),j=B(),Y=U.length,ie=1e9,fe=0,ne=0;for(let O=0;O<Y;O+=2){let ee=(O+2)%Y,le=U[ee]-U[O],ve=U[ee+1]-U[O+1],ue=Re(((z-U[O])*le+(j-U[O+1])*ve)/(le*le+ve*ve||1),0,1),S=U[O]+le*ue,T=U[O+1]+ve*ue,Q=Math.hypot(z-S,j-T);Q<ie&&(ie=Q,fe=S,ne=T)}let re=Xi(U,z,j);if(!re&&ie>=D)continue;let L=(z-fe)/(ie||1),_e=(j-ne)/(ie||1);re&&(L=-L,_e=-_e),V(L,_e,re?ie+D:D-ie,!0),ce=!0}if(!ce)break}for(let G of Ia(n.x+K*N,n.z+A*N,D+3)){let ce=n.x+K*N-G.x,X=n.z+A*N-G.z;if(G.r){let B=Math.hypot(ce,X),U=D+G.r-B;U>0&&V(ce/(B||1),X/(B||1),Math.min(U,.14))}else{let B=Math.cos(G.a),U=Math.sin(G.a),z=ce*B-X*U,j=ce*U+X*B,Y=G.hx+D-Math.abs(z),ie=G.hz+D-Math.abs(j);if(Y>0&&ie>0)if(Y<ie){let fe=Math.sign(z||1);V(fe*B,-fe*U,Math.min(Y,.14))}else{let fe=Math.sign(j||1);V(fe*U,fe*B,Math.min(ie,.14))}}}q>.15&&(_(F,"mur"),n.v*=1-Re(q,0,.9)*.5)}function v(N,D){let q=Math.sin(n.a),F=Math.cos(n.a),K=qn[n.veh].av||0;for(let A of r.cars){if(!A.R)continue;let V=n.x-A.x,G=n.z-A.z;if(V*V+G*G>36)continue;let ce=Math.cos(A.a),X=Math.sin(A.a);for(let B of K?[K,-K]:[0]){let U=V+q*B,z=G+F*B,j=U*ce-z*X,Y=U*X+z*ce,ie=A.hx+D-Math.abs(j),fe=A.hz+D-Math.abs(Y);if(ie<=0||fe<=0)continue;let ne,re,L;if(ie<fe){let ee=Math.sign(j||1);ne=ee*ce,re=-ee*X,L=ie}else{let ee=Math.sign(Y||1);ne=ee*X,re=ee*ce,L=fe}let _e=Math.min(L,(1.2+Math.abs(n.v)+(A.v||0)*1.4)*N+.004);n.x+=ne*_e,n.z+=re*_e;let O=-(q*ne+F*re)*Math.sign(n.v||1);O>.1&&(_(O*Math.abs(n.v),"auto"),n.v*=1-O*Math.min(1,N*14))}}for(let A of r.ppl){if(!A.R)continue;let V=A.x-n.x,G=A.z-n.z;if(Math.hypot(V,G)>9)continue;let X=V*q+G*F,B=V*F-G*q;if(X>0&&Math.abs(B)<D+.55&&X<(K?K+1:0)+.9+Math.abs(n.v)*.25&&n.v>0){{let U=Math.sign(B||1);A.fuite=.9,A.fu=[F*U,-q*U]}X<K+D+.75&&(n.v*=1-Math.min(1,N*9))}}}function E(N,D,q){let F=(e.KeyC||t.cabre)&&!n.chute&&Math.abs(n.v)>1.6&&n.v>0;if(n.chute>0&&(n.chute=Math.max(0,n.chute-N)),!F&&n.wh<=0){n.wh=n.whv=0;return}let A=-6.4*Math.sin(.92-n.wh);if(F&&(A+=7.6+D*.8),q&&(A-=11),n.whv+=(A-n.whv*3.4)*N,n.wh+=n.whv*N,n.wh>.12&&(n.whd+=n.v*N),n.v-=n.v*.05*N,n.wh>1.3&&!n.chute&&(n.chute=1.1,n.whv=-3.2,n.v*=.35,n.wh=1.28,i("Trop haut !","Appuie par petits coups pour garder l\u2019\xE9quilibre."),n.whd=0,a&&a.choc(.4,"roue")),n.wh<=0){let V=-n.whv;if(n.wh=n.whv=0,a&&V>1&&a.choc(Math.min(.5,V*.1),"roue"),n.whd>5){let G=Math.round(n.whd);if(G>l){l=G;try{localStorage.setItem("mv_cabre",G)}catch{}i(`Cabrage : ${G} m`,"Ton nouveau record !")}else i(`Cabrage : ${G} m`,`Ton record : ${l} m`)}n.whd=0}}function M(N){let D=qn[n.veh],q=D.type==="velo",F=e.ArrowUp||e.KeyW?1:0,K=e.ArrowDown||e.KeyS?1:0,A=(e.ArrowRight||e.KeyD?1:0)-(e.ArrowLeft||e.KeyA?1:0),V=t.joy;V&&(F=Re(-V.dy*1.3+.15,0,1),K=V.dy>.55?1:0,A=Math.sign(V.dx)*Math.max(0,Math.abs(V.dx)-.12)/.88);let G=e.Space||t.frein,ce=e.ShiftLeft||e.ShiftRight,X=Math.abs(n.v);n.st+=(A-n.st)*(1-Math.exp(-N*(A?q?4.5:3.6:8)));let B=n.road=cn(n.x,n.z,14,4);n.off=!B||B.d>B.s.w/2+1.6;let U=Math.sin(n.a),z=Math.cos(n.a),j=q||D.type==="moto"?.55:1.2,Y=(De(n.x+U*1.4,n.z+z*1.4)-De(n.x-U*1.4,n.z-z*1.4))/2.8,ie;if(q){let S=(ce?D.sprint:D.top)*(n.off?.6:1)*Re(1-Y*2.2,.42,1.5);F&&(n.v+=(n.v<S?3.4*F*(1-Math.max(0,n.v)/S)+1*F:0)*N),n.v-=Re(Y,-.25,.25)*3.2*N*(n.v>.4?1:0),n.v-=n.v*(F?.02:.16)*N+(n.off?Math.sign(n.v)*.35*N:0),G||K&&n.v>.2?n.v-=Math.sign(n.v)*Math.min(Math.abs(n.v),9*N):K&&(n.v=Math.max(-1.6,n.v-2.4*N)),!F&&!K&&Math.abs(n.v)<.12&&(n.v=0),n.v=Math.min(n.v,19),E(N,F,G);let T=Math.abs(n.v);ie=-n.st*Math.sign(n.v||1)*1.75*Math.min(1,T/2.2+(A&&T<.6?.42:0))/(1+T*.115)*(1-Re(n.wh,0,1)*.55)}else{let S=D.top*(n.off?D.hors:1)*Re(1-Y*.9,.6,1.12);F&&n.v>-.3&&(n.v+=(n.v<S?D.acc*F*(1-Math.max(0,n.v)/S*.92):-1.5)*N),n.v-=Re(Y,-.3,.3)*2.4*N*(X>.3?1:0),n.v-=n.v*(F?.015:.24)*N,n.off&&n.v>S&&(n.v-=(n.v-S)*1.6*N),G||K&&n.v>.25||F&&n.v<-.3?n.v-=Math.sign(n.v)*Math.min(Math.abs(n.v),D.frein*(R()>.5?.72:1)*N):K&&(n.v=Math.max(-4.5,n.v-3*N)),!F&&!K&&Math.abs(n.v)<.15&&(n.v=0);let T=Math.abs(n.v);ie=-n.st*Math.sign(n.v||1)*Math.min(T*Math.tan(D.braq)/D.emp,D.lat/Math.max(T,1)),D.type==="moto"&&A&&T<.6&&(ie=-n.st*.7),n.moteur=Ge(n.moteur,Re(.12+.88*(T%7.5/7.5*.6+T/S*.4)+(F?.08:0),0,1),1-Math.exp(-N*7))}n.a+=ie*N;let fe=Math.abs(n.v),ne=n.x,re=n.z;n.x+=Math.sin(n.a)*n.v*N,n.z+=Math.cos(n.a)*n.v*N,v(N,D.R),D.av?(y(D.av,D.R),y(-D.av,D.R)):y(0,D.R);let L=26;if((n.x<he.x0+L||n.x>he.x1-L||n.z<he.z0+L||n.z>he.z1-L)&&(n.x=Re(n.x,he.x0+L,he.x1-L),n.z=Re(n.z,he.z0+L,he.z1-L),n.v*=.8,i("Fin de la zone","Le reste de Ngazidja viendra plus tard. Fais demi-tour.")),De(n.x,n.z)<.25){let T=De(ne+1.2,re)-De(ne-1.2,re),Q=De(ne,re+1.2)-De(ne,re-1.2),se=Math.hypot(T,Q)||1;n.x=ne+T/se*.05,n.z=re+Q/se*.05,n.v*=1-Math.min(1,N*6),fe>1&&i("C\u2019est la mer !",q?"Le v\xE9lo ne flotte pas.":D.type==="moto"?"La moto ne flotte pas.":"La voiture ne flotte pas.")}{let S=Math.hypot(n.x-ne,n.z-re)/N;n.coince=(F||K)&&S<.5?(n.coince||0)+N:0}n.dist+=fe*N,n.wheel+=n.v*N/(q?.335:.3),F&&q&&(n.ped+=N*(3+fe*.55));let _e=De(n.x+U*j,n.z+z*j),O=De(n.x-U*j,n.z-z*j),ee=n.off?.05:Re(.17-Math.max(0,B.d-B.s.w/2)*.075,.05,.17),le=(_e+O)/2+ee;n.y=Math.abs(n.y-le)>3?le:Ge(n.y,le,1-Math.exp(-N*14)),n.pitch=Ge(n.pitch,Math.atan2(_e-O,j*2)+(q?0:Re((fe-X)/N*.004,-.035,.03)*Math.sign(n.v||1)),1-Math.exp(-N*7));let ve=D.type==="auto"?Math.atan2(De(n.x+z*.7,n.z-U*.7)-De(n.x-z*.7,n.z+U*.7),1.4):0,ue=q?n.st*Math.min(.24,fe*.026):D.type==="moto"?Re(-ie*n.v/9.8,-.62,.62):Re(ie*n.v*.006,-.05,.05)+ve;n.roll=Ge(n.roll,ue,1-Math.exp(-N*6)),!t.regard&&fe>1&&(n.lx*=Math.exp(-N*1.5),n.ly*=Math.exp(-N*1.5))}let R=()=>0,I=new on(0,0,0,"YXZ"),w=new W,b=new W,C=new tt,H=new W(0,1,0);function Z(){let N=qn[n.veh],D=h?d.e:d.p,q=D.userData,F=Math.sin(n.a),K=Math.cos(n.a);d.p.visible=!h,d.e.visible=h;let A=n.y,V=0;n.wh>0&&(A+=.52*Math.sin(n.wh),V=-.52*(1-Math.cos(n.wh))),D.position.set(n.x+F*V,A-(h?.02:0),n.z+K*V);let G=N.type;D.rotation.set(-n.pitch-n.wh,n.a,n.roll*(G==="velo"?.8:G==="moto"?1:-1),"YXZ"),G==="velo"&&!h?(q.bar.rotation.y=-n.st*.38,q.w.children[0].rotation.set(0,Math.PI/2,0),q.w.rotation.x=n.wheel):h&&G!=="auto"?(q.bar.rotation.y=-n.st*(G==="velo"?.42:.3),q.wf.rotation.x=q.wr.rotation.x=n.wheel,q.pied&&q.pied(n.ped)):G==="moto"?(q.bar.rotation.y=-n.st*.22,q.w.children[0].rotation.set(0,0,0),q.w.rotation.x=n.wheel,q.aig.rotation.set(-.95,0,0),q.aig.rotateY(2.2-Math.abs(n.v)/N.top*4.4)):G==="auto"&&!h&&(q.volant.rotation.z=n.st*1.5,q.aig.rotation.set(-.35,0,2.1-Math.abs(n.v)/N.top*4.2))}function J(N,D,q){let F=qn[n.veh],K=Math.sin(n.a),A=Math.cos(n.a),V=Math.abs(n.v);if(h&&!q){let[z,j]=F.cam||[3.5,1.7];(n.camA===null||n.camA===void 0)&&(n.camA=n.a),n.camA+=Math.atan2(Math.sin(n.a-n.camA),Math.cos(n.a-n.camA))*.09;let Y=n.camA+n.lx,ie=n.x,fe=n.z,ne=n.y+(F.type==="auto"?1.1:1.25),re=z*(1+V*.012),L=j-1.2-n.ly*z*.8;for(let ee=.6;ee<=re;ee+=.35){let le=ie-Math.sin(Y)*ee,ve=fe-Math.cos(Y)*ee,ue=!1;for(let S of Zi.near(le,ve,1))if(Xi(S,le,ve)){ue=!0;break}if(ue){re=Math.max(.9,ee-.5);break}}n.camD=n.camD===void 0||re<n.camD?re:Ge(n.camD,re,.06),re=n.camD;let _e=Re(1-re/z,0,1);N.set(ie-Math.sin(Y)*re,ne+L*re/z+.25+_e*z*.75,fe-Math.cos(Y)*re);let O=De(N.x,N.z)+.45;N.y<O&&(N.y=O),w.set(ie+Math.sin(Y)*1.5,ne-.05,fe+Math.cos(Y)*1.5),C.lookAt(N,w,H),D.setFromRotationMatrix(C);return}if(F.type==="auto"){let z=d.p.userData.oeil||[.36,1.2,.1],j=n.off?Math.sin(n.dist*4)*.008*Math.min(1,V/5):0;N.set(n.x+A*z[0]+K*z[2],n.y+z[1]+j+z[0]*Math.sin(-n.roll)*-1,n.z-K*z[0]+A*z[2]),I.set(n.pitch*.9-.07+n.ly*.8,n.a+Math.PI+n.lx,n.roll*.8),D.setFromEuler(I);return}let G=F.type==="velo"?Math.sin(n.ped*2)*.008*Re(n.v/5,0,1):Math.sin(n.t*70)*8e-4,ce=n.off?Math.sin(n.dist*7)*.006:0,X=1.63+(F.type==="moto"?-.08:0)+G+ce,B=-.12;if(n.wh>0){let z=n.wh,j=X,Y=B+.52;X=j*Math.cos(z)+Y*Math.sin(z),B=Y*Math.cos(z)-j*Math.sin(z)-.52}N.set(n.x+K*B,n.y+X,n.z+A*B);let U=F.type==="moto"?n.roll*.18:0;N.x-=A*U,N.z+=K*U,I.set(n.pitch*.8-(F.type==="moto"?.13:.17)+n.ly+n.wh*.55,n.a+Math.PI+n.lx,-n.roll*(F.type==="moto"?.62:.75)+(F.type==="velo"?Math.sin(n.ped)*.004:0)),D.setFromEuler(I)}return document.body.dataset.veh="velo",{ride:M,poser:Z,camera:J,changer:p,cacher:x,vue:g,modele:f,get ext(){return h},set ext(N){N!==h&&g()},meshes:()=>[d.p,d.e],mouille(N){R=N},get record(){return l}}}var qn,ud=_n(()=>{jn();ui();Hs();La();Bl();qn={velo:{nom:"V\xE9lo",type:"velo",top:9.5,sprint:15,R:.42},moto:{nom:"Moto 125",type:"moto",top:22,acc:6.2,emp:1.28,braq:.5,lat:6.8,frein:10.5,hors:.6,R:.48,cam:[3.9,1.75]},puce:{nom:"Petite citadine",type:"auto",top:25,acc:4.6,emp:2.45,braq:.56,lat:6.4,frein:10,hors:.45,R:.84,av:1,cam:[6,2.5],teinte:"#c9ccd0"},ravi:{nom:"Petit 4x4",type:"auto",top:27,acc:5.2,emp:2.47,braq:.56,lat:6,frein:10,hors:.82,R:.88,av:1.15,cam:[6.6,2.8],teinte:"#2f6f7e"}}});function gg({scene:n,S:e,eco:t,places:i,toast:s,conduite:r,son:o,keys:a,secours:c}){let u=0,h=()=>t.etat(),l=Math.random,f=i.find(B=>/Volo/.test(B.n)),d=t.kmf,p=null,g=null,x=0,m=null;{let B=null,U=1e9;for(let z of Ji)if(!(z.c>1||z.len<20))for(let j=8;j<z.len-8;j+=9){let Y=Bn(z,j),ie=Math.hypot(Y.x-f.x,Y.z-f.z);if(!(ie<150||ie>520))for(let fe of[1,-1]){let ne=Y.dz*fe,re=-Y.dx*fe,L=z.w/2+5.2,_e=Y.x+ne*L,O=Y.z+re*L,ee=Math.abs(ie-210)+Math.abs(De(_e,O)-De(Y.x,Y.z))*40;if(ee>=U)continue;let le=!0;for(let ue of[-5,-2.5,0,2.5,5])for(let S of[-3.2,0,3.2])(!Io(_e+Y.dx*ue+ne*S,O+Y.dz*ue+re*S,.7)||Ot(_e+Y.dx*ue+ne*S,O+Y.dz*ue+re*S)&1)&&(le=!1);cn(_e,O,5,3)&&(le=!1),le&&(U=ee,B={x:_e,z:O,a:Math.atan2(-ne,-re),px:Y.x+ne*(z.w/2-1.2),pz:Y.z+re*(z.w/2-1.2),pa:Math.atan2(Y.dx,Y.dz)})}}if(p=B,p){let z=Math.max(De(p.x,p.z),De(p.px,p.pz)-.2),j=new nt,Y=(le,ve,ue,S,T)=>j.add(new Mt(le,ve,ue),S,T);Y(10.4,.5,6.4,"#a8a196",k(0,-.17,0));for(let le of[-5,5])for(let ve of[-2.9,2.9])Y(.16,3.2,.16,"#5b6166",k(le,1.6,ve));Y(10.2,2.7,.12,"#c9b48f",k(0,1.4,-2.95)),Y(10.8,.07,6.8,"#8c9396",k(0,3.3,0,.07));for(let le=-9;le<=9;le++)Y(.05,.05,6.8,"#787f83",k(le*.58,3.35,0,.07));Y(2.4,.9,.6,"#7a5a3a",k(-3.4,.5,-2.3));for(let le=0;le<4;le++)j.add(new nn(.26,.09,7,16),"#1c1c1d",k(4.4,.18+le*.18,-2.2,Math.PI/2));Y(.5,.7,.4,"#b3221d",k(-1.6,.4,-2.4));let ie=new Pt,fe=new je(j.geo(),ft.solid);fe.castShadow=fe.receiveShadow=!0,ie.add(fe);let ne=Fl(ft.solid,!1);ne.position.set(-1.4,.1,.6),ne.rotation.y=.5,ie.add(ne);let re=new Un(Tr("puce"),ft.solid,1);re.setMatrixAt(0,k(2.3,.09,.2,0,-.25,0)),re.setColorAt(0,new Qe("#d8712a")),re.castShadow=re.receiveShadow=!0,re.frustumCulled=!1,ie.add(re);let L=document.createElement("canvas");L.width=1024,L.height=160;let _e=L.getContext("2d");_e.fillStyle="#1f5a7a",_e.fillRect(0,0,1024,160),_e.fillStyle="#fbf7ec",_e.font='800 92px Figtree,"Segoe UI",sans-serif',_e.textAlign="center",_e.textBaseline="middle",_e.fillText("GARAGE \xB7 PERMIS",512,84);let O=new oi(L);O.colorSpace=yt,O.anisotropy=4;let ee=new je(new An(6.4,1),new yi({map:O,side:Qt}));ee.position.set(0,3.75,3.35),ie.add(ee),ie.position.set(p.x,z,p.z),ie.rotation.y=p.a,n.add(ie),Po({x:p.x,z:p.z,a:p.a,hx:5.2,hz:3.1}),p.pose=[p.px,p.pz,p.pa]}}let _=new Pt,y=new Jn({color:"#f3c659",transparent:!0,opacity:.85,depthWrite:!1}),v=new Jn({color:"#f3c659",transparent:!0,opacity:.22,depthWrite:!1,side:Qt,blending:rr}),E=new je(new Yc(2.3,2.8,40).rotateX(-Math.PI/2),y),M=new je(new Yt(2.5,2.5,1,28,1,!0),v);{let B=M.geometry.attributes.position,U=new Float32Array(B.count*3);for(let z=0;z<B.count;z++)U.fill(B.getY(z)>0?0:1,z*3,z*3+3);M.geometry.setAttribute("color",new It(U,3)),v.vertexColors=!0}_.add(E,M),_.visible=!1,n.add(_);let R=(B,U)=>{let z=cn(B,U,60,2);return z?{x:z.x,z:z.z,rue:z.s.n||""}:null},I=(B,U)=>{let z="",j=900;for(let Y of he.pois)if(Y[0]==="q"&&Y[1]!=="Moroni"){let ie=Math.hypot(Y[2]-B,Y[3]-U);ie<j&&(j=ie,z=Y[1])}return z||"Moroni"};function w(B,U,z=e.x,j=e.z){for(let Y=0;Y<60;Y++){let ie=l()*6.283,fe=B+l()*(U-B),ne=z+Math.cos(ie)*fe,re=j+Math.sin(ie)*fe;if(ne<he.x0+90||ne>he.x1-90||re<he.z0+90||re>he.z1-90)continue;let L=cn(ne,re,70,1);if(!(!L||Math.hypot(L.x-z,L.z-j)<B*.8||De(L.x,L.z)<.8))return{x:L.x,z:L.z,rue:L.s.n||"",q:I(L.x,L.z)}}return null}let b=B=>B.rue&&B.q?`${B.rue}, ${B.q}`:B.rue||B.q,C={velo:[300,850,125,.42,3.6],moto:[700,2300,200,.42,7.5],auto:[900,3200,300,.5,8]};function H(){let B=qn[e.veh].type,[U,z,j,Y,ie]=C[B],fe=B==="auto",ne=pg[l()*pg.length|0],re=fe?w(60,240):null,L=re||e,_e=w(U,z,L.x,L.z);if(!_e||fe&&!re){s("Pas de course ici","Essaie un peu plus pr\xE8s du centre-ville.");return}let O=Math.hypot(_e.x-L.x,_e.z-L.z);g={taxi:fe,nom:ne,quoi:mg[l()*mg.length|0],dep:re,arr:_e,phase:fe?0:1,paie:Math.max(150,Ws(j+O*Y)),temps:25+O*1.35/ie,t:0,chocs:e.chocs,veh:e.veh},x=0,fe?s(`Course de taxi : ${d(g.paie)}`,`${ne} t\u2019attend : ${b(re)}. Suis le rep\xE8re dor\xE9.`):s(`Livraison : ${d(g.paie)}`,`Porte ${g.quoi} \xE0 ${ne}, ${b(_e)}. Suis le rep\xE8re dor\xE9.`)}function Z(){let B=g,U=e.chocs-B.chocs,z=B.t<B.temps,j=B.paie,Y="";z&&(j+=B.paie*.2,Y="\xC0 l\u2019heure : +20 %. "),U>0&&(j-=B.paie*Math.min(.5,U*.1),Y+=U>1?`${U} chocs : \xE7a enl\xE8ve un peu. `:"Un choc : \xE7a enl\xE8ve un peu. "),j=Ws(j),t.gagner(j),z&&!U&&t.bien(1),h().courses=(h().courses||0)+1,t.sauver(),g=null,x=14,t.etape(4),s(`+${j.toLocaleString("fr-FR")} KMF`,`${Y}${B.nom} te remercie.${z&&!U?" +1 Bien.":""}`)}function J(B){let U=[],z=cn(e.x,e.z,60,1);if(!z)return U;let j=z.s.r,Y=j.cum[z.s.i]+Math.hypot(z.x-z.s.ax,z.z-z.s.az),ie=Bn(j,Y),fe=Math.sin(e.a)*ie.dx+Math.cos(e.a)*ie.dz>=0?1:-1,ne=0,re=new Set([j]);for(let L=0;L<4e3&&U.length<B;L++){if(Y+=fe*4,ne+=4,Y<=0||Y>=j.len){let _e=Y<=0?0:j.p.length/2-1,O=(xr.get(wo(j.p[_e*2],j.p[_e*2+1]))||[]).filter(([ue])=>ue!==j&&ue.c<=1&&ue.len>12);if(!O.length){fe*=-1,Y=Re(Y,.1,j.len-.1);continue}let ee=O.filter(([ue])=>!re.has(ue)),[le,ve]=(ee.length?ee:O)[l()*(ee.length||O.length)|0];re.add(le),j=le,Y=Re(j.cum[ve],.1,j.len-.1),fe=ve===0?1:ve===j.p.length/2-1?-1:l()<.5?1:-1}ne>=95&&(ne=0,ie=Bn(j,Re(Y,0,j.len)),De(ie.x,ie.z)>.7&&ie.x>he.x0+60&&ie.x<he.x1-60&&ie.z>he.z0+60&&ie.z<he.z1-60&&U.push({x:ie.x,z:ie.z}))}return U}function N(B){let U=Na[B];if(!t.payer(U.prix))return;t.fermer();let z=e.veh;if(r.changer(U.veh),m={id:B,P:U,avant:z,L:[],i:0,t:0,chocs:e.chocs},m.L=J(U.n),g=null,m.L.length<3){t.gagner(U.prix),D("Le parcours est bloqu\xE9 ici","On te rend ton argent.");return}s(U.nom,`Passe les ${m.L.length} rep\xE8res dor\xE9s. 3 chocs au plus, et tiens ta droite.`)}function D(B,U){r.changer(m.avant),m=null,s(B,U)}function q(){t.page("Garage",(B,{el:U,btn:z,refaire:j})=>{let Y=h();B.append(U("p",{textContent:`Tu as ${d(Y.argent)} et ${Y.bien} de Bien. Ici, tout se paie d\u2019un coup : pas de cr\xE9dit.`}));for(let ie in Na){let fe=Na[ie],ne=Y.permis[ie],re=ie==="auto"&&!Y.vehicules.includes("moto");B.append(U("div",{className:"ecop-l"},U("span",{textContent:fe.nom}),ne?U("small",{className:"ok",textContent:"Obtenu"}):U("small",{textContent:re?"Il faut d\u2019abord avoir une moto":d(fe.prix)}),...ne||re?[]:[z("Passer l\u2019examen",()=>{if(Y.argent<fe.prix){s("Pas assez d\u2019argent",`L\u2019examen co\xFBte ${d(fe.prix)}.`);return}N(ie)},Y.argent>=fe.prix?"ecop-go":"")]))}for(let ie in hd){let fe=hd[ie],ne=Y.vehicules.includes(ie),re=[];Y.vehicules.includes(fe.avant)||re.push(`d\u2019abord : ${qn[fe.avant].nom.toLowerCase()}`),Y.permis[fe.permis]||re.push(Na[fe.permis].nom.toLowerCase()),Y.argent<fe.prix&&re.push(`encore ${d(fe.prix-Y.argent)}`),Y.bien<fe.bien&&re.push(`encore ${fe.bien-Y.bien} de Bien`),B.append(U("h3",{textContent:qn[ie].nom}),U("p",{className:"ecop-s",textContent:fe.txt})),ne?B.append(U("div",{className:"ecop-l"},U("span",{textContent:"\xC0 toi"}),e.veh===ie?U("small",{className:"ok",textContent:"Tu l\u2019utilises"}):z("Prendre",()=>{K(ie),t.fermer()},"ecop-go"))):B.append(U("div",{className:"ecop-l"},U("span",{textContent:`${d(fe.prix)} et ${fe.bien} de Bien`}),re.length?U("small",{className:"moy",textContent:"Il te manque : "+re.join(", ")}):z("Acheter",()=>{t.payer(fe.prix)&&(Y.vehicules.push(ie),t.sauver(),K(ie),t.fermer(),t.etape(ie==="moto"?5:ie==="puce"?6:99),s(`${qn[ie].nom} : \xE0 toi !`,ie==="moto"?"Roule prudemment, casque sur la t\xEAte.":"Tu peux faire le taxi : bouton \xAB Courses \xBB."))},"ecop-go")))}})}function F(){t.page("Travail et v\xE9hicules",(B,{el:U,btn:z})=>{let j=h(),Y=qn[e.veh].type;if(m)B.append(U("p",{textContent:"Examen en cours."}),z("Abandonner l\u2019examen",()=>{D("Examen arr\xEAt\xE9","Tu pourras le repasser au garage."),t.fermer()}));else{g?B.append(U("p",{textContent:g.taxi?`Course en cours pour ${g.nom} : ${d(g.paie)}.`:`Livraison en cours pour ${g.nom} : ${d(g.paie)}.`}),z("Annuler",()=>{g=null,t.fermer()})):B.append(U("p",{textContent:Y==="auto"?"Va chercher un client, puis d\xE9pose-le. Conduis doucement : les chocs font baisser le prix.":"Porte un colis \xE0 quelqu\u2019un. Plus c\u2019est loin, mieux c\u2019est pay\xE9."}),z(Y==="auto"?"Prendre une course de taxi":"Prendre une livraison",()=>{t.fermer(),H()},"ecop-go")),B.append(U("h3",{textContent:"Tes v\xE9hicules"}));for(let ie of j.vehicules)B.append(U("div",{className:"ecop-l"},U("span",{textContent:qn[ie].nom}),e.veh===ie?U("small",{className:"ok",textContent:"Tu l\u2019utilises"}):z("Prendre",()=>{if(Math.abs(e.v)>1){s("Arr\xEAte-toi d\u2019abord","");return}K(ie),t.fermer()})));j.vehicules.length<4&&B.append(U("p",{className:"ecop-s",textContent:"Pour une moto ou une voiture : le garage, pr\xE8s du march\xE9 Volo-Volo (voir la carte)."}))}})}function K(B){g&&(g=null),r.changer(B),h().veh=B,t.sauver(),t.majHud()}{let B=h();B.vehicules.includes(B.veh)||(B.veh="velo"),B.veh!=="velo"&&r.changer(B.veh)}let A=()=>m?m.L[m.i]:g?g.phase?g.arr:g.dep:null;function V(B){if(e.coince>2.2||u>0)return{txt:"Se remettre sur la rue",faire(){u=0,e.coince=0,c()}};if(m)return null;if(g){let U=A();return Math.hypot(U.x-e.x,U.z-e.z)<8?B<2.6?{txt:g.taxi?g.phase?`D\xE9poser ${g.nom}`:`Faire monter ${g.nom}`:`Donner le colis \xE0 ${g.nom}`,faire(){g.phase?Z():(g.phase=1,g.t=0,g.chocs=e.chocs,s(`${g.nom} est mont\xE9(e)`.replace("mont\xE9(e)","\xE0 bord"),`Destination : ${b(g.arr)}.`))}}:{txt:"Ralentis, c\u2019est ici"}:null}return p&&Math.hypot(p.px-e.x,p.pz-e.z)<9?B<2.6?{txt:"Entrer au garage",faire:q}:{txt:"Ralentis pour le garage"}:x>0&&B<2.6?{txt:qn[e.veh].type==="auto"?"Prendre une autre course":"Prendre une autre livraison",faire:H}:null}let G=document.querySelector("#mission");function ce(B,U){e.coince>2.2?u=4:u>0&&(u-=B,Math.abs(e.v)>2&&(u=0)),x>0&&(x-=B);let z=A();if(_.visible=!!z&&e.mode==="ride",!z){G.hidden=!0;return}let j=De(z.x,z.z),Y=Math.hypot(z.x-e.x,z.z-e.z);_.position.set(z.x,j+.3,z.z),E.scale.setScalar(1+Math.sin(U*3)*.06);let ie=Re(Y*.12,4,60);if(M.scale.set(1,ie,1),M.position.y=ie/2,v.opacity=Re(Y/40,.12,.34),m){m.t+=B;let fe=e.chocs-m.chocs;if(G.hidden=!1,G.textContent=`${m.P.nom} : ${m.i}/${m.L.length} \xB7 ${fe} choc${fe>1?"s":""} sur 3`,fe>3){let ne=m.P;D("Examen rat\xE9","Trop de chocs. Entra\xEEne-toi \xE0 freiner avant les virages, puis reviens.");return}if(Y<6.5&&(m.i++,o&&o.sonnette(),m.i>=m.L.length)){let ne=m.id;h().permis[ne]=!0,t.bien(3),t.sauver(),D(Na[ne].nom+" obtenu !","+3 Bien. Retourne au garage quand tu as l\u2019argent.")}return}if(g){if(g.t+=B,g.veh!==e.veh){g=null;return}let fe=Math.max(0,Math.round(g.temps-g.t));G.hidden=!1,G.textContent=(g.taxi?g.phase?`D\xE9pose ${g.nom}`:`Va chercher ${g.nom}`:`Colis : ${g.nom}`)+` \xB7 ${Y>950?(Y/1e3).toFixed(1).replace(".",",")+" km":Math.round(Y/10)*10+" m"}`+(g.phase?` \xB7 ${fe?`prime ${fe} s`:"sans prime"}`:"")}}return{update:ce,action:V,marques:()=>{let B=[];p&&B.push({x:p.x,z:p.z,n:"Garage",c:"#2f7fb5"});let U=A();return U&&B.push({x:U.x,z:U.z,n:m?"Examen":g.phase?"Arriv\xE9e":g.nom,c:"#f3c659"}),B},cible:A,courses:F,page:q,lieu:p,nouvelle:H,examen:N,get job(){return g},get essai(){return m},sac:()=>e.veh==="velo"?12:hd[e.veh].sac}}var hd,Na,pg,mg,xg=_n(()=>{jn();ui();Hs();La();ld();ud();Bl();hd={moto:{prix:22500,bien:60,permis:"moto",avant:"velo",txt:"Deux fois plus rapide que le v\xE9lo. Des livraisons plus longues et mieux pay\xE9es.",sac:20},puce:{prix:125e3,bien:150,permis:"auto",avant:"moto",txt:"Une petite voiture ronde. Elle ouvre les courses de taxi.",sac:40},ravi:{prix:225e3,bien:250,permis:"auto",avant:"puce",txt:"Un petit 4x4 qui passe bien sur les pistes.",sac:40}},Na={moto:{nom:"Permis moto",prix:2500,veh:"moto",n:7},auto:{nom:"Permis voiture",prix:5e3,veh:"puce",n:9}},pg=["Fatima","Said","Mariama","Ali","Zaharia","Nassur","Echata","Ibrahim","Rachida","Moussa","Halima","Abdou","Faouzia","Hamada"],mg=["des m\xE9dicaments","un sac de riz","des cahiers d\u2019\xE9cole","du poisson frais","un g\xE2teau de f\xEAte","des tissus","des mangues","une pi\xE8ce de moto","un repas chaud","du pain"]});function vg({snd:n,S:e,traffic:t,stalls:i,heure:s,nuit:r}){let o=null,a,c,u,h,l,f=0,d={coq:6,chevre:14,marteau:9,oiseau:3,klaxon:8,chien:20},p={n:0,t:0},g=Math.random,x=.5;function m(){if(o||!n.c)return!!o;o=n.c,a=o.createGain(),a.gain.value=0;let D=o.createDynamicsCompressor();D.threshold.value=-18,a.connect(D).connect(o.destination),c=o.createBuffer(1,o.sampleRate*2,o.sampleRate);let q=c.getChannelData(0);for(let A=0;A<q.length;A++)q[A]=g()*2-1;let F=()=>{let A=o.createBufferSource();return A.buffer=c,A.loop=!0,A.start(0,g()*2),A},K=(A,V)=>{let G=o.createOscillator(),ce=o.createOscillator(),X=o.createBiquadFilter(),B=o.createGain(),U=F(),z=o.createBiquadFilter(),j=o.createGain(),Y=o.createStereoPanner();return G.type="sawtooth",ce.type="square",X.type="lowpass",X.frequency.value=A,X.Q.value=V,z.type="bandpass",z.frequency.value=A*1.6,z.Q.value=.6,j.gain.value=.5,B.gain.value=0,G.connect(X),ce.connect(X),X.connect(B),U.connect(z).connect(j).connect(B),B.connect(Y).connect(a),G.start(),ce.start(),{o:G.frequency,o2:ce.frequency,lp:X.frequency,g:B.gain,p:Y.pan}};return u=K(420,1.2),h=[K(260,.7),K(260,.7),K(260,.7)],l=[430,820,1350].map(A=>{let V=F(),G=o.createBiquadFilter(),ce=o.createGain();return G.type="bandpass",G.frequency.value=A,G.Q.value=2.2,ce.gain.value=0,V.connect(G).connect(ce).connect(a),{g:ce.gain,f:A,x:g()*9}}),!0}let _=(D,q,F)=>{let K=D-e.x,A=q-e.z,V=Math.hypot(K,A)||1,G=e.a+e.lx;return{v:Re(1/(1+(V/F)**2),0,1),p:Re(-(K*Math.cos(G)-A*Math.sin(G))/V,-1,1)*.8,d:V}},y=(D,q)=>{let F=o.createGain(),K=o.createStereoPanner();return F.gain.value=q*D.v,K.pan.value=D.p,F.connect(K).connect(a),F},v=(D,q,F)=>{D.setValueAtTime(1e-4,q);for(let[K,A]of F)D.linearRampToValueAtTime(Math.max(1e-4,A),q+K)};function E(D,q,F=0,K=1,A=1){if(!m())return;let V=y(_(D,q,26),.13*A),G=[[415,520],[350,440],[610,735],[300,372]][F%4],ce=o.currentTime+.01;for(let X=0;X<K;X++){let B=K>1?.11+g()*.05:.24+g()*.25;for(let U of G){let z=o.createOscillator(),j=o.createBiquadFilter(),Y=o.createGain();z.type="sawtooth",z.frequency.value=U,j.type="bandpass",j.frequency.value=1500,j.Q.value=.7,v(Y.gain,ce,[[.012,.55],[B-.03,.5],[B,1e-4]]),z.connect(j).connect(Y).connect(V),z.start(ce),z.stop(ce+B+.02)}ce+=B+.09}}function M(){if(!m())return;let D=y({v:1,p:0},.1);for(let q of[0,.13]){let F=o.currentTime+.01+q;for(let[K,A]of[[2350,.6],[3520,.35],[5230,.18]]){let V=o.createOscillator(),G=o.createGain();V.frequency.value=K,G.gain.setValueAtTime(A,F),G.gain.exponentialRampToValueAtTime(1e-4,F+.55),V.connect(G).connect(D),V.start(F),V.stop(F+.6)}}}function R(D,q,F,K,A,V,G=0){let ce=y(_(D,q,F),K),X=o.currentTime+.02,B=A[A.length-1][0],U=o.createOscillator(),z=o.createGain();U.type="sawtooth",U.frequency.setValueAtTime(A[0][1],X),v(z.gain,X,A.map(j=>[Math.max(.01,j[0]),j[2]]));for(let j of A)U.frequency.linearRampToValueAtTime(j[1],X+Math.max(.01,j[0]));if(G){let j=o.createOscillator(),Y=o.createGain();j.frequency.value=G,Y.gain.value=A[0][1]*.07,j.connect(Y).connect(U.frequency),j.start(X),j.stop(X+B)}for(let j of V){let Y=o.createBiquadFilter();Y.type="bandpass",Y.frequency.value=j,Y.Q.value=4,U.connect(Y).connect(z)}z.connect(ce),U.start(X),U.stop(X+B+.05)}let I=(D,q)=>R(D,q,60,.16,[[0,480,0],[.05,560,.7],[.17,600,.6],[.2,650,.1],[.26,760,.8],[.42,800,.7],[.46,700,.15],[.52,900,1],[.85,980,.95],[1.35,700,.5],[1.6,480,0]],[1100,2300]),w=(D,q)=>R(D,q,34,.13,[[0,360,0],[.06,400,.9],[.5,385,.8],[.8,330,0]],[750,1700],9+g()*3),b=(D,q)=>{for(let F=0,K=2+(g()*3|0);F<K;F++)setTimeout(()=>{o&&R(D,q,55,.12,[[0,300,0],[.03,480,1],[.1,330,.6],[.16,210,0]],[620,1300])},F*(330+g()*120))};function C(D,q){let F=y(_(D,q,40),.1),K=900+g()*700,A=3+(g()*5|0),V=.36+g()*.2;for(let G=0;G<A;G++){let ce=o.currentTime+.02+G*V+g()*.03;for(let[X,B]of[[1,.5],[2.76,.3],[5.4,.16]]){let U=o.createOscillator(),z=o.createGain();U.frequency.value=K*X,z.gain.setValueAtTime(B*(.7+g()*.3),ce),z.gain.exponentialRampToValueAtTime(1e-4,ce+.11),U.connect(z).connect(F),U.start(ce),U.stop(ce+.13)}}}function H(D,q){let F=y(_(D,q,30),.035),K=2600+g()*1600;for(let A=0,V=2+(g()*5|0);A<V;A++){let G=o.currentTime+.02+A*(.11+g()*.05),ce=o.createOscillator(),X=o.createGain();ce.frequency.setValueAtTime(K,G),ce.frequency.exponentialRampToValueAtTime(K*(1.15+g()*.35),G+.05),v(X.gain,G,[[.012,.8],[.07,1e-4]]),ce.connect(X).connect(F),ce.start(G),ce.stop(G+.09)}}function Z(D,q){if(!m()||!n.on)return;let F=y({v:1,p:0},.5*Re(D,.15,1)),K=o.currentTime,A=o.createBufferSource(),V=o.createBiquadFilter(),G=o.createGain();A.buffer=c,V.type="lowpass",V.frequency.value=q==="roue"?240:620,G.gain.setValueAtTime(1,K),G.gain.exponentialRampToValueAtTime(1e-4,K+.2),A.connect(V).connect(G).connect(F),A.start(K,g()),A.stop(K+.25),q==="auto"&&C(e.x,e.z)}let J=(D,q)=>{let F=g()*6.283,K=D+g()*(q-D);return[e.x+Math.cos(F)*K,e.z+Math.sin(F)*K]};function N(D){if(f+=D,!m())return;let q=o.currentTime,F=n.on&&e.mode==="ride";if(a.gain.setTargetAtTime(F?x:0,q,.25),!F)return;let K=e.veh==="velo"?0:1,A=e.moteur||0,V=e.veh==="moto",G=V?34+A*92:26+A*62;u.o.setTargetAtTime(G,q,.05),u.o2.setTargetAtTime(G*.5,q,.05),u.lp.setTargetAtTime((V?380:210)+A*(V?900:420),q,.06),u.g.setTargetAtTime(K*(V?.11:.075)*(.55+A*.6),q,.08);let ce=[];for(let U of t.cars)if(U.R){let z=(U.x-e.x)**2+(U.z-e.z)**2;z<4900&&ce.push([z,U])}if(ce.sort((U,z)=>U[0]-z[0]),h.forEach((U,z)=>{let j=ce[z]&&ce[z][1];if(!j){U.g.setTargetAtTime(0,q,.2);return}let Y=_(j.x,j.z,9),ie=Re(j.v/9,0,1);U.o.setTargetAtTime(27+ie*34+j.i%5*2,q,.12),U.o2.setTargetAtTime(13+ie*17+j.i%5,q,.12),U.lp.setTargetAtTime(170+ie*260,q,.1),U.p.setTargetAtTime(Y.p,q,.1),U.g.setTargetAtTime(.17*Y.v*(.5+ie*.6),q,.12)}),f-p.t>1){p.t=f,p.n=0;for(let U of i.h.near(e.x,e.z,45)){let z=Math.hypot(U[0]-e.x,U[2]-e.z);z<50&&(p.n+=1-z/50)}for(let U of t.ppl)if(U.R){let z=Math.hypot(U.x-e.x,U.z-e.z);z<22&&(p.n+=(1-z/22)*.5)}}let X=1-r(),B=Re(p.n/14,0,1)*(.25+.75*X);l.forEach((U,z)=>{U.g.setTargetAtTime(B*.055*(.45+.55*Math.max(0,Math.sin(f*(3.1+z*.9)+U.x)*Math.sin(f*(1.3+z*.4)+z))),q,.05)});for(let U of t.cars)U.R&&U.att>1.1&&!(U.klax>f)&&Math.hypot(U.x-e.x,U.z-e.z)<40&&(U.klax=f+3.5+g()*4,E(U.x,U.z,U.i,2,.8));for(let U in d)if((d[U]-=D)<=0){let z=s();if(U==="klaxon"){d[U]=(7+g()*16)*(1+r()*2);let j=ce.length&&ce[g()*ce.length|0][1];if(j)E(j.x,j.z,j.i,1+(g()*2.4|0),.7);else{let[Y,ie]=J(60,150);E(Y,ie,g()*4|0,1+(g()*2|0),1.6)}}else U==="coq"?(d[U]=z>4&&z<10?9+g()*16:35+g()*60,z>4&&z<18&&I(...J(25,110))):U==="chevre"?(d[U]=22+g()*40,X>.4&&w(...J(10,45))):U==="chien"?(d[U]=r()>.5?18+g()*30:70+g()*80,b(...J(35,120))):U==="marteau"?(d[U]=14+g()*30,X>.6&&C(...J(25,90))):(d[U]=2.5+g()*6,X>.35&&!(e.ville=Ot(e.x,e.z)&1)&&H(...J(8,40)))}}return{update:N,klaxon:E,sonnette:M,choc:Z}}var yg=_n(()=>{ui();Hs()});var Bb=Bg(()=>{jn();ui();xa();S0();Vf();Hs();_l();Zf();H0();ld();ud();xg();yg();La();var dt=n=>document.querySelector(n),Ir=new URLSearchParams(location.search),_b=matchMedia("(pointer:coarse)").matches,qs=(n,e)=>{dt("#bar i").style.width=(n*100).toFixed(1)+"%",e&&(dt("#step").textContent=e)},Mb=new Qe("#c4d3dc"),kn,yn,at,Jt,Ha,Xl,Xn,Cr,Xs,Pr,Hi,Ys,fd,Oi,ki,Te={mode:"load",x:0,z:0,a:0,v:0,st:0,lx:0,ly:0,ped:0,wheel:0,y:0,pitch:0,roll:0,t:0,dist:0},Jl=[{pr:1.6,sh:2048,R:230},{pr:1.25,sh:1536,R:200},{pr:1,sh:1536,R:170},{pr:.85,sh:1024,R:140},{pr:.7,sh:1024,R:110},{pr:.62,sh:0,R:80}],jt=_b?2:devicePixelRatio>1?1:2,Fa=0,Ba=0,Wl=0;try{let n=+localStorage.getItem("mv_q2");localStorage.getItem("mv_q2")!==null&&n>=0&&n<6&&(jt=n)}catch{}Ir.has("q")&&(jt=+Ir.get("q"));function jl(n){jt=Re(n,0,5);let e=Jl[jt];kn.setPixelRatio(Math.min(e.pr,devicePixelRatio*(e.pr<1?e.pr:1))),Cg(),e.sh!==Jt.shadow.mapSize.x&&e.sh&&(Jt.shadow.mapSize.set(e.sh,e.sh),Jt.shadow.map?.dispose(),Jt.shadow.map=null),Jt.castShadow=!!e.sh&&Te.mode!=="load",Jt.shadow.needsUpdate=!0,!rt.perso&&ki&&(Object.assign(rt,fl(jt)),vo(),$l("*"));try{localStorage.setItem("mv_q2",jt)}catch{}}var dd=0,ql=0,_g={};function bb(n){if(Te.mode!=="ride"||document.hidden||Ir.has("q")){ql=5,Fa=Ba=0;return}if((ql-=n)>0||(Fa+=Math.min(n,.1),++Ba<50))return;let e=Fa/Ba;Fa=Ba=0,e>1/28?(Wl=0,++dd>1&&jt<5&&(dd=0,_g[jt]=Te.t,jl(jt+1),ql=1.5)):(dd=0,e<1/38&&jt>0&&!(Te.t-_g[jt-1]<120)?++Wl>5&&(Wl=0,jl(jt-1),ql=1.5):Wl=0)}function Cg(){let n=innerWidth,e=innerHeight;kn.setSize(n,e,!1),at.aspect=n/e,at.fov=n<e?82:68,at.updateProjectionMatrix()}function Eb(){let n=new Pt,e=new Pt,t=new nt,i=new nt,s="#1b1b1d",r="#c9ccd0",o="#1f7a4d",a="#8d6247",c="#f1ede2",u=new ra([[-.33,.03,-.13],[-.24,.035,-.04],[-.1,.02,.02],[0,0,.03],[.1,.02,.02],[.24,.035,-.04],[.33,.03,-.13]].map(p=>new W(...p)));t.add(new $c(u,30,.0125,8),r),t.add(new Yt(.021,.021,.12,10),s,k(0,-.04,.03)),t.add(new Mt(.05,.045,.07),s,k(0,0,.03));for(let p of[-1,1]){let g=k(p*.3,.034,-.095,0,p*-.72,0),x=(m,_,y)=>t.add(m,_,g.clone().multiply(y));x(new Yt(.018,.018,.13,10),s,k(0,0,-.02,Math.PI/2)),x(new Mt(.012,.01,.13),r,k(-p*.012,-.018,.06,.12,-p*.25)),x(new Nn(.045,12,9),a,k(0,.014,-.028,0,0,0,[.92,.62,1.12]));for(let m=0;m<4;m++)x(new Bt(.0115,.034,3,7),a,k(p*.024-p*.004,.004,-.062+m*.023,0,0,p*.55));x(new Bt(.0125,.036,3,7),a,k(-p*.022,.004,.012,Math.PI/2,-p*.4,0)),t.add(new Yt(.036,.075,.95,14),c,k(p*.375,-.045,-.61,Math.PI/2-.12,-p*.12,0)),t.add(new Yt(.03,.034,.06,10),a,k(p*.325,.03,-.15,Math.PI/2-.12,-p*.2,0))}t.add(new Yt(.026,.026,.02,16),"#b9bcc0",k(.09,.045,.02)),t.add(new Nn(.026,14,7,0,7,0,1.5),"#d8dadd",k(.09,.052,.02)),t.add(new Mt(.2,.12,.012),"#8a5a34",k(0,-.12,.13));for(let p=0;p<4;p++){t.add(new Mt(.34,.012,.012),"#9c6b3f",k(0,-.06-p*.045,.33)),t.add(new Mt(.34,.012,.012),"#9c6b3f",k(0,-.06-p*.045,.11));for(let g of[-1,1])t.add(new Mt(.012,.012,.22),"#8a5a34",k(g*.17,-.06-p*.045,.22))}for(let p=0;p<9;p++)for(let g of[.11,.33])t.add(new Mt(.01,.17,.01),"#8a5a34",k(-.16+p*.04,-.13,g));t.add(new Mt(.33,.01,.22),"#7a4e2c",k(0,-.21,.22)),t.add(new an(.055,1),"#d98a2b",k(-.07,-.15,.2)),t.add(new an(.055,1),"#c9a63a",k(.03,-.16,.25)),t.add(new an(.05,1),"#d98a2b",k(.08,-.16,.17));for(let p of[-1,1])t.add(new Yt(.012,.012,.7,7),o,k(p*.055,-.42,.17,-.3,0,0,[1,1.2,1]));e.add(new je(t.geo(),ft.solid)),e.position.set(0,1.14,.72);let h=new Pt,l=.335;i.add(new nn(l,.021,7,36),s),i.add(new nn(l-.024,.009,5,36),r);for(let p=0;p<14;p++)i.add(new Mt(.003,l*2-.05,.003),r,k(0,0,0,0,0,p*Math.PI/14));let f=new je(i.geo(),ft.solid);f.rotation.y=Math.PI/2,h.add(f),h.position.set(0,-.8,.36),e.add(h);let d=new nt;return d.add(new Yt(.017,.017,.75,8),o,k(0,.8,.28,1.25)),n.add(new je(d.geo(),ft.solid)),n.add(e),n.traverse(p=>{p.isMesh&&(p.castShadow=!0)}),n.userData={bar:e,w:h},n}var Qi={},Dt={joy:null,regard:null,frein:!1,cabre:!1};function wb(){addEventListener("keydown",r=>{r.metaKey||r.ctrlKey||(Qi[r.code]=1,/Arrow|Space/.test(r.code)&&r.preventDefault(),Rr(),r.code==="KeyM"&&wg(),r.code==="KeyP"&&ki&&(ki.ouvert()?ki.fermer():ki.ouvrir()),r.code==="Escape"&&ki&&ki.fermer(),r.code==="Escape"&&(dt("#map").hidden=!0),r.code==="KeyR"&&Ig(),r.code==="KeyV"&&!r.repeat&&Te.mode==="ride"&&Xn.vue(),r.code==="KeyB"&&!r.repeat&&Mg(),Eg())}),addEventListener("keyup",r=>Qi[r.code]=0),addEventListener("blur",()=>{for(let r in Qi)Qi[r]=0});let n=dt("#view"),e=dt("#stick"),t=dt("#stick i");n.addEventListener("pointerdown",r=>{Rr(),n.setPointerCapture(r.pointerId),r.pointerType!=="mouse"&&!Dt.joy&&r.clientX<innerWidth*.55?(Dt.joy={id:r.pointerId,x:r.clientX,y:r.clientY,dx:0,dy:0},e.style.left=r.clientX+"px",e.style.top=r.clientY+"px",e.classList.add("on"),Eg()):Dt.regard||(Dt.regard={id:r.pointerId,x:r.clientX,y:r.clientY})}),n.addEventListener("pointermove",r=>{if(Dt.joy&&r.pointerId===Dt.joy.id){let o=(r.clientX-Dt.joy.x)/56,a=(r.clientY-Dt.joy.y)/56,c=Math.max(1,Math.hypot(o,a));Dt.joy.dx=o/c,Dt.joy.dy=a/c,t.style.transform=`translate(${Dt.joy.dx*44}px,${Dt.joy.dy*44}px)`}else Dt.regard&&r.pointerId===Dt.regard.id&&(Te.lx=Re(Te.lx-(r.clientX-Dt.regard.x)*.0045,-2.7,2.7),Te.ly=Re(Te.ly-(r.clientY-Dt.regard.y)*.0035,-.7,.9),Dt.regard.x=r.clientX,Dt.regard.y=r.clientY,Dt.regard.t=1)});let i=r=>{Dt.joy&&r.pointerId===Dt.joy.id&&(Dt.joy=null,e.classList.remove("on"),e.style.left=e.style.top="",t.style.transform=""),Dt.regard&&r.pointerId===Dt.regard.id&&(Dt.regard=null)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i);let s=(r,o)=>{let a=dt(r);a.onpointerdown=c=>{Rr(),Dt[o]=!0,a.classList.add("on"),a.setPointerCapture(c.pointerId)},a.onpointerup=a.onpointercancel=()=>{Dt[o]=!1,a.classList.remove("on")}};s("#brake","frein"),s("#cabre","cabre"),dt("#klax").onpointerdown=()=>{Rr(),Mg()},dt("#vueb").onclick=()=>{Te.mode==="ride"&&Xn.vue()},n.addEventListener("contextmenu",r=>r.preventDefault()),dt("#mini").onclick=wg,dt("#close").onclick=()=>dt("#map").hidden=!0,dt("#snd").onclick=()=>{Rr(),kt.on=!kt.on,dt("#snd").textContent=kt.on?"Son activ\xE9":"Son coup\xE9"},addEventListener("resize",Cg)}var Mg=()=>{if(Te.mode!=="ride")return;Te.veh==="velo"?Cr.sonnette():Cr.klaxon(Te.x,Te.z,Te.veh==="moto"?2:0,2,.8);let n=Math.sin(Te.a),e=Math.cos(Te.a);for(let t of Pr.ppl)if(t.R){let i=t.x-Te.x,s=t.z-Te.z,r=i*n+s*e,o=i*e-s*n;if(r>0&&r<14&&Math.abs(o)<2.2){let a=Math.sign(o||1);t.fuite=1.3,t.fu=[e*a,-n*a]}}},bg=0,Eg=()=>{Te.mode==="ride"&&!bg&&(bg=1,setTimeout(()=>dt("#help").classList.add("off"),3500))},kt={on:!0};function Rr(){if(kt.c){kt.c.state==="suspended"&&kt.c.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;let e=kt.c=new n,t=e.createBuffer(1,e.sampleRate*4,e.sampleRate),i=t.getChannelData(0),s=0;for(let o=0;o<i.length;o++)s=s*.96+(Math.random()*2-1)*.2,i[o]=s;let r=(o,a,c)=>{let u=e.createBufferSource(),h=e.createBiquadFilter(),l=e.createGain();return u.buffer=t,u.loop=!0,h.type=o,h.frequency.value=a,h.Q.value=c,l.gain.value=0,u.connect(h).connect(l).connect(e.destination),u.start(0,Math.random()*3),{g:l.gain,f:h.frequency}};kt.wind=r("bandpass",420,.5),kt.sea=r("lowpass",520,.3),kt.tyre=r("highpass",1500,.4),kt.pluie=r("highpass",900,.2)}var Ed=0;function Tb(n){if(!kt.wind)return;let e=kt.c.currentTime,t=kt.on&&Te.mode==="ride"?1:0,i=Math.abs(Te.v);kt.wind.g.setTargetAtTime(t*(.015+i*i*.0022),e,.2),kt.wind.f.setTargetAtTime(300+i*45,e,.2),kt.tyre.g.setTargetAtTime(t*i*.007*(Te.off?2.2:1),e,.1),kt.pluie.g.setTargetAtTime(t*Ve.pluie.value*.16,e,.6),kt.sea.g.setTargetAtTime(t*(.03+.42*Ed*(.62+.38*Math.sin(n*.7))),e,.3)}var ka=new W,za=new W,pd=new tn,md=new tn,Qn=null;function Va(n,e,t,i,s=0){Te.x=n,Te.z=e,Te.a=t,Te.v=Te.st=Te.lx=Te.ly=Te.roll=Te.pitch=0,Te.wh=Te.whv=0,Te.camA=null,Te.y=De(n,e)+.17,Qn={t:0,dur:i,arc:s,p:at.position.clone(),q:at.quaternion.clone()},Te.mode="fly",Xn.cacher(),document.body.classList.remove("riding")}function Sb(n){Qn.t+=Math.min(n,.05);let e=Re(Qn.t/Qn.dur,0,1),t=e*e*e*(e*(e*6-15)+10);Xn.camera(za,md,!0);let i=zs(0,.86,e),s=Qn.p.y,r=za.y+(s-za.y)*Math.pow(1-t,1.35)+Math.sin(e*Math.PI)**2*Qn.arc;at.position.set(Ge(Qn.p.x,za.x,i),r,Ge(Qn.p.z,za.z,i));let o=De(at.position.x,at.position.z)+Ge(14,1.4,zs(.8,1,e));at.position.y<o&&(at.position.y=o),ka.set(Te.x+Math.sin(Te.a)*14,Te.y+1.2,Te.z+Math.cos(Te.a)*14);let a=new tt().lookAt(at.position,ka,at.up);pd.setFromRotationMatrix(a),at.position.distanceTo(ka)<6&&pd.copy(md);let c=zs(0,.35,e);at.quaternion.copy(Qn.q).slerp(pd,c).slerp(md,zs(.72,1,e)),e>=1&&(Te.mode="ride",Qn=null,document.body.classList.add("riding"),Fa=Ba=0)}function Pg(n,e,t,i){let s=i===0&&cn(n,e,170,0)||cn(n,e,160,1)||cn(n,e,400,2);if(!s)return[n,e,t||0];let r=Math.atan2(s.s.dx,s.s.dz);t===void 0&&s.d>3&&(t=Math.atan2(n-s.x,e-s.z)),t!==void 0&&Math.cos(r-t)<0&&(r+=Math.PI);let o=Math.min(1.6,s.s.w*.22);return[s.x-Math.cos(r)*o,s.z+Math.sin(r)*o,r]}function _d(n,e,t,i){dt("#map").hidden=!0,Rr();let[s,r,o]=Pg(n,e,t,i),a=Math.hypot(s-Te.x,r-Te.z);Va(s,r,o,Re(2.6+a/900,3,6.5),Re(a*.35,60,900))}function Md(n){dt("#map").hidden=!0,Rr();let e=Math.hypot(n[0]-Te.x,n[1]-Te.z);Va(...n,Re(2.6+e/900,3,6.5),Re(e*.35,60,900))}function Ig(){if(Te.mode!=="ride")return;let[n,e,t]=Pg(Te.x,Te.z,Te.a);Te.x=n,Te.z=e,Te.a=t,Te.v=0}var dn=3,ys;function Ab(){let n=ys=document.createElement("canvas");n.width=Math.ceil((he.x1-he.x0)/dn),n.height=Math.ceil((he.z1-he.z0)/dn);let e=n.getContext("2d"),t=he.nx,i=new ImageData(he.nx,he.nz),s=[[222,211,189],[176,190,132],[128,160,102],[240,224,180],[120,112,104]];for(let a=0;a<he.H.length;a++){let c=he.H[a],u=c<0?[92,160,186]:s[he.G[a]],h=c<0?1+Math.max(c,-20)*.012:Re(1+((he.H[a+1]||c)-c)*.05,.8,1.15);i.data.set([u[0]*h,u[1]*h,u[2]*h,255],a*4)}let r=document.createElement("canvas");r.width=t,r.height=he.nz,r.getContext("2d").putImageData(i,0,0),e.drawImage(r,-he.cell/dn/2,-he.cell/dn/2,t*he.cell/dn,he.nz*he.cell/dn);let o=Gm();o&&e.drawImage(o.img,(o.x0-he.x0)/dn,(o.z0-he.z0)/dn,o.size/dn,o.size/dn),e.lineCap=e.lineJoin="round";for(let[a,c]of[[1,"#5b4f3e"],[0,"#fffdf5"]])for(let u of Ji)if(!(u.c>2)){e.strokeStyle=!a&&u.c===0?"#f6cf6b":c,e.lineWidth=[3.6,2,1.2][u.c]+a*1.2,e.beginPath();for(let h=0;h<u.p.length;h+=2)e.lineTo((u.p[h]-he.x0)/dn,(u.p[h+1]-he.z0)/dn);e.stroke()}}function Rb(){let n=dt("#mini"),e=n.getContext("2d"),t=n.width;e.save(),e.fillStyle="#5ca0ba",e.fillRect(0,0,t,t),e.translate(t/2,t*.62),e.rotate(Te.a-Math.PI),e.scale(1.5,1.5),e.drawImage(ys,-(Te.x-he.x0)/dn,-(Te.z-he.z0)/dn),e.restore(),e.fillStyle="#c0392b",e.strokeStyle="#fff",e.lineWidth=3,e.beginPath(),e.moveTo(t/2,t*.62-13),e.lineTo(t/2+9,t*.62+9),e.lineTo(t/2,t*.62+4),e.lineTo(t/2-9,t*.62+9),e.closePath(),e.stroke(),e.fill();let i=Xs&&Xs.cible();if(i){let s=i.x-Te.x,r=i.z-Te.z,o=Te.a-Math.PI,a=1.5/dn,c=(s*Math.cos(o)-r*Math.sin(o))*a,u=(s*Math.sin(o)+r*Math.cos(o))*a,h=t/2+c,l=t*.62+u,f=h-t/2,d=l-t/2,p=Math.hypot(f,d),g=t/2-18,x=p>g?g/p:1;e.fillStyle="#f3c659",e.strokeStyle="#1c2a30",e.lineWidth=4,e.beginPath(),e.arc(t/2+f*x,t/2+d*x,11,0,7),e.stroke(),e.fill()}}var Lg;function wg(){if(Te.mode!=="ride")return;dt("#map").hidden=!1;let n=dt("#big"),e=n.getBoundingClientRect(),t=Math.min(2,devicePixelRatio);n.width=e.width*t,n.height=e.height*t;let i=n.getContext("2d"),s=Math.min(n.width/ys.width,n.height/ys.height),r=(n.width-ys.width*s)/2,o=(n.height-ys.height*s)/2;Lg={k:s,ox:r,oy:o,d:t},i.fillStyle="rgb(70,122,141)",i.fillRect(0,0,n.width,n.height),i.drawImage(ys,r,o,ys.width*s,ys.height*s);let a=h=>r+(h-he.x0)/dn*s,c=h=>o+(h-he.z0)/dn*s;i.font=`600 ${12*t}px Figtree,"Segoe UI",sans-serif`,i.textAlign="center",i.lineJoin="round";let u=[];for(let h of di){let l=a(h.x),f=c(h.z);i.fillStyle="#c0392b",i.strokeStyle="#fff",i.lineWidth=2*t,i.beginPath(),i.arc(l,f,5*t,0,7),i.fill(),i.stroke();let d=i.measureText(h.n).width,p=[l-d/2,f-20*t,l+d/2,f-6*t];u.some(g=>p[0]<g[2]&&p[2]>g[0]&&p[1]<g[3]&&p[3]>g[1])||(u.push(p),i.lineWidth=3.5*t,i.strokeText(h.n,l,f-9*t),i.fillStyle="#2b2620",i.fillText(h.n,l,f-9*t))}if(Ys)for(let h of Ys.marques()){let l=a(h.x),f=c(h.z);i.fillStyle=h.c,i.strokeStyle="#1c2a30",i.lineWidth=2.5*t,i.beginPath(),i.arc(l,f,7*t,0,7),i.fill(),i.stroke(),i.lineWidth=3.5*t,i.strokeStyle="#fff",i.strokeText(h.n,l,f+22*t),i.fillStyle="#2b2620",i.fillText(h.n,l,f+22*t)}i.save(),i.translate(a(Te.x),c(Te.z)),i.rotate(Math.PI-Te.a),i.fillStyle="#17324a",i.strokeStyle="#fff",i.beginPath(),i.moveTo(0,-11*t),i.lineTo(7*t,8*t),i.lineTo(0,4*t),i.lineTo(-7*t,8*t),i.closePath(),i.stroke(),i.fill(),i.restore()}var di=[];function Cb(){let n=(a,c,u,h)=>{let l=he.pois.find(f=>c.test(f[1]));l&&di.push({n:a,x:l[2],z:l[3],look:u,info:h})};n("Ancienne Mosqu\xE9e du Vendredi",/^Ancienne Mosqu/,void 0,"Au bord du vieux port, elle remonte \xE0 1427."),n("Grande Mosqu\xE9e",/^Grande Mosquée$/,void 0,"La nouvelle mosqu\xE9e du Vendredi (1998), au pied de la m\xE9dina.");let e=Eo.find(a=>a.k===21),t=di.find(a=>a.n==="Grande Mosqu\xE9e");e&&t&&(t.x=e.cx,t.z=e.cz),n("March\xE9 Volo-Volo",/Volovolo/i,void 0,"Le grand march\xE9 de Moroni.");let i=(a,c)=>{for(let u of[-2,0,2])for(let h of[-2,0,2])if(Ot(a+u,c+h)&1)return!1;return De(a,c)>.8},s=(a,c,u,h=34)=>{let l=null;for(let f=h;f>8&&!l;f-=2)for(let d of[0,.12,-.12,.25,-.25,.4,-.4,.6,-.6]){let[p,g]=c.monde(d*c.w,c.d/2+f);if(!i(p,g))continue;let x=!0;for(let m=2;m<f-6&&x;m+=2)for(let _ of[-.22,0,.22]){let[y,v]=c.monde(d*c.w*(1-m/f*.5)+_*m,c.d/2+f-m);Ot(y,v)&1&&(x=!1)}if(x){l=[p,g];break}}l||(l=c.monde(0,c.d/2+12)),di.push({n:a,x:c.x,z:c.z,info:u,pose:[...l,Math.atan2(c.x-l[0],c.z-l[1])]})};s("Place Badjanani",{x:25,z:38,d:0,monde:()=>[25,20]},"Le c\u0153ur de la m\xE9dina, l\xE0 o\xF9 se f\xEAtent les grands mariages.",0),di[di.length-1].pose=[27,19,Math.atan2(17.5-27,32)],s("Place de France",Ni.banqueFrance,"Le rond-point des banques, au centre-ville."),s("Banque centrale",Ni.banqueCentrale,"",34),s("Palais de Justice",Ni.justice,"",34),s("Mus\xE9e des Comores",Ni.musee,"L\u2019histoire et les objets de l\u2019archipel.",34),s("H\xF4pital El Maarouf",Ni.hopital,"Le nouvel h\xF4pital, avec son toit en vague.",84),s("Palais du Peuple",Ni.palaisPeuple,"La grande salle des assembl\xE9es, \xE0 Hamramba.",70),s("Palais Kavhiridjewo",Ni.kavhiridjewo,"Les ruines du palais des sultans du Bambao, \xE0 Iconi.",34),n("Universit\xE9",/^Université des Comores/),n("Corniche",/^Café de la Corniche/,void 0,"La route du bord de mer."),n("Gare du Nord",/^Gare du Nord/),n("Itsandra",/Itsandra Sim|^Sim Sim/,void 0,"Le village voisin, avec sa plage."),n("Iconi",/Poste d.Iconi/,void 0,"L\u2019ancienne capitale du Bambao."),n("Mvouni",/^Mvouni/),n("Hamramba",/^École Française/);let r=di.find(a=>/Volo/.test(a.n));if(r){let a=-1;for(let c=0;c<6.28;c+=.1)for(let u=10;u<125;u+=12){let h=cn(r.x+Math.cos(c)*u,r.z+Math.sin(c)*u,9,1);if(h)for(let l of[0,Math.PI]){let f=Math.atan2(h.s.dx,h.s.dz)+l,d=h.x-Math.cos(f)*1.2,p=h.z+Math.sin(f)*1.2,g=0;for(let x of Hi.stalls.h.near(d,p,50)){let m=x[0]-d,_=x[2]-p,y=Math.hypot(m,_);y<48&&(m*Math.sin(f)+_*Math.cos(f))/y>.8&&!(Ot(d+m/2,p+_/2)&1)&&(g+=1.5-y/48)}g>a&&(a=g,r.pose=[d,p,f])}}}let o=dt("#list");for(let a of di){let c=document.createElement("button");c.textContent=a.n,c.onclick=()=>a.pose?Md(a.pose):_d(a.x,a.z,a.look,a.info?0:1),o.append(c)}dt("#big").onclick=a=>{let c=a.target.getBoundingClientRect(),u=Lg,h=((a.clientX-c.left)*u.d-u.ox)/u.k*dn+he.x0,l=((a.clientY-c.top)*u.d-u.oy)/u.k*dn+he.z0;if(!(h<he.x0||h>he.x1||l<he.z0||l>he.z1)){for(let f of di)if(Math.hypot(f.x-h,f.z-l)<14*u.d/u.k*dn){if(f.pose)return Md(f.pose);h=f.x,l=f.z;break}_d(h,l)}}}var Tg,gd="";function Yl(n,e){if(gd===n)return;gd=n;let t=dt("#toast");t.innerHTML="";let i=document.createElement("b");i.textContent=n,t.append(i,e||""),t.classList.add("on"),clearTimeout(Tg),Tg=setTimeout(()=>{t.classList.remove("on"),setTimeout(()=>gd="",4e3)},4200)}var Sg=new Set,xd=0;function Pb(n){if(xd+=n,dt("#kmh").textContent=Math.round(Math.abs(Te.v)*3.6),xd<.12)return;xd=0,Rb();let e=Te.road,t="",i=750;for(let o of he.pois)if(o[0]==="q"){let a=Math.hypot(o[2]-Te.x,o[3]-Te.z);a<i&&o[1]!=="Moroni"&&(i=a,t=o[1])}let s=e&&e.s.n?e.s.n:"";dt("#street").textContent=s||t||"Moroni",dt("#area").textContent=s&&t?t:s?"Moroni":"";for(let o of di)o.info&&!Sg.has(o.n)&&Math.hypot(o.x-Te.x,o.z-Te.z)<60&&(Sg.add(o.n),Yl(o.n,o.info));let r=0;for(let o=0;o<6.2;o+=.785)for(let a of[25,70,140])De(Te.x+Math.cos(o)*a,Te.z+Math.sin(o)*a)<0&&(r+=a===25?.3:a===70?.14:.06);Ed=Math.min(1,r)}function Ib(){if(!Jt.castShadow)return;let n=at.position.y-De(at.position.x,at.position.z),e=Re(45+n*1.3,58,1500),t=Jt.shadow.camera,i=ka.set(0,0,-1).applyQuaternion(at.quaternion);i.y=0,i.normalize();let s=at.position.x+i.x*e*.68,r=at.position.z+i.z*e*.68,o=2*e/Jt.shadow.mapSize.x*4;s=Math.round(s/o)*o,r=Math.round(r/o)*o;let a=De(s,r);Math.abs(t.right-e)>e*.02&&(t.left=t.bottom=-e,t.right=t.top=e,t.near=1,t.far=e*6+600,t.updateProjectionMatrix()),Jt.shadow.normalBias=Re(e*.0016,.05,1.2),Jt.target.position.set(s,a,r),Jt.position.copy(ks).multiplyScalar(e*3+200).add(Jt.target.position),Jt.target.updateMatrixWorld()}var Oa=!1,Kl=0;function Lb(){let n=Date.now()+(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&+Ir.get("decal")||0)*6e4,e=z0(n),t=dt("#bande"),i=dt("#priere");if(e&&e.bientot){let s=e.bientot,r=Math.max(1,Math.ceil((s.debut-n)/6e4));t.textContent=`La pri\xE8re de ${s.nom} commence dans ${r} min (${So(s.debut)}, ${wa()}). Le jeu s\u2019arr\xEAtera \xE0 ce moment-l\xE0 pour que chacun aille prier, et reprendra vers ${So(s.fin)}.`,t.hidden=!1}else t.hidden=!0;document.body.classList.toggle("bande",!t.hidden),Oa=!!(e&&e.ferme),i.hidden=!Oa;for(let s of["#ecop","#fxp","#map","#act"])dt(s).inert=Oa;if(Oa){let s=e.ferme;dt("#pr-t").textContent=`C\u2019est l\u2019heure de la pri\xE8re de ${s.nom}`,dt("#pr-m").innerHTML="",dt("#pr-m").append("Va prier, le jeu est en pause jusqu\u2019\xE0 ",Object.assign(document.createElement("b"),{textContent:So(s.fin)}),`, ${wa()}.`);for(let o in Qi)Qi[o]=0;kt.c&&kt.c.state==="running"&&kt.c.suspend()}else kt.c&&kt.c.state==="suspended"&&document.hasFocus()&&kt.c.resume()}var Ga=null;function $l(n){if((n==="*"||n==="matiere")&&Ga!==rt.matiere){let e={...ft};Ga=rt.matiere,qf(Ga),yn.traverse(t=>{for(let i in e)t.material===e[i]&&(t.material=ft[i]),t.customDepthMaterial===e[i]&&(t.customDepthMaterial=ft[i])})}if(n==="*"||n==="ombres"){let e=rt.ombres?sf:ha;kn.shadowMap.type!==e&&(kn.shadowMap.type=e,Jt.shadow.needsUpdate=!0,yn.traverse(t=>{if(t.material)for(let i of[].concat(t.material))i.needsUpdate=!0}))}}var Db=new W(-2500,1750,1500),Ub=new W(420,60,-60),Ag=0,bd=0,Zl=0,Rg=0,Nb=0;function Dg(n){requestAnimationFrame(Dg);let e=(n-bd)/1e3;if(bd=n,n-Kl>1e3&&(Kl=n,Lb()),Oa)return;if(Te.mode==="load"){if(n-Rg<130)return;Rg=n}let t=Re(e,.001,Te.mode==="load"?.2:.05);Te.t+=t,sn.time.value=Te.t,Ug(t),bb(Math.min(e,.25))}function Ug(n){if(sn.wave.value<Zl&&(sn.wave.value=Math.min(Zl,sn.wave.value+n*Math.max(260,(Zl-sn.wave.value)*1.4))),Te.mode==="load"){Ag+=n;let s=1-Math.exp(-Ag*.03);at.position.copy(Db).lerp(ka.set(-900,760,620),s),at.lookAt(Ub)}else Te.mode==="fly"&&Sb(n);if(Te.mode==="ride"){let s=Math.ceil(n/.02);for(let r=0;r<s;r++)Xn.ride(n/s);Xn.poser(),Xn.camera(at.position,at.quaternion),Pb(n)}Ys&&(Ys.update(n,Te.t),Xs.update(n,Te.t),Cr.update(n));let e=at.position.y-Math.max(0,De(at.position.x,at.position.z)),t=Te.mode==="ride"?.12:Re(e*.05,.3,20);if(Math.abs(at.near-t)>t*.1&&(at.near=t,at.updateProjectionMatrix()),Xl.position.copy(at.position),Ha.position.x=at.position.x,Ha.position.z=at.position.z,Te.mode!=="load"){let s=Te.mode==="ride"||Qn&&Qn.t/Qn.dur>.45;if(sg(Te.x,Te.z,Jl[jt].R,s),s&&cg(Te.x,Te.z),Pr.update(n,Te.x,Te.z,Te.t,Te,Te.mode==="fly"&&Qn.t<.1),Hi.wires.visible=e<120,Te.mode==="ride"){let r=[9e3,7e3,6e3,5e3,4e3,3e3][jt];for(let a of Pa)a.visible=a.boundingSphere.center.distanceTo(at.position)<r;let o=[9e3,6e3,4200,3e3,2300,1800][jt];for(let a of Ma){let c=a.geometry.boundingSphere;a.visible=c.center.distanceTo(at.position)-c.radius<(a.userData.det?260:o)}}else{for(let r of Pa)r.visible=!0;for(let r of Ma)r.visible=!r.userData.det||e<250}Hi.boats.position.y=Math.sin(Te.t*1.1)*.08,Hi.dhows.position.y=Math.sin(Te.t*.8)*.12}Te.mode!=="load"&&Wm(at.position.x,at.position.z,e<600),Oi.update(n,{S:Te,traffic:Pr,stalls:Hi&&Hi.stalls,h:e,onSlope:kl}),(++Nb%[1,1,2,2,3,3][jt]===0||Oi.update.pas)&&(Ib(),Jt.shadow.needsUpdate=!0,Oi.update.pas=!1),Tb(Te.t),at.updateMatrixWorld(),Ve.sunV.value.copy(ks).transformDirection(at.matrixWorldInverse);let i=Ve.mouille.value>.15&&Te.mode==="ride"?De(Te.x,Te.z)+.19:Ed>.02&&e<60?0:null;rt.reflets&&Te.mode==="ride"&&i!==null?Am(kn,yn,at,i,[...Xn.meshes(),Hi.wires,...Oi.cacher,...i?[]:[Ha]],jt<2?.5:.33,i?170:420):Ve.refOn.value=0,Pm(kn,yn,at,ks,Math.abs(Te.v),Te.t,jt,Te.mode==="load"),ki&&ki.image(n)}var vd=()=>new Promise(n=>{let e=new MessageChannel;e.port1.onmessage=n,e.port2.postMessage(0)}),Ar=()=>new Promise(n=>{let e=0,t=()=>e++||n();requestAnimationFrame(t),setTimeout(t,120)});function yd(){let n=br();dt("#prlieu").textContent="Lieu des pri\xE8res : "+(n.choisi?n.geo?"ma position":n.nom:"\xE0 choisir")}async function zb(){O0()&&Kf(()=>{Kl=0,yd()}),yd(),dt("#prlieu").onclick=()=>Kf(()=>{Kl=0,yd()}),kn=new Nc({canvas:dt("#view"),antialias:!0,powerPreference:"high-performance"}),kn.shadowMap.enabled=!0,kn.shadowMap.type=ha,kn.toneMapping=of,kn.toneMappingExposure=1.02,kn.info.autoReset=!0,yn=new Ns,yn.fog=new zc(Mb,6e-5),at=new wn(68,1,8,6e4),Jt=new Qc("#ffe9c8",3.5),Jt.castShadow=!1,Jt.shadow.autoUpdate=!1,fd=new Kc("#bcd7f2","#a8967a",1.8),yn.add(Jt,Jt.target,fd),jl(jt),Tm(jt),vo(),await mm(t=>qs(t*.22,"Le relief de Ngazidja")),qs(.24,"La photo vue du ciel"),await km(kn),n0(),v0(),gm(),Ga=rt.matiere,qf(Ga),M0(yn),Xl=E0(),Ha=w0(),yn.add(Xl,Ha),Oi=T0({renderer:kn,scene:yn,camera:at,sun:Jt,hemi:fd,ciel:Xl}),qs(.3,"Les rues"),requestAnimationFrame(t=>{bd=t,Dg(t)}),await Ar(),await Ar(),document.body.classList.add("seen"),y0(),await vd(),_0(yn),await Ar();let n=performance.now();for(let t of x0(yn))Zl=t.d,qs(.35+t.p*.4,`${Math.round(t.p*he.nb).toLocaleString("fr-FR")} b\xE2timents`),performance.now()-n>45&&(await vd(),n=performance.now());Sm(xm(),he.x0,he.z0),await Ar();for(let t of ig(yn,kn))qs(.76+t*.16,"Cocotiers et manguiers"),performance.now()-n>45&&(await vd(),n=performance.now());if(qs(.94,"March\xE9s, taxis et bateaux"),await Ar(),Hi=ag(yn),Pr=new Vl(yn),Cr=vg({snd:kt,S:Te,traffic:Pr,stalls:Hi.stalls,heure:()=>Oi.heure,nuit:()=>Ve.nuit?Ve.nuit.value:0}),Xn=dg({S:Te,keys:Qi,entree:Dt,toast:Yl,scene:yn,traffic:Pr,makeBike:Eb,son:Cr}),Xn.mouille(()=>Ve.mouille.value),Oi.preparer(),Oi.poserLampes([...Hi.lampes,...h0]),Oi.creerFaisceaux(25),Ab(),Cb(),wb(),ki=Im($l,()=>jt,()=>Oi.pleuvoir()),dt("#fxb").onclick=()=>{dt("#map").hidden=!0,ki.ouvrir()},$l("*"),Ys=fg({scene:yn,S:Te,keys:Qi,toast:Yl,places:di,recommence:()=>Xn.changer("velo")}),Xs=gg({scene:yn,S:Te,eco:Ys,places:di,toast:Yl,conduite:Xn,son:Cr,keys:Qi,secours:Ig}),Ys.brancher(Xs),Xs.lieu){let t=Xs.lieu,i=document.createElement("button");i.textContent="Garage",i.onclick=()=>Md(t.pose),dt("#list").insertBefore(i,dt("#list").children[3]||null)}qs(.98,"On descend"),await Ar();let e=Fb();for(Ir.has("pos")&&(e=Ir.get("pos").split(",").map(Number));sn.wave.value<3200;)await Ar();qs(1),document.body.classList.add("ready"),Te.mode="fly",Jt.castShadow=!!Jl[jt].sh,Ir.has("pos")?Va(...e,.2):Va(...e,8.5),window.G={S:Te,eco:Ys,amb:Oi,FX:rt,FXU:Ve,appliquerFX:$l,syncU:vo,props:Hi,camera:at,renderer:kn,scene:yn,W:he,goTo:_d,PLACES:di,keys:Qi,tick:Ug,TIERS:Jl,setTier:jl,get tier(){return jt},landmarks:Eo,lieux:Ni,nearRoad:cn,flyTo:Va,traffic:Pr,occAt:Ot,far:Pa,ride:t=>Xn.ride(t),vehicule:t=>Xn.changer(t),cond:Xn,garage:Xs,sons:Cr,entree:Dt,obstacles:Ia,buildings:Zi,roads:Ji,ground:De}}function Fb(){let n=Eo.find(o=>o.k===20),e=null,t=-1e9;for(let o=0;o<6.28;o+=.13)for(let a of[40,50,60,75,90,105]){let c=cn(n.cx+Math.cos(o)*a,n.cz+Math.sin(o)*a,14,1);if(!c)continue;let u=Math.atan2(n.cx-c.x,n.cz-c.z),h=Math.atan2(c.s.dx,c.s.dz);Math.cos(h-u)<0&&(h+=Math.PI);let l=0;for(let p=.1;p<.85;p+=.05)Ot(Ge(c.x,n.cx,p),Ge(c.z,n.cz,p))&1&&l++;let f=Math.hypot(n.cx-c.x,n.cz-c.z),d=Math.cos(h-u)*7-l*.6-(f<32?3:0)-(c.s.c,0);d>t&&(t=d,e=[c.x,c.z,h])}let[i,s,r]=e;return[i-Math.cos(r)*1.2,s+Math.sin(r)*1.2,r]}zb().catch(n=>{console.error(n),dt("#step").textContent=/WebGL/i.test(n.message)?"Ce navigateur ne sait pas afficher la 3D. Essaie avec Chrome ou Safari \xE0 jour.":"Le chargement a \xE9chou\xE9. V\xE9rifie ta connexion et recharge la page.",dt("#bar").style.display="none"})});export default Bb();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

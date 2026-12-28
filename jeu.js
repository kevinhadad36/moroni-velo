var pn=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var kg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function mo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function bn(n,e,t){return Math.max(e,Math.min(t,n))}function S1(n,e){return(n%e+e)%e}function su(n,e,t){return(1-t)*n+t*e}function Oo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Zn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function sm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function A1(){let n=Qo("canvas");return n.style.display="block",n}function Yo(n){n in Vd||(Vd[n]=!0,console.warn(n))}function R1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function C1(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function P1(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ou(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function cu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){er.fromArray(n,r);let a=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),c=e.dot(er),u=t.dot(er),h=i.dot(er);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>a)return!1}return!0}function Mu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function k1(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let u=c-127;u<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):u<-14?(i[c]=1024>>-u-14,i[c|256]=1024>>-u-14|32768,s[c]=-u-1,s[c|256]=-u-1):u<=15?(i[c]=u+15<<10,i[c|256]=u+15<<10|32768,s[c]=13,s[c|256]=13):u<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let u=c<<13,h=0;for(;(u&8388608)===0;)u<<=1,h-=8388608;u&=-8388609,h+=947912704,r[c]=u|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function V1(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=bn(n,-65504,65504),ls.floatView[0]=n;let e=ls.uint32View[0],t=e>>23&511;return ls.baseTable[t]+((e&8388607)>>ls.shiftTable[t])}function G1(n){let e=n>>10;return ls.uint32View[0]=ls.mantissaTable[ls.offsetTable[e]+(n&1023)]+ls.exponentTable[e],ls.floatView[0]}function q1(n,e,t,i,s,r,o,a){let c;if(e.side===Nn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Ls,a),c===null)return null;cc.copy(a),cc.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(cc);return u<t.near||u>t.far?null:{distance:u,point:cc.clone(),object:n}}function lc(n,e,t,i,s,r,o,a,c,u){n.getVertexPosition(a,sc),n.getVertexPosition(c,rc),n.getVertexPosition(u,oc);let h=q1(n,e,t,i,sc,rc,oc,rp);if(h){let l=new W;ar.getBarycoord(rp,sc,rc,oc,l),s&&(h.uv=ar.getInterpolatedAttribute(s,a,c,u,l,new Re)),r&&(h.uv1=ar.getInterpolatedAttribute(r,a,c,u,l,new Re)),o&&(h.normal=ar.getInterpolatedAttribute(o,a,c,u,l,new W),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:u,normal:new W,materialIndex:0};ar.getNormal(sc,rc,oc,f.normal),h.face=f,h.barycoord=l}return h}function ao(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Gn(n){let e={};for(let t=0;t<n.length;t++){let i=ao(n[t]);for(let s in i)e[s]=i[s]}return e}function X1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function am(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}function cm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function K1(n){let e=new WeakMap;function t(a,c){let u=a.array,h=a.usage,l=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,h),a.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:l}}function i(a,c,u){let h=c.array,l=c.updateRanges;if(n.bindBuffer(u,a),l.length===0)n.bufferSubData(u,0,h);else{l.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<l.length;d++){let p=l[f],x=l[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,l[f]=x)}l.length=f+1;for(let d=0,p=l.length;d<p;d++){let x=l[d];n.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,c),u.version=a.version}}return{get:s,remove:r,update:o}}function D2(n,e,t,i,s,r,o){let a=new Ke(0),c=r===!0?0:1,u,h,l=null,f=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,v=p(_);v===null?g(a,c):v&&v.isColor&&(g(v,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,y){let v=p(y);v&&(v.isCubeTexture||v.mapping===tl)?(h===void 0&&(h=new je(new vt(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:ao(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,M,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ir.copy(y.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L2.makeRotationFromEuler(ir)),h.material.toneMapped=xt.getTransfer(v.colorSpace)!==Nt,(l!==v||f!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,l=v,f=v.version,d=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(u===void 0&&(u=new je(new An(2,2),new mn({name:"BackgroundMaterial",uniforms:ao(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=v,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=xt.getTransfer(v.colorSpace)!==Nt,v.matrixAutoUpdate===!0&&v.updateMatrix(),u.material.uniforms.uvTransform.value.copy(v.matrix),(l!==v||f!==v.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,l=v,f=v.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null))}function g(_,y){_.getRGB(hc,am(n)),i.buffers.color.setClear(hc.r,hc.g,hc.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,g(a,c)},render:x,addToRenderList:m}}function U2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(E,I,H,Y,Z){let z=!1,U=l(Y,H,I);r!==U&&(r=U,u(r.object)),z=d(E,Y,H,Z),z&&p(E,Y,H,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(E,I,H,Y),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function c(){return n.createVertexArray()}function u(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function l(E,I,H){let Y=H.wireframe===!0,Z=i[E.id];Z===void 0&&(Z={},i[E.id]=Z);let z=Z[I.id];z===void 0&&(z={},Z[I.id]=z);let U=z[Y];return U===void 0&&(U=f(c()),z[Y]=U),U}function f(E){let I=[],H=[],Y=[];for(let Z=0;Z<t;Z++)I[Z]=0,H[Z]=0,Y[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:Y,object:E,attributes:{},index:null}}function d(E,I,H,Y){let Z=r.attributes,z=I.attributes,U=0,X=H.getAttributes();for(let B in X)if(X[B].location>=0){let S=Z[B],N=z[B];if(N===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(N=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(N=E.instanceColor)),S===void 0||S.attribute!==N||N&&S.data!==N.data)return!0;U++}return r.attributesNum!==U||r.index!==Y}function p(E,I,H,Y){let Z={},z=I.attributes,U=0,X=H.getAttributes();for(let B in X)if(X[B].location>=0){let S=z[B];S===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(S=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(S=E.instanceColor));let N={};N.attribute=S,S&&S.data&&(N.data=S.data),Z[B]=N,U++}r.attributes=Z,r.attributesNum=U,r.index=Y}function x(){let E=r.newAttributes;for(let I=0,H=E.length;I<H;I++)E[I]=0}function m(E){g(E,0)}function g(E,I){let H=r.newAttributes,Y=r.enabledAttributes,Z=r.attributeDivisors;H[E]=1,Y[E]===0&&(n.enableVertexAttribArray(E),Y[E]=1),Z[E]!==I&&(n.vertexAttribDivisor(E,I),Z[E]=I)}function _(){let E=r.newAttributes,I=r.enabledAttributes;for(let H=0,Y=I.length;H<Y;H++)I[H]!==E[H]&&(n.disableVertexAttribArray(H),I[H]=0)}function y(E,I,H,Y,Z,z,U){U===!0?n.vertexAttribIPointer(E,I,H,Z,z):n.vertexAttribPointer(E,I,H,Y,Z,z)}function v(E,I,H,Y){x();let Z=Y.attributes,z=H.getAttributes(),U=I.defaultAttributeValues;for(let X in z){let B=z[X];if(B.location>=0){let O=Z[X];if(O===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(O=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(O=E.instanceColor)),O!==void 0){let S=O.normalized,N=O.itemSize,P=e.get(O);if(P===void 0)continue;let ee=P.buffer,k=P.type,Q=P.bytesPerElement,G=k===n.INT||k===n.UNSIGNED_INT||O.gpuType===cf;if(O.isInterleavedBufferAttribute){let $=O.data,ae=$.stride,q=O.offset;if($.isInstancedInterleavedBuffer){for(let se=0;se<B.locationSize;se++)g(B.location+se,$.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let se=0;se<B.locationSize;se++)m(B.location+se);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let se=0;se<B.locationSize;se++)y(B.location+se,N/B.locationSize,k,S,ae*Q,(q+N/B.locationSize*se)*Q,G)}else{if(O.isInstancedBufferAttribute){for(let $=0;$<B.locationSize;$++)g(B.location+$,O.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let $=0;$<B.locationSize;$++)m(B.location+$);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let $=0;$<B.locationSize;$++)y(B.location+$,N/B.locationSize,k,S,N*Q,N/B.locationSize*$*Q,G)}}else if(U!==void 0){let S=U[X];if(S!==void 0)switch(S.length){case 2:n.vertexAttrib2fv(B.location,S);break;case 3:n.vertexAttrib3fv(B.location,S);break;case 4:n.vertexAttrib4fv(B.location,S);break;default:n.vertexAttrib1fv(B.location,S)}}}}_()}function b(){D();for(let E in i){let I=i[E];for(let H in I){let Y=I[H];for(let Z in Y)h(Y[Z].object),delete Y[Z];delete I[H]}delete i[E]}}function M(E){if(i[E.id]===void 0)return;let I=i[E.id];for(let H in I){let Y=I[H];for(let Z in Y)h(Y[Z].object),delete Y[Z];delete I[H]}delete i[E.id]}function R(E){for(let I in i){let H=i[I];if(H[E.id]===void 0)continue;let Y=H[E.id];for(let Z in Y)h(Y[Z].object),delete Y[Z];delete H[E.id]}}function D(){T(),o=!0,r!==s&&(r=s,u(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function N2(n,e,t){let i;function s(u){i=u}function r(u,h){n.drawArrays(i,u,h),t.update(h,i,1)}function o(u,h,l){l!==0&&(n.drawArraysInstanced(i,u,h,l),t.update(h,i,l))}function a(u,h,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=h[p];t.update(d,i,1)}function c(u,h,l,f){if(l===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)o(u[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,u,0,h,0,f,0,l);let p=0;for(let x=0;x<l;x++)p+=h[x]*f[x];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function z2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ri&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let D=R===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Pi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==qi&&!D)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=c(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let l=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:l,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:M}}function F2(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ci,a=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){let d=l.length!==0||f||i!==0||s;return s=f,i=l.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,f){t=h(l,f,0)},this.setState=function(l,f,d){let p=l.clippingPlanes,x=l.clipIntersection,m=l.clipShadows,g=n.get(l);if(!s||p===null||p.length===0||r&&!m)r?h(null):u();else{let _=r?0:i,y=_*4,v=g.clippingState||null;c.value=v,v=h(p,f,y,d);for(let b=0;b!==y;++b)v[b]=t[b];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(l,f,d,p){let x=l!==null?l.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(l[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function B2(n){let e=new WeakMap;function t(o,a){return a===qu?o.mapping=no:a===Xu&&(o.mapping=io),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===qu||a===Xu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let u=new Sh(c.height);return u.fromEquirectangularTexture(n,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}function O2(n){let e=[],t=[],i=[],s=n,r=n-Zr+1+cp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Zr?c=cp[o-n+Zr-1]:o===0&&(c=0),i.push(c);let u=1/(a-2),h=-u,l=1+u,f=[h,h,l,h,l,l,h,h,l,l,h,l],d=6,p=6,x=3,m=2,g=1,_=new Float32Array(x*p*d),y=new Float32Array(m*p*d),v=new Float32Array(g*p*d);for(let M=0;M<d;M++){let R=M%3*2/3-1,D=M>2?0:-1,T=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];_.set(T,x*p*M),y.set(f,m*p*M);let E=[M,M,M,M,M,M];v.set(E,g*p*M)}let b=new st;b.setAttribute("position",new It(_,x)),b.setAttribute("uv",new It(y,m)),b.setAttribute("faceIndex",new It(v,g)),e.push(b),s>Zr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function hp(n,e,t){let i=new Wn(n,e,t);return i.texture.mapping=tl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function H2(n,e,t){let i=new Float32Array(cr),s=new W(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gf(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function fp(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gf(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function dp(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function gf(){return`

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
	`}function k2(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,u=c===qu||c===Xu,h=c===no||c===io;if(u||h){let l=e.get(a),f=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new co(n)),l=u?t.fromEquirectangular(a,l):t.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),l.texture;if(l!==void 0)return l.texture;{let d=a.image;return u&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new co(n)),l=u?t.fromEquirectangular(a):t.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),a.addEventListener("dispose",r),l.texture):null}}}return a}function s(a){let c=0,u=6;for(let h=0;h<u;h++)a[h]!==void 0&&c++;return c===u}function r(a){let c=a.target;c.removeEventListener("dispose",r);let u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function V2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Yo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function G2(n,e,t,i){let s={},r=new WeakMap;function o(l){let f=l.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);for(let p in f.morphAttributes){let x=f.morphAttributes[p];for(let m=0,g=x.length;m<g;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(l,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(l){let f=l.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER);let d=l.morphAttributes;for(let p in d){let x=d[p];for(let m=0,g=x.length;m<g;m++)e.update(x[m],n.ARRAY_BUFFER)}}function u(l){let f=[],d=l.index,p=l.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let b=_[y+0],M=_[y+1],R=_[y+2];f.push(b,M,M,R,R,b)}}else if(p!==void 0){let _=p.array;x=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let b=y+0,M=y+1,R=y+2;f.push(b,M,M,R,R,b)}}else return;let m=new(sm(f)?Dc:Lc)(f,1);m.version=x;let g=r.get(l);g&&e.remove(g),r.set(l,m)}function h(l){let f=r.get(l);if(f){let d=l.index;d!==null&&f.version<d.version&&u(l)}else u(l);return r.get(l)}return{get:a,update:c,getWireframeAttribute:h}}function W2(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function u(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),t.update(d,i,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];t.update(m,i,1)}function l(f,d,p,x){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)u(f[g]/o,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,p);let g=0;for(let _=0;_<p;_++)g+=d[_]*x[_];t.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=l}function q2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function X2(n,e,t){let i=new WeakMap,s=new Mt;function r(o,a,c){let u=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==l){let T=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*b*4*l),R=new oo(M,v,b,l);R.type=qi,R.needsUpdate=!0;let D=y*4;for(let E=0;E<l;E++){let I=m[E],H=g[E],Y=_[E],Z=v*b*4*E;for(let z=0;z<I.count;z++){let U=z*D;d===!0&&(s.fromBufferAttribute(I,z),M[Z+U+0]=s.x,M[Z+U+1]=s.y,M[Z+U+2]=s.z,M[Z+U+3]=0),p===!0&&(s.fromBufferAttribute(H,z),M[Z+U+4]=s.x,M[Z+U+5]=s.y,M[Z+U+6]=s.z,M[Z+U+7]=0),x===!0&&(s.fromBufferAttribute(Y,z),M[Z+U+8]=s.x,M[Z+U+9]=s.y,M[Z+U+10]=s.z,M[Z+U+11]=Y.itemSize===4?s.w:1)}}f={count:l,texture:R,size:new Re(v,b)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<u.length;x++)d+=u[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",u)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Y2(n,e,t,i){let s=new WeakMap;function r(c){let u=i.render.frame,h=c.geometry,l=e.get(c,h);if(s.get(l)!==u&&(e.update(l),s.set(l,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return l}function o(){s=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}function go(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=mp[s];if(r===void 0&&(r=new Float32Array(s),mp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function gn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function il(n,e){let t=gp[e];t===void 0&&(t=new Int32Array(e),gp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Z2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function J2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function j2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function K2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;yp.set(i),n.uniformMatrix2fv(this.addr,!1,yp),xn(t,i)}}function Q2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;vp.set(i),n.uniformMatrix3fv(this.addr,!1,vp),xn(t,i)}}function ey(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;xp.set(i),n.uniformMatrix4fv(this.addr,!1,xp),xn(t,i)}}function ty(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function ry(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function ly(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(pp.compareFunction=im,r=pp):r=lm,t.setTexture2D(e||r,s)}function uy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||hm,s)}function hy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||fm,s)}function fy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||um,s)}function dy(n){switch(n){case 5126:return $2;case 35664:return Z2;case 35665:return J2;case 35666:return j2;case 35674:return K2;case 35675:return Q2;case 35676:return ey;case 5124:case 35670:return ty;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return oy;case 36295:return ay;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return fy}}function py(n,e){n.uniform1fv(this.addr,e)}function my(n,e){let t=go(e,this.size,2);n.uniform2fv(this.addr,t)}function gy(n,e){let t=go(e,this.size,3);n.uniform3fv(this.addr,t)}function xy(n,e){let t=go(e,this.size,4);n.uniform4fv(this.addr,t)}function vy(n,e){let t=go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function yy(n,e){let t=go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _y(n,e){let t=go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function My(n,e){n.uniform1iv(this.addr,e)}function by(n,e){n.uniform2iv(this.addr,e)}function Ey(n,e){n.uniform3iv(this.addr,e)}function wy(n,e){n.uniform4iv(this.addr,e)}function Ty(n,e){n.uniform1uiv(this.addr,e)}function Sy(n,e){n.uniform2uiv(this.addr,e)}function Ay(n,e){n.uniform3uiv(this.addr,e)}function Ry(n,e){n.uniform4uiv(this.addr,e)}function Cy(n,e,t){let i=this.cache,s=e.length,r=il(t,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||lm,r[o])}function Py(n,e,t){let i=this.cache,s=e.length,r=il(t,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||hm,r[o])}function Iy(n,e,t){let i=this.cache,s=e.length,r=il(t,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||fm,r[o])}function Ly(n,e,t){let i=this.cache,s=e.length,r=il(t,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||um,r[o])}function Dy(n){switch(n){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return xy;case 35674:return vy;case 35675:return yy;case 35676:return _y;case 5124:case 35670:return My;case 35667:case 35671:return by;case 35668:case 35672:return Ey;case 35669:case 35673:return wy;case 5125:return Ty;case 36294:return Sy;case 36295:return Ay;case 36296:return Ry;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Py;case 35680:case 36300:case 36308:case 36293:return Iy;case 36289:case 36303:case 36311:case 36292:return Ly}}function _p(n,e){n.seq.push(e),n.map[e.id]=e}function Uy(n,e,t){let i=n.name,s=i.length;for(Pu.lastIndex=0;;){let r=Pu.exec(i),o=Pu.lastIndex,a=r[1],c=r[2]==="]",u=r[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===s){_p(t,u===void 0?new Ah(a,n,e):new Rh(a,n,e));break}else{let l=t.map[a];l===void 0&&(l=new Ch(a),_p(t,l)),t=l}}}function Mp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function Fy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function By(n){xt._getMatrix(bp,xt.workingColorSpace,n);let e=`mat3( ${bp.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case nl:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ep(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Fy(n.getShaderSource(e),o)}else return s}function Oy(n,e){let t=By(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Hy(n,e){let t;switch(e){case u1:t="Linear";break;case h1:t="Reinhard";break;case f1:t="Cineon";break;case af:t="ACESFilmic";break;case p1:t="AgX";break;case m1:t="Neutral";break;case d1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ky(){xt.getLuminanceCoefficients(dc);let n=dc.x.toFixed(4),e=dc.y.toFixed(4),t=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function Gy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Wy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function $o(n){return n!==""}function wp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ph(n){return n.replace(qy,Yy)}function Yy(n,e){let t=pt[e];if(t===void 0){let i=Xy.get(e);if(i!==void 0)t=pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ph(t)}function Sp(n){return n.replace($y,Zy)}function Zy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ap(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Jy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fa?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===rf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===cs&&(e="SHADOWMAP_TYPE_VSM"),e}function jy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case no:case io:e="ENVMAP_TYPE_CUBE";break;case tl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ky(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===io&&(e="ENVMAP_MODE_REFRACTION"),e}function Qy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case of:e="ENVMAP_BLENDING_MULTIPLY";break;case c1:e="ENVMAP_BLENDING_MIX";break;case l1:e="ENVMAP_BLENDING_ADD";break}return e}function e_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function t_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Jy(t),u=jy(t),h=Ky(t),l=Qy(t),f=e_(t),d=Vy(t),p=Gy(r),x=s.createProgram(),m,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter($o).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter($o).join(`
`),g.length>0&&(g+=`
`)):(m=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),g=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Is?"#define TONE_MAPPING":"",t.toneMapping!==Is?pt.tonemapping_pars_fragment:"",t.toneMapping!==Is?Hy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Oy("linearToOutputTexel",t.outputColorSpace),ky(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=Ph(o),o=wp(o,t),o=Tp(o,t),a=Ph(a),a=wp(a,t),a=Tp(a,t),o=Sp(o),a=Sp(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=_+m+o,v=_+g+a,b=Mp(s,s.VERTEX_SHADER,y),M=Mp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,b),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(I){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(x).trim(),Y=s.getShaderInfoLog(b).trim(),Z=s.getShaderInfoLog(M).trim(),z=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,M);else{let X=Ep(s,b,"vertex"),B=Ep(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+X+`
`+B)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(Y===""||Z==="")&&(U=!1);U&&(I.diagnostics={runnable:z,programLog:H,vertexShader:{log:Y,prefix:m},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(b),s.deleteShader(M),D=new eo(s,x),T=Wy(s,x)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,Ny)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}function i_(n,e,t,i,s,r,o){let a=new Ic,c=new Ih,u=new Set,h=[],l=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return u.add(T),T===0?"uv":`uv${T}`}function m(T,E,I,H,Y){let Z=H.fog,z=Y.geometry,U=T.isMeshStandardMaterial?H.environment:null,X=(T.isMeshStandardMaterial?t:e).get(T.envMap||U),B=X&&X.mapping===tl?X.image.height:null,O=p[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let S=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,N=S!==void 0?S.length:0,P=0;z.morphAttributes.position!==void 0&&(P=1),z.morphAttributes.normal!==void 0&&(P=2),z.morphAttributes.color!==void 0&&(P=3);let ee,k,Q,G;if(O){let Pt=Wi[O];ee=Pt.vertexShader,k=Pt.fragmentShader}else ee=T.vertexShader,k=T.fragmentShader,c.update(T),Q=c.getVertexShaderID(T),G=c.getFragmentShaderID(T);let $=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),q=Y.isInstancedMesh===!0,se=Y.isBatchedMesh===!0,le=!!T.map,ie=!!T.matcap,K=!!X,C=!!T.aoMap,pe=!!T.lightMap,F=!!T.bumpMap,J=!!T.normalMap,ce=!!T.displacementMap,fe=!!T.emissiveMap,oe=!!T.metalnessMap,A=!!T.roughnessMap,w=T.anisotropy>0,te=T.clearcoat>0,re=T.dispersion>0,me=T.iridescence>0,ne=T.sheen>0,xe=T.transmission>0,_e=w&&!!T.anisotropyMap,Se=te&&!!T.clearcoatMap,Be=te&&!!T.clearcoatNormalMap,be=te&&!!T.clearcoatRoughnessMap,Ce=me&&!!T.iridescenceMap,ze=me&&!!T.iridescenceThicknessMap,We=ne&&!!T.sheenColorMap,He=ne&&!!T.sheenRoughnessMap,ct=!!T.specularMap,it=!!T.specularColorMap,Ut=!!T.specularIntensityMap,j=xe&&!!T.transmissionMap,Te=xe&&!!T.thicknessMap,ge=!!T.gradientMap,Ee=!!T.alphaMap,Ie=T.alphaTest>0,Ue=!!T.alphaHash,ht=!!T.extensions,Kt=Is;T.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Kt=n.toneMapping);let Ln={shaderID:O,shaderType:T.type,shaderName:T.name,vertexShader:ee,fragmentShader:k,defines:T.defines,customVertexShaderID:Q,customFragmentShaderID:G,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:se,batchingColor:se&&Y._colorsTexture!==null,instancing:q,instancingColor:q&&Y.instanceColor!==null,instancingMorph:q&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:po,alphaToCoverage:!!T.alphaToCoverage,map:le,matcap:ie,envMap:K,envMapMode:K&&X.mapping,envMapCubeUVHeight:B,aoMap:C,lightMap:pe,bumpMap:F,normalMap:J,displacementMap:f&&ce,emissiveMap:fe,normalMapObjectSpace:J&&T.normalMapType===v1,normalMapTangentSpace:J&&T.normalMapType===mf,metalnessMap:oe,roughnessMap:A,anisotropy:w,anisotropyMap:_e,clearcoat:te,clearcoatMap:Se,clearcoatNormalMap:Be,clearcoatRoughnessMap:be,dispersion:re,iridescence:me,iridescenceMap:Ce,iridescenceThicknessMap:ze,sheen:ne,sheenColorMap:We,sheenRoughnessMap:He,specularMap:ct,specularColorMap:it,specularIntensityMap:Ut,transmission:xe,transmissionMap:j,thicknessMap:Te,gradientMap:ge,opaque:T.transparent===!1&&T.blending===jr&&T.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ie,alphaHash:Ue,combine:T.combine,mapUv:le&&x(T.map.channel),aoMapUv:C&&x(T.aoMap.channel),lightMapUv:pe&&x(T.lightMap.channel),bumpMapUv:F&&x(T.bumpMap.channel),normalMapUv:J&&x(T.normalMap.channel),displacementMapUv:ce&&x(T.displacementMap.channel),emissiveMapUv:fe&&x(T.emissiveMap.channel),metalnessMapUv:oe&&x(T.metalnessMap.channel),roughnessMapUv:A&&x(T.roughnessMap.channel),anisotropyMapUv:_e&&x(T.anisotropyMap.channel),clearcoatMapUv:Se&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:Be&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:We&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(T.sheenRoughnessMap.channel),specularMapUv:ct&&x(T.specularMap.channel),specularColorMapUv:it&&x(T.specularColorMap.channel),specularIntensityMapUv:Ut&&x(T.specularIntensityMap.channel),transmissionMapUv:j&&x(T.transmissionMap.channel),thicknessMapUv:Te&&x(T.thicknessMap.channel),alphaMapUv:Ee&&x(T.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(J||w),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!z.attributes.uv&&(le||Ee),fog:!!Z,useFog:T.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:ae,skinning:Y.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:P,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:le&&T.map.isVideoTexture===!0&&xt.getTransfer(T.map.colorSpace)===Nt,decodeVideoTextureEmissive:fe&&T.emissiveMap.isVideoTexture===!0&&xt.getTransfer(T.emissiveMap.colorSpace)===Nt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Qt,flipSided:T.side===Nn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ht&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&T.extensions.multiDraw===!0||se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ln.vertexUv1s=u.has(1),Ln.vertexUv2s=u.has(2),Ln.vertexUv3s=u.has(3),u.clear(),Ln}function g(T){let E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(let I in T.defines)E.push(I),E.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(_(E,T),y(E,T),E.push(n.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function _(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function y(T,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),T.push(a.mask)}function v(T){let E=p[T.type],I;if(E){let H=Wi[E];I=Y1.clone(H.uniforms)}else I=T.uniforms;return I}function b(T,E){let I;for(let H=0,Y=h.length;H<Y;H++){let Z=h[H];if(Z.cacheKey===E){I=Z,++I.usedTimes;break}}return I===void 0&&(I=new t_(n,E,T,r),h.push(I)),I}function M(T){if(--T.usedTimes===0){let E=h.indexOf(T);h[E]=h[h.length-1],h.pop(),T.destroy()}}function R(T){c.remove(T)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:R,programs:h,dispose:D}}function s_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function r_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Rp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Cp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(l,f,d,p,x,m){let g=n[e];return g===void 0?(g={id:l.id,object:l,geometry:f,material:d,groupOrder:p,renderOrder:l.renderOrder,z:x,group:m},n[e]=g):(g.id=l.id,g.object=l,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=l.renderOrder,g.z=x,g.group=m),e++,g}function a(l,f,d,p,x,m){let g=o(l,f,d,p,x,m);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):t.push(g)}function c(l,f,d,p,x,m){let g=o(l,f,d,p,x,m);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function u(l,f){t.length>1&&t.sort(l||r_),i.length>1&&i.sort(f||Rp),s.length>1&&s.sort(f||Rp)}function h(){for(let l=e,f=n.length;l<f;l++){let d=n[l];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:u}}function o_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Cp,n.set(i,[o])):s>=r.length?(o=new Cp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function a_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Ke};break;case"SpotLight":t={position:new W,direction:new W,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function c_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function u_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function h_(n){let e=new a_,t=c_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new W);let s=new W,r=new tt,o=new tt;function a(u){let h=0,l=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,_=0,y=0,v=0,b=0,M=0,R=0;u.sort(u_);for(let T=0,E=u.length;T<E;T++){let I=u[T],H=I.color,Y=I.intensity,Z=I.distance,z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=H.r*Y,l+=H.g*Y,f+=H.b*Y;else if(I.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(I.sh.coefficients[U],Y);R++}else if(I.isDirectionalLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,B=t.get(I);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=z,i.directionalShadowMatrix[d]=I.shadow.matrix,_++}i.directional[d]=U,d++}else if(I.isSpotLight){let U=e.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(H).multiplyScalar(Y),U.distance=Z,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,i.spot[x]=U;let X=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,X.updateMatrices(I),I.castShadow&&M++),i.spotLightMatrix[x]=X.matrix,I.castShadow){let B=t.get(I);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=z,v++}x++}else if(I.isRectAreaLight){let U=e.get(I);U.color.copy(H).multiplyScalar(Y),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=U,m++}else if(I.isPointLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let X=I.shadow,B=t.get(I);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,i.pointShadow[p]=B,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=I.shadow.matrix,y++}i.point[p]=U,p++}else if(I.isHemisphereLight){let U=e.get(I);U.skyColor.copy(I.color).multiplyScalar(Y),U.groundColor.copy(I.groundColor).multiplyScalar(Y),i.hemi[g]=U,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=l,i.ambient[2]=f;let D=i.hash;(D.directionalLength!==d||D.pointLength!==p||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==g||D.numDirectionalShadows!==_||D.numPointShadows!==y||D.numSpotShadows!==v||D.numSpotMaps!==b||D.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+b-M,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=R,D.directionalLength=d,D.pointLength=p,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=g,D.numDirectionalShadows=_,D.numPointShadows=y,D.numSpotShadows=v,D.numSpotMaps=b,D.numLightProbes=R,i.version=l_++)}function c(u,h){let l=0,f=0,d=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,_=u.length;g<_;g++){let y=u[g];if(y.isDirectionalLight){let v=i.directional[l];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),l++}else if(y.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Pp(n){let e=new h_(n),t=[],i=[];function s(h){u.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function f_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Pp(n),e.set(s,[a])):r>=o.length?(a=new Pp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function m_(n,e,t){let i=new ta,s=new Re,r=new Re,o=new Mt,a=new na({depthPacking:pf}),c=new Dh,u={},h=t.maxTextureSize,l={[Ls]:Nn,[Nn]:Ls,[Qt]:Qt},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:d_,fragmentShader:p_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new st;p.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let g=this.type;this.render=function(M,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let T=n.getRenderTarget(),E=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ps),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Y=g!==cs&&this.type===cs,Z=g===cs&&this.type!==cs;for(let z=0,U=M.length;z<U;z++){let X=M[z],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let O=B.getFrameExtents();if(s.multiply(O),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,B.mapSize.y=r.y)),B.map===null||Y===!0||Z===!0){let N=this.type!==cs?{minFilter:oi,magFilter:oi}:{};B.map!==null&&B.map.dispose(),B.map=new Wn(s.x,s.y,N),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let S=B.getViewportCount();for(let N=0;N<S;N++){let P=B.getViewport(N);o.set(r.x*P.x,r.y*P.y,r.x*P.z,r.y*P.w),H.viewport(o),B.updateMatrices(X,N),i=B.getFrustum(),v(R,D,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===cs&&_(B,D),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(T,E,I)};function _(M,R){let D=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Wn(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(R,null,D,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(R,null,D,d,x,null)}function y(M,R,D,T){let E=null,I=D.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)E=I;else if(E=D.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=E.uuid,Y=R.uuid,Z=u[H];Z===void 0&&(Z={},u[H]=Z);let z=Z[Y];z===void 0&&(z=E.clone(),Z[Y]=z,R.addEventListener("dispose",b)),E=z}if(E.visible=R.visible,E.wireframe=R.wireframe,T===cs?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:l[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,D.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let H=n.properties.get(E);H.light=D}return E}function v(M,R,D,T,E){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===cs)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,M.matrixWorld);let Y=e.update(M),Z=M.material;if(Array.isArray(Z)){let z=Y.groups;for(let U=0,X=z.length;U<X;U++){let B=z[U],O=Z[B.materialIndex];if(O&&O.visible){let S=y(M,O,T,E);M.onBeforeShadow(n,M,R,D,Y,S,B),n.renderBufferDirect(D,null,Y,S,M,B),M.onAfterShadow(n,M,R,D,Y,S,B)}}}else if(Z.visible){let z=y(M,Z,T,E);M.onBeforeShadow(n,M,R,D,Y,z,null),n.renderBufferDirect(D,null,Y,z,M,null),M.onAfterShadow(n,M,R,D,Y,z,null)}}let H=M.children;for(let Y=0,Z=H.length;Y<Z;Y++)v(H[Y],R,D,T,E)}function b(M){M.target.removeEventListener("dispose",b);for(let D in u){let T=u[D],E=M.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function x_(n,e){function t(){let j=!1,Te=new Mt,ge=null,Ee=new Mt(0,0,0,0);return{setMask:function(Ie){ge!==Ie&&!j&&(n.colorMask(Ie,Ie,Ie,Ie),ge=Ie)},setLocked:function(Ie){j=Ie},setClear:function(Ie,Ue,ht,Kt,Ln){Ln===!0&&(Ie*=Kt,Ue*=Kt,ht*=Kt),Te.set(Ie,Ue,ht,Kt),Ee.equals(Te)===!1&&(n.clearColor(Ie,Ue,ht,Kt),Ee.copy(Te))},reset:function(){j=!1,ge=null,Ee.set(-1,0,0,0)}}}function i(){let j=!1,Te=!1,ge=null,Ee=null,Ie=null;return{setReversed:function(Ue){if(Te!==Ue){let ht=e.get("EXT_clip_control");Te?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT);let Kt=Ie;Ie=null,this.setClear(Kt)}Te=Ue},getReversed:function(){return Te},setTest:function(Ue){Ue?$(n.DEPTH_TEST):ae(n.DEPTH_TEST)},setMask:function(Ue){ge!==Ue&&!j&&(n.depthMask(Ue),ge=Ue)},setFunc:function(Ue){if(Te&&(Ue=g_[Ue]),Ee!==Ue){switch(Ue){case Bu:n.depthFunc(n.NEVER);break;case Ou:n.depthFunc(n.ALWAYS);break;case Hu:n.depthFunc(n.LESS);break;case to:n.depthFunc(n.LEQUAL);break;case ku:n.depthFunc(n.EQUAL);break;case Vu:n.depthFunc(n.GEQUAL);break;case Gu:n.depthFunc(n.GREATER);break;case Wu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=Ue}},setLocked:function(Ue){j=Ue},setClear:function(Ue){Ie!==Ue&&(Te&&(Ue=1-Ue),n.clearDepth(Ue),Ie=Ue)},reset:function(){j=!1,ge=null,Ee=null,Ie=null,Te=!1}}}function s(){let j=!1,Te=null,ge=null,Ee=null,Ie=null,Ue=null,ht=null,Kt=null,Ln=null;return{setTest:function(Pt){j||(Pt?$(n.STENCIL_TEST):ae(n.STENCIL_TEST))},setMask:function(Pt){Te!==Pt&&!j&&(n.stencilMask(Pt),Te=Pt)},setFunc:function(Pt,wi,ts){(ge!==Pt||Ee!==wi||Ie!==ts)&&(n.stencilFunc(Pt,wi,ts),ge=Pt,Ee=wi,Ie=ts)},setOp:function(Pt,wi,ts){(Ue!==Pt||ht!==wi||Kt!==ts)&&(n.stencilOp(Pt,wi,ts),Ue=Pt,ht=wi,Kt=ts)},setLocked:function(Pt){j=Pt},setClear:function(Pt){Ln!==Pt&&(n.clearStencil(Pt),Ln=Pt)},reset:function(){j=!1,Te=null,ge=null,Ee=null,Ie=null,Ue=null,ht=null,Kt=null,Ln=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,u=new WeakMap,h={},l={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,_=null,y=null,v=null,b=null,M=null,R=new Ke(0,0,0),D=0,T=!1,E=null,I=null,H=null,Y=null,Z=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=X>=2);let O=null,S={},N=n.getParameter(n.SCISSOR_BOX),P=n.getParameter(n.VIEWPORT),ee=new Mt().fromArray(N),k=new Mt().fromArray(P);function Q(j,Te,ge,Ee){let Ie=new Uint8Array(4),Ue=n.createTexture();n.bindTexture(j,Ue),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ht=0;ht<ge;ht++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,Ie):n.texImage2D(Te+ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ie);return Ue}let G={};G[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(to),F(!1),J(Dd),$(n.CULL_FACE),C(Ps);function $(j){h[j]!==!0&&(n.enable(j),h[j]=!0)}function ae(j){h[j]!==!1&&(n.disable(j),h[j]=!1)}function q(j,Te){return l[j]!==Te?(n.bindFramebuffer(j,Te),l[j]=Te,j===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=Te),j===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function se(j,Te){let ge=d,Ee=!1;if(j){ge=f.get(Te),ge===void 0&&(ge=[],f.set(Te,ge));let Ie=j.textures;if(ge.length!==Ie.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let Ue=0,ht=Ie.length;Ue<ht;Ue++)ge[Ue]=n.COLOR_ATTACHMENT0+Ue;ge.length=Ie.length,Ee=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(ge)}function le(j){return p!==j?(n.useProgram(j),p=j,!0):!1}let ie={[or]:n.FUNC_ADD,[qg]:n.FUNC_SUBTRACT,[Xg]:n.FUNC_REVERSE_SUBTRACT};ie[Yg]=n.MIN,ie[$g]=n.MAX;let K={[Zg]:n.ZERO,[Jg]:n.ONE,[jg]:n.SRC_COLOR,[zu]:n.SRC_ALPHA,[i1]:n.SRC_ALPHA_SATURATE,[t1]:n.DST_COLOR,[Qg]:n.DST_ALPHA,[Kg]:n.ONE_MINUS_SRC_COLOR,[Fu]:n.ONE_MINUS_SRC_ALPHA,[n1]:n.ONE_MINUS_DST_COLOR,[e1]:n.ONE_MINUS_DST_ALPHA,[s1]:n.CONSTANT_COLOR,[r1]:n.ONE_MINUS_CONSTANT_COLOR,[o1]:n.CONSTANT_ALPHA,[a1]:n.ONE_MINUS_CONSTANT_ALPHA};function C(j,Te,ge,Ee,Ie,Ue,ht,Kt,Ln,Pt){if(j===Ps){x===!0&&(ae(n.BLEND),x=!1);return}if(x===!1&&($(n.BLEND),x=!0),j!==Wg){if(j!==m||Pt!==T){if((g!==or||v!==or)&&(n.blendEquation(n.FUNC_ADD),g=or,v=or),Pt)switch(j){case jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lr:n.blendFunc(n.ONE,n.ONE);break;case Ud:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ud:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}_=null,y=null,b=null,M=null,R.set(0,0,0),D=0,m=j,T=Pt}return}Ie=Ie||Te,Ue=Ue||ge,ht=ht||Ee,(Te!==g||Ie!==v)&&(n.blendEquationSeparate(ie[Te],ie[Ie]),g=Te,v=Ie),(ge!==_||Ee!==y||Ue!==b||ht!==M)&&(n.blendFuncSeparate(K[ge],K[Ee],K[Ue],K[ht]),_=ge,y=Ee,b=Ue,M=ht),(Kt.equals(R)===!1||Ln!==D)&&(n.blendColor(Kt.r,Kt.g,Kt.b,Ln),R.copy(Kt),D=Ln),m=j,T=!1}function pe(j,Te){j.side===Qt?ae(n.CULL_FACE):$(n.CULL_FACE);let ge=j.side===Nn;Te&&(ge=!ge),F(ge),j.blending===jr&&j.transparent===!1?C(Ps):C(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let Ee=j.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),fe(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function F(j){E!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),E=j)}function J(j){j!==Vg?($(n.CULL_FACE),j!==I&&(j===Dd?n.cullFace(n.BACK):j===Gg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ae(n.CULL_FACE),I=j}function ce(j){j!==H&&(U&&n.lineWidth(j),H=j)}function fe(j,Te,ge){j?($(n.POLYGON_OFFSET_FILL),(Y!==Te||Z!==ge)&&(n.polygonOffset(Te,ge),Y=Te,Z=ge)):ae(n.POLYGON_OFFSET_FILL)}function oe(j){j?$(n.SCISSOR_TEST):ae(n.SCISSOR_TEST)}function A(j){j===void 0&&(j=n.TEXTURE0+z-1),O!==j&&(n.activeTexture(j),O=j)}function w(j,Te,ge){ge===void 0&&(O===null?ge=n.TEXTURE0+z-1:ge=O);let Ee=S[ge];Ee===void 0&&(Ee={type:void 0,texture:void 0},S[ge]=Ee),(Ee.type!==j||Ee.texture!==Te)&&(O!==ge&&(n.activeTexture(ge),O=ge),n.bindTexture(j,Te||G[j]),Ee.type=j,Ee.texture=Te)}function te(){let j=S[O];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function re(){try{n.compressedTexImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function me(){try{n.compressedTexImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ne(){try{n.texSubImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function xe(){try{n.texSubImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _e(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Se(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Be(){try{n.texStorage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function be(){try{n.texStorage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ce(){try{n.texImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ze(){try{n.texImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function We(j){ee.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),ee.copy(j))}function He(j){k.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),k.copy(j))}function ct(j,Te){let ge=u.get(Te);ge===void 0&&(ge=new WeakMap,u.set(Te,ge));let Ee=ge.get(j);Ee===void 0&&(Ee=n.getUniformBlockIndex(Te,j.name),ge.set(j,Ee))}function it(j,Te){let Ee=u.get(Te).get(j);c.get(Te)!==Ee&&(n.uniformBlockBinding(Te,Ee,j.__bindingPointIndex),c.set(Te,Ee))}function Ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},O=null,S={},l={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,_=null,y=null,v=null,b=null,M=null,R=new Ke(0,0,0),D=0,T=!1,E=null,I=null,H=null,Y=null,Z=null,ee.set(0,0,n.canvas.width,n.canvas.height),k.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:ae,bindFramebuffer:q,drawBuffers:se,useProgram:le,setBlending:C,setMaterial:pe,setFlipSided:F,setCullFace:J,setLineWidth:ce,setPolygonOffset:fe,setScissorTest:oe,activeTexture:A,bindTexture:w,unbindTexture:te,compressedTexImage2D:re,compressedTexImage3D:me,texImage2D:Ce,texImage3D:ze,updateUBOMapping:ct,uniformBlockBinding:it,texStorage2D:Be,texStorage3D:be,texSubImage2D:ne,texSubImage3D:xe,compressedTexSubImage2D:_e,compressedTexSubImage3D:Se,scissor:We,viewport:He,reset:Ut}}function Ip(n,e,t,i){let s=v_(i);switch(t){case jp:return n*e;case Qp:return n*e;case em:return n*e*2;case gr:return n*e/s.components*s.byteLength;case hf:return n*e/s.components*s.byteLength;case tm:return n*e*2/s.components*s.byteLength;case ff:return n*e*2/s.components*s.byteLength;case Kp:return n*e*3/s.components*s.byteLength;case ri:return n*e*4/s.components*s.byteLength;case df:return n*e*4/s.components*s.byteLength;case Ec:case wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tc:case Sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zu:case ju:return Math.max(n,16)*Math.max(e,8)/4;case $u:case Ju:return Math.max(n,8)*Math.max(e,8)/2;case Ku:case Qu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ih:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ah:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ch:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ph:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ac:case mh:case gh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case nm:case xh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case vh:case yh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function v_(n){switch(n){case Pi:case $p:return{byteLength:1,components:1};case Ko:case Zp:case li:return{byteLength:2,components:1};case lf:case uf:return{byteLength:2,components:4};case ds:case cf:case qi:return{byteLength:4,components:1};case Jp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function y_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Re,h=new WeakMap,l,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,w){return d?new OffscreenCanvas(A,w):Qo("canvas")}function x(A,w,te){let re=1,me=oe(A);if((me.width>te||me.height>te)&&(re=te/Math.max(me.width,me.height)),re<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ne=Math.floor(re*me.width),xe=Math.floor(re*me.height);l===void 0&&(l=p(ne,xe));let _e=w?p(ne,xe):l;return _e.width=ne,_e.height=xe,_e.getContext("2d").drawImage(A,0,0,ne,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ne+"x"+xe+")."),_e}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),A;return A}function m(A){return A.generateMipmaps}function g(A){n.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(A,w,te,re,me=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ne=w;if(w===n.RED&&(te===n.FLOAT&&(ne=n.R32F),te===n.HALF_FLOAT&&(ne=n.R16F),te===n.UNSIGNED_BYTE&&(ne=n.R8)),w===n.RED_INTEGER&&(te===n.UNSIGNED_BYTE&&(ne=n.R8UI),te===n.UNSIGNED_SHORT&&(ne=n.R16UI),te===n.UNSIGNED_INT&&(ne=n.R32UI),te===n.BYTE&&(ne=n.R8I),te===n.SHORT&&(ne=n.R16I),te===n.INT&&(ne=n.R32I)),w===n.RG&&(te===n.FLOAT&&(ne=n.RG32F),te===n.HALF_FLOAT&&(ne=n.RG16F),te===n.UNSIGNED_BYTE&&(ne=n.RG8)),w===n.RG_INTEGER&&(te===n.UNSIGNED_BYTE&&(ne=n.RG8UI),te===n.UNSIGNED_SHORT&&(ne=n.RG16UI),te===n.UNSIGNED_INT&&(ne=n.RG32UI),te===n.BYTE&&(ne=n.RG8I),te===n.SHORT&&(ne=n.RG16I),te===n.INT&&(ne=n.RG32I)),w===n.RGB_INTEGER&&(te===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),te===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),te===n.UNSIGNED_INT&&(ne=n.RGB32UI),te===n.BYTE&&(ne=n.RGB8I),te===n.SHORT&&(ne=n.RGB16I),te===n.INT&&(ne=n.RGB32I)),w===n.RGBA_INTEGER&&(te===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),te===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),te===n.UNSIGNED_INT&&(ne=n.RGBA32UI),te===n.BYTE&&(ne=n.RGBA8I),te===n.SHORT&&(ne=n.RGBA16I),te===n.INT&&(ne=n.RGBA32I)),w===n.RGB&&te===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),w===n.RGBA){let xe=me?nl:xt.getTransfer(re);te===n.FLOAT&&(ne=n.RGBA32F),te===n.HALF_FLOAT&&(ne=n.RGBA16F),te===n.UNSIGNED_BYTE&&(ne=xe===Nt?n.SRGB8_ALPHA8:n.RGBA8),te===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),te===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(A,w){let te;return A?w===null||w===ds||w===so?te=n.DEPTH24_STENCIL8:w===qi?te=n.DEPTH32F_STENCIL8:w===Ko&&(te=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ds||w===so?te=n.DEPTH_COMPONENT24:w===qi?te=n.DEPTH_COMPONENT32F:w===Ko&&(te=n.DEPTH_COMPONENT16),te}function b(A,w){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==oi&&A.minFilter!==en?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function M(A){let w=A.target;w.removeEventListener("dispose",M),D(w),w.isVideoTexture&&h.delete(w)}function R(A){let w=A.target;w.removeEventListener("dispose",R),E(w)}function D(A){let w=i.get(A);if(w.__webglInit===void 0)return;let te=A.source,re=f.get(te);if(re){let me=re[w.__cacheKey];me.usedTimes--,me.usedTimes===0&&T(A),Object.keys(re).length===0&&f.delete(te)}i.remove(A)}function T(A){let w=i.get(A);n.deleteTexture(w.__webglTexture);let te=A.source,re=f.get(te);delete re[w.__cacheKey],o.memory.textures--}function E(A){let w=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let me=0;me<w.__webglFramebuffer[re].length;me++)n.deleteFramebuffer(w.__webglFramebuffer[re][me]);else n.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)n.deleteFramebuffer(w.__webglFramebuffer[re]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let te=A.textures;for(let re=0,me=te.length;re<me;re++){let ne=i.get(te[re]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(te[re])}i.remove(A)}let I=0;function H(){I=0}function Y(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function Z(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function z(A,w){let te=i.get(A);if(A.isVideoTexture&&ce(A),A.isRenderTargetTexture===!1&&A.version>0&&te.__version!==A.version){let re=A.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(te,A,w);return}}t.bindTexture(n.TEXTURE_2D,te.__webglTexture,n.TEXTURE0+w)}function U(A,w){let te=i.get(A);if(A.version>0&&te.__version!==A.version){k(te,A,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,te.__webglTexture,n.TEXTURE0+w)}function X(A,w){let te=i.get(A);if(A.version>0&&te.__version!==A.version){k(te,A,w);return}t.bindTexture(n.TEXTURE_3D,te.__webglTexture,n.TEXTURE0+w)}function B(A,w){let te=i.get(A);if(A.version>0&&te.__version!==A.version){Q(te,A,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture,n.TEXTURE0+w)}let O={[Ds]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[Yu]:n.MIRRORED_REPEAT},S={[oi]:n.NEAREST,[g1]:n.NEAREST_MIPMAP_NEAREST,[Ya]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[tu]:n.LINEAR_MIPMAP_NEAREST,[Jn]:n.LINEAR_MIPMAP_LINEAR},N={[y1]:n.NEVER,[T1]:n.ALWAYS,[_1]:n.LESS,[im]:n.LEQUAL,[M1]:n.EQUAL,[w1]:n.GEQUAL,[b1]:n.GREATER,[E1]:n.NOTEQUAL};function P(A,w){if(w.type===qi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===en||w.magFilter===tu||w.magFilter===Ya||w.magFilter===Jn||w.minFilter===en||w.minFilter===tu||w.minFilter===Ya||w.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,O[w.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,O[w.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,O[w.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,S[w.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,S[w.minFilter]),w.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,N[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===oi||w.minFilter!==Ya&&w.minFilter!==Jn||w.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ee(A,w){let te=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",M));let re=w.source,me=f.get(re);me===void 0&&(me={},f.set(re,me));let ne=Z(w);if(ne!==A.__cacheKey){me[ne]===void 0&&(me[ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,te=!0),me[ne].usedTimes++;let xe=me[A.__cacheKey];xe!==void 0&&(me[A.__cacheKey].usedTimes--,xe.usedTimes===0&&T(w)),A.__cacheKey=ne,A.__webglTexture=me[ne].texture}return te}function k(A,w,te){let re=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(re=n.TEXTURE_3D);let me=ee(A,w),ne=w.source;t.bindTexture(re,A.__webglTexture,n.TEXTURE0+te);let xe=i.get(ne);if(ne.version!==xe.__version||me===!0){t.activeTexture(n.TEXTURE0+te);let _e=xt.getPrimaries(xt.workingColorSpace),Se=w.colorSpace===Cs?null:xt.getPrimaries(w.colorSpace),Be=w.colorSpace===Cs||_e===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let be=x(w.image,!1,s.maxTextureSize);be=fe(w,be);let Ce=r.convert(w.format,w.colorSpace),ze=r.convert(w.type),We=y(w.internalFormat,Ce,ze,w.colorSpace,w.isVideoTexture);P(re,w);let He,ct=w.mipmaps,it=w.isVideoTexture!==!0,Ut=xe.__version===void 0||me===!0,j=ne.dataReady,Te=b(w,be);if(w.isDepthTexture)We=v(w.format===ro,w.type),Ut&&(it?t.texStorage2D(n.TEXTURE_2D,1,We,be.width,be.height):t.texImage2D(n.TEXTURE_2D,0,We,be.width,be.height,0,Ce,ze,null));else if(w.isDataTexture)if(ct.length>0){it&&Ut&&t.texStorage2D(n.TEXTURE_2D,Te,We,ct[0].width,ct[0].height);for(let ge=0,Ee=ct.length;ge<Ee;ge++)He=ct[ge],it?j&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,He.width,He.height,Ce,ze,He.data):t.texImage2D(n.TEXTURE_2D,ge,We,He.width,He.height,0,Ce,ze,He.data);w.generateMipmaps=!1}else it?(Ut&&t.texStorage2D(n.TEXTURE_2D,Te,We,be.width,be.height),j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be.width,be.height,Ce,ze,be.data)):t.texImage2D(n.TEXTURE_2D,0,We,be.width,be.height,0,Ce,ze,be.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){it&&Ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,We,ct[0].width,ct[0].height,be.depth);for(let ge=0,Ee=ct.length;ge<Ee;ge++)if(He=ct[ge],w.format!==ri)if(Ce!==null)if(it){if(j)if(w.layerUpdates.size>0){let Ie=Ip(He.width,He.height,w.format,w.type);for(let Ue of w.layerUpdates){let ht=He.data.subarray(Ue*Ie/He.data.BYTES_PER_ELEMENT,(Ue+1)*Ie/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,Ue,He.width,He.height,1,Ce,ht)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,He.width,He.height,be.depth,Ce,He.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,We,He.width,He.height,be.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?j&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,He.width,He.height,be.depth,Ce,ze,He.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,We,He.width,He.height,be.depth,0,Ce,ze,He.data)}else{it&&Ut&&t.texStorage2D(n.TEXTURE_2D,Te,We,ct[0].width,ct[0].height);for(let ge=0,Ee=ct.length;ge<Ee;ge++)He=ct[ge],w.format!==ri?Ce!==null?it?j&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,He.width,He.height,Ce,He.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,We,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?j&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,He.width,He.height,Ce,ze,He.data):t.texImage2D(n.TEXTURE_2D,ge,We,He.width,He.height,0,Ce,ze,He.data)}else if(w.isDataArrayTexture)if(it){if(Ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,We,be.width,be.height,be.depth),j)if(w.layerUpdates.size>0){let ge=Ip(be.width,be.height,w.format,w.type);for(let Ee of w.layerUpdates){let Ie=be.data.subarray(Ee*ge/be.data.BYTES_PER_ELEMENT,(Ee+1)*ge/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ee,be.width,be.height,1,Ce,ze,Ie)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ce,ze,be.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,We,be.width,be.height,be.depth,0,Ce,ze,be.data);else if(w.isData3DTexture)it?(Ut&&t.texStorage3D(n.TEXTURE_3D,Te,We,be.width,be.height,be.depth),j&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ce,ze,be.data)):t.texImage3D(n.TEXTURE_3D,0,We,be.width,be.height,be.depth,0,Ce,ze,be.data);else if(w.isFramebufferTexture){if(Ut)if(it)t.texStorage2D(n.TEXTURE_2D,Te,We,be.width,be.height);else{let ge=be.width,Ee=be.height;for(let Ie=0;Ie<Te;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,We,ge,Ee,0,Ce,ze,null),ge>>=1,Ee>>=1}}else if(ct.length>0){if(it&&Ut){let ge=oe(ct[0]);t.texStorage2D(n.TEXTURE_2D,Te,We,ge.width,ge.height)}for(let ge=0,Ee=ct.length;ge<Ee;ge++)He=ct[ge],it?j&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Ce,ze,He):t.texImage2D(n.TEXTURE_2D,ge,We,Ce,ze,He);w.generateMipmaps=!1}else if(it){if(Ut){let ge=oe(be);t.texStorage2D(n.TEXTURE_2D,Te,We,ge.width,ge.height)}j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,ze,be)}else t.texImage2D(n.TEXTURE_2D,0,We,Ce,ze,be);m(w)&&g(re),xe.__version=ne.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Q(A,w,te){if(w.image.length!==6)return;let re=ee(A,w),me=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+te);let ne=i.get(me);if(me.version!==ne.__version||re===!0){t.activeTexture(n.TEXTURE0+te);let xe=xt.getPrimaries(xt.workingColorSpace),_e=w.colorSpace===Cs?null:xt.getPrimaries(w.colorSpace),Se=w.colorSpace===Cs||xe===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Be=w.isCompressedTexture||w.image[0].isCompressedTexture,be=w.image[0]&&w.image[0].isDataTexture,Ce=[];for(let Ee=0;Ee<6;Ee++)!Be&&!be?Ce[Ee]=x(w.image[Ee],!0,s.maxCubemapSize):Ce[Ee]=be?w.image[Ee].image:w.image[Ee],Ce[Ee]=fe(w,Ce[Ee]);let ze=Ce[0],We=r.convert(w.format,w.colorSpace),He=r.convert(w.type),ct=y(w.internalFormat,We,He,w.colorSpace),it=w.isVideoTexture!==!0,Ut=ne.__version===void 0||re===!0,j=me.dataReady,Te=b(w,ze);P(n.TEXTURE_CUBE_MAP,w);let ge;if(Be){it&&Ut&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,ct,ze.width,ze.height);for(let Ee=0;Ee<6;Ee++){ge=Ce[Ee].mipmaps;for(let Ie=0;Ie<ge.length;Ie++){let Ue=ge[Ie];w.format!==ri?We!==null?it?j&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie,0,0,Ue.width,Ue.height,We,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie,ct,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie,0,0,Ue.width,Ue.height,We,He,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie,ct,Ue.width,Ue.height,0,We,He,Ue.data)}}}else{if(ge=w.mipmaps,it&&Ut){ge.length>0&&Te++;let Ee=oe(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,ct,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(be){it?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Ce[Ee].width,Ce[Ee].height,We,He,Ce[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ct,Ce[Ee].width,Ce[Ee].height,0,We,He,Ce[Ee].data);for(let Ie=0;Ie<ge.length;Ie++){let ht=ge[Ie].image[Ee].image;it?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie+1,0,0,ht.width,ht.height,We,He,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie+1,ct,ht.width,ht.height,0,We,He,ht.data)}}else{it?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,We,He,Ce[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ct,We,He,Ce[Ee]);for(let Ie=0;Ie<ge.length;Ie++){let Ue=ge[Ie];it?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie+1,0,0,We,He,Ue.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie+1,ct,We,He,Ue.image[Ee])}}}m(w)&&g(n.TEXTURE_CUBE_MAP),ne.__version=me.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function G(A,w,te,re,me,ne){let xe=r.convert(te.format,te.colorSpace),_e=r.convert(te.type),Se=y(te.internalFormat,xe,_e,te.colorSpace),Be=i.get(w),be=i.get(te);if(be.__renderTarget=w,!Be.__hasExternalTextures){let Ce=Math.max(1,w.width>>ne),ze=Math.max(1,w.height>>ne);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,ne,Se,Ce,ze,w.depth,0,xe,_e,null):t.texImage2D(me,ne,Se,Ce,ze,0,xe,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),J(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,me,be.__webglTexture,0,F(w)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,me,be.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $(A,w,te){if(n.bindRenderbuffer(n.RENDERBUFFER,A),w.depthBuffer){let re=w.depthTexture,me=re&&re.isDepthTexture?re.type:null,ne=v(w.stencilBuffer,me),xe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=F(w);J(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,ne,w.width,w.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,ne,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ne,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,A)}else{let re=w.textures;for(let me=0;me<re.length;me++){let ne=re[me],xe=r.convert(ne.format,ne.colorSpace),_e=r.convert(ne.type),Se=y(ne.internalFormat,xe,_e,ne.colorSpace),Be=F(w);te&&J(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Se,w.width,w.height):J(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,Se,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Se,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ae(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=i.get(w.depthTexture);re.__renderTarget=w,(!re.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);let me=re.__webglTexture,ne=F(w);if(w.depthTexture.format===Kr)J(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0);else if(w.depthTexture.format===ro)J(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function q(A){let w=i.get(A),te=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let re=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),re){let me=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,re.removeEventListener("dispose",me)};re.addEventListener("dispose",me),w.__depthDisposeCallback=me}w.__boundDepthTexture=re}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");ae(w.__webglFramebuffer,A)}else if(te){w.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[re]),w.__webglDepthbuffer[re]===void 0)w.__webglDepthbuffer[re]=n.createRenderbuffer(),$(w.__webglDepthbuffer[re],A,!1);else{let me=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=w.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),$(w.__webglDepthbuffer,A,!1);else{let re=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(A,w,te){let re=i.get(A);w!==void 0&&G(re.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),te!==void 0&&q(A)}function le(A){let w=A.texture,te=i.get(A),re=i.get(w);A.addEventListener("dispose",R);let me=A.textures,ne=A.isWebGLCubeRenderTarget===!0,xe=me.length>1;if(xe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=w.version,o.memory.textures++),ne){te.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0){te.__webglFramebuffer[_e]=[];for(let Se=0;Se<w.mipmaps.length;Se++)te.__webglFramebuffer[_e][Se]=n.createFramebuffer()}else te.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){te.__webglFramebuffer=[];for(let _e=0;_e<w.mipmaps.length;_e++)te.__webglFramebuffer[_e]=n.createFramebuffer()}else te.__webglFramebuffer=n.createFramebuffer();if(xe)for(let _e=0,Se=me.length;_e<Se;_e++){let Be=i.get(me[_e]);Be.__webglTexture===void 0&&(Be.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&J(A)===!1){te.__webglMultisampledFramebuffer=n.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let _e=0;_e<me.length;_e++){let Se=me[_e];te.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,te.__webglColorRenderbuffer[_e]);let Be=r.convert(Se.format,Se.colorSpace),be=r.convert(Se.type),Ce=y(Se.internalFormat,Be,be,Se.colorSpace,A.isXRRenderTarget===!0),ze=F(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Ce,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,te.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(te.__webglDepthRenderbuffer=n.createRenderbuffer(),$(te.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),P(n.TEXTURE_CUBE_MAP,w);for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)G(te.__webglFramebuffer[_e][Se],A,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Se);else G(te.__webglFramebuffer[_e],A,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(w)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let _e=0,Se=me.length;_e<Se;_e++){let Be=me[_e],be=i.get(Be);t.bindTexture(n.TEXTURE_2D,be.__webglTexture),P(n.TEXTURE_2D,Be),G(te.__webglFramebuffer,A,Be,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,0),m(Be)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_e=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,re.__webglTexture),P(_e,w),w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)G(te.__webglFramebuffer[Se],A,w,n.COLOR_ATTACHMENT0,_e,Se);else G(te.__webglFramebuffer,A,w,n.COLOR_ATTACHMENT0,_e,0);m(w)&&g(_e),t.unbindTexture()}A.depthBuffer&&q(A)}function ie(A){let w=A.textures;for(let te=0,re=w.length;te<re;te++){let me=w[te];if(m(me)){let ne=_(A),xe=i.get(me).__webglTexture;t.bindTexture(ne,xe),g(ne),t.unbindTexture()}}}let K=[],C=[];function pe(A){if(A.samples>0){if(J(A)===!1){let w=A.textures,te=A.width,re=A.height,me=n.COLOR_BUFFER_BIT,ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(A),_e=w.length>1;if(_e)for(let Se=0;Se<w.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Se=0;Se<w.length;Se++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),_e){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Se]);let Be=i.get(w[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Be,0)}n.blitFramebuffer(0,0,te,re,0,0,te,re,me,n.NEAREST),c===!0&&(K.length=0,C.length=0,K.push(n.COLOR_ATTACHMENT0+Se),A.depthBuffer&&A.resolveDepthBuffer===!1&&(K.push(ne),C.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let Se=0;Se<w.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Se]);let Be=i.get(w[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,Be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let w=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function F(A){return Math.min(s.maxSamples,A.samples)}function J(A){let w=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ce(A){let w=o.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function fe(A,w){let te=A.colorSpace,re=A.format,me=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||te!==po&&te!==Cs&&(xt.getTransfer(te)===Nt?(re!==ri||me!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),w}function oe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=Y,this.resetTextureUnits=H,this.setTexture2D=z,this.setTexture2DArray=U,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=se,this.setupRenderTarget=le,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=G,this.useMultisampledRTT=J}function __(n,e){function t(i,s=Cs){let r,o=xt.getTransfer(s);if(i===Pi)return n.UNSIGNED_BYTE;if(i===lf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$p)return n.BYTE;if(i===Zp)return n.SHORT;if(i===Ko)return n.UNSIGNED_SHORT;if(i===cf)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===qi)return n.FLOAT;if(i===li)return n.HALF_FLOAT;if(i===jp)return n.ALPHA;if(i===Kp)return n.RGB;if(i===ri)return n.RGBA;if(i===Qp)return n.LUMINANCE;if(i===em)return n.LUMINANCE_ALPHA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===ro)return n.DEPTH_STENCIL;if(i===gr)return n.RED;if(i===hf)return n.RED_INTEGER;if(i===tm)return n.RG;if(i===ff)return n.RG_INTEGER;if(i===df)return n.RGBA_INTEGER;if(i===Ec||i===wc||i===Tc||i===Sc)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ec)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ec)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$u||i===Zu||i===Ju||i===ju)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$u)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ju)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ju)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ku||i===Qu||i===eh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ku||i===Qu)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===eh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===th||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===ch||i===lh||i===uh||i===hh||i===fh||i===dh||i===ph)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===th)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ih)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ah)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ch)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ph)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ac||i===mh||i===gh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ac)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nm||i===xh||i===vh||i===yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===so?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function T_(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,am(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,y,v){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),l(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,_,y):g.isSpriteMaterial?u(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,sr.copy(v),sr.x*=-1,sr.y*=-1,sr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),m.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(sr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function l(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function S_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function u(_,y){let v=s[_.id];v===void 0&&(p(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));let b=y.program;i.updateUBOMapping(_,b);let M=e.render.frame;r[_.id]!==M&&(f(_),r[_.id]=M)}function h(_){let y=l();_.__bindingPointIndex=y;let v=n.createBuffer(),b=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function l(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=s[_.id],v=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,R=v.length;M<R;M++){let D=Array.isArray(v[M])?v[M]:[v[M]];for(let T=0,E=D.length;T<E;T++){let I=D[T];if(d(I,M,T,b)===!0){let H=I.__offset,Y=Array.isArray(I.value)?I.value:[I.value],Z=0;for(let z=0;z<Y.length;z++){let U=Y[z],X=x(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,H+Z,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):(U.toArray(I.__data,Z),Z+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,v,b){let M=_.value,R=y+"_"+v;if(b[R]===void 0)return typeof M=="number"||typeof M=="boolean"?b[R]=M:b[R]=M.clone(),!0;{let D=b[R];if(typeof M=="number"||typeof M=="boolean"){if(D!==M)return b[R]=M,!0}else if(D.equals(M)===!1)return D.copy(M),!0}return!1}function p(_){let y=_.uniforms,v=0,b=16;for(let R=0,D=y.length;R<D;R++){let T=Array.isArray(y[R])?y[R]:[y[R]];for(let E=0,I=T.length;E<I;E++){let H=T[E],Y=Array.isArray(H.value)?H.value:[H.value];for(let Z=0,z=Y.length;Z<z;Z++){let U=Y[Z],X=x(U),B=v%b,O=B%X.boundary,S=B+O;v+=O,S!==0&&b-S<X.storage&&(v+=b-S),H.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=X.storage}}}let M=v%b;return M>0&&(v+=b-M),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:u,dispose:g}}function gc(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(Bc.fromBufferAttribute(o,s),Oc.fromBufferAttribute(o,r),t.distanceSqToSegment(Bc,Oc,Iu,Np)>i)return;Iu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Iu);if(!(c<e.near||c>e.far))return{distance:c,point:Np.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}function Op(n,e,t,i,s,r,o){let a=Oh.distanceSqToPoint(n);if(a<t){let c=new W;Oh.closestPointToPoint(n,c),c.applyMatrix4(i);let u=s.ray.origin.distanceTo(c);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function xf(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,u){s(o,a,u*(a-r),u*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,u,h,l){let f=(o-r)/u-(a-r)/(u+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+l)+(c-a)/l;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}function Hp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function R_(n,e){let t=1-n;return t*t*e}function C_(n,e){return 2*(1-n)*n*e}function P_(n,e){return n*n*e}function Jo(n,e,t,i){return R_(n,e)+C_(n,t)+P_(n,i)}function I_(n,e){let t=1-n;return t*t*t*e}function L_(n,e){let t=1-n;return 3*t*t*n*e}function D_(n,e){return 3*(1-n)*n*n*e}function U_(n,e){return n*n*n*e}function jo(n,e,t,i,s){return I_(n,e)+L_(n,t)+D_(n,i)+U_(n,s)}function dm(n,e,t,i,s){let r,o;if(s===j_(n,e,t,i)>0)for(r=e;r<t;r+=i)o=kp(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=kp(r,n[r],n[r+1],o);return o&&sl(o,o.next)&&(la(o),o=o.next),o}function dr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(sl(t,t.next)||$t(t.prev,t,t.next)===0)){if(la(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function aa(n,e,t,i,s,r,o){if(!n)return;!o&&r&&q_(n,i,s,r);let a=n,c,u;for(;n.prev!==n.next;){if(c=n.prev,u=n.next,r?F_(n,i,s,r):z_(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(u.i/t|0),la(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=B_(dr(n),e,t),aa(n,e,t,i,s,r,2)):o===2&&O_(n,e,t,i,s,r):aa(dr(n),e,t,i,s,r,1);break}}}function z_(n){let e=n.prev,t=n,i=n.next;if($t(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,u=i.y,h=s<r?s<o?s:o:r<o?r:o,l=a<c?a<u?a:u:c<u?c:u,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>u?a:u:c>u?c:u,p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=l&&p.y<=d&&Jr(s,a,r,c,o,u,p.x,p.y)&&$t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function F_(n,e,t,i){let s=n.prev,r=n,o=n.next;if($t(s,r,o)>=0)return!1;let a=s.x,c=r.x,u=o.x,h=s.y,l=r.y,f=o.y,d=a<c?a<u?a:u:c<u?c:u,p=h<l?h<f?h:f:l<f?l:f,x=a>c?a>u?a:u:c>u?c:u,m=h>l?h>f?h:f:l>f?l:f,g=Wh(d,p,e,t,i),_=Wh(x,m,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=g&&v&&v.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Jr(a,h,c,l,u,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Jr(a,h,c,l,u,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Jr(a,h,c,l,u,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Jr(a,h,c,l,u,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function B_(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!sl(s,r)&&pm(s,i,i.next,r)&&ca(s,r)&&ca(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),la(i),la(i.next),i=n=r),i=i.next}while(i!==n);return dr(i)}function O_(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$_(o,a)){let c=mm(o,a);o=dr(o,o.next),c=dr(c,c.next),aa(o,e,t,i,s,r,0),aa(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function H_(n,e,t,i){let s=[],r,o,a,c,u;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,u=dm(n,a,c,i,!1),u===u.next&&(u.steiner=!0),s.push(Y_(u));for(s.sort(k_),r=0;r<s.length;r++)t=V_(s[r],t);return t}function k_(n,e){return n.x-e.x}function V_(n,e){let t=G_(n,e);if(!t)return e;let i=mm(t,n);return dr(i,i.next),dr(t,t.next)}function G_(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,u=s.y,h=1/0,l;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Jr(o<u?r:i,o,c,u,o<u?i:r,o,t.x,t.y)&&(l=Math.abs(o-t.y)/(r-t.x),ca(t,n)&&(l<h||l===h&&(t.x>s.x||t.x===s.x&&W_(s,t)))&&(s=t,h=l)),t=t.next;while(t!==a);return s}function W_(n,e){return $t(n.prev,n,e.prev)<0&&$t(e.next,n,n.next)<0}function q_(n,e,t,i){let s=n;do s.z===0&&(s.z=Wh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,X_(s)}function X_(n){let e,t,i,s,r,o,a,c,u=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<u&&(a++,i=i.nextZ,!!i);e++);for(c=u;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,u*=2}while(o>1);return n}function Wh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Y_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Jr(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function $_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Z_(n,e)&&(ca(n,e)&&ca(e,n)&&J_(n,e)&&($t(n.prev,n,e.prev)||$t(n,e.prev,e))||sl(n,e)&&$t(n.prev,n,n.next)>0&&$t(e.prev,e,e.next)>0)}function $t(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function sl(n,e){return n.x===e.x&&n.y===e.y}function pm(n,e,t,i){let s=Mc($t(n,e,t)),r=Mc($t(n,e,i)),o=Mc($t(t,i,n)),a=Mc($t(t,i,e));return!!(s!==r&&o!==a||s===0&&_c(n,t,e)||r===0&&_c(n,i,e)||o===0&&_c(t,n,i)||a===0&&_c(t,e,i))}function _c(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Mc(n){return n>0?1:n<0?-1:0}function Z_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&pm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ca(n,e){return $t(n.prev,n,n.next)<0?$t(n,e,n.next)>=0&&$t(n,n.prev,e)>=0:$t(n,e,n.prev)<0||$t(n,n.next,e)<0}function J_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function mm(n,e){let t=new qh(n.i,n.x,n.y),i=new qh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function kp(n,e,t,i){let s=new qh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function la(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function j_(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function Vp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Gp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function Q_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function bc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function eM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Vg,Dd,Gg,fa,rf,cs,Ls,Nn,Qt,Ps,jr,lr,Ud,Nd,Wg,or,qg,Xg,Yg,$g,Zg,Jg,jg,Kg,zu,Fu,Qg,e1,t1,n1,i1,s1,r1,o1,a1,Bu,Ou,Hu,to,ku,Vu,Gu,Wu,of,c1,l1,Is,u1,h1,f1,af,d1,p1,m1,Yp,no,io,qu,Xu,tl,Ds,us,Yu,oi,g1,Ya,en,tu,Jn,Pi,$p,Zp,Ko,cf,ds,qi,li,lf,uf,so,Jp,jp,Kp,ri,Qp,em,Kr,ro,gr,hf,tm,ff,df,Ec,wc,Tc,Sc,$u,Zu,Ju,ju,Ku,Qu,eh,th,nh,ih,sh,rh,oh,ah,ch,lh,uh,hh,fh,dh,ph,Ac,mh,gh,nm,xh,vh,yh,Rc,_h,nu,zd,Fd,Bd,x1,pf,mf,v1,Cs,_t,po,nl,Nt,Ur,Od,y1,_1,M1,im,b1,E1,w1,T1,Hd,kd,hs,Cc,Us,Dn,iu,Mh,Re,dt,ru,Vd,xt,Gd,Wd,qd,Xd,Yd,Nr,bh,I1,Pc,L1,Tn,Mt,Eh,Wn,oo,wh,tn,W,au,$d,Ii,is,Si,$a,zr,Fr,Br,Es,ws,Qs,Ho,Za,Ja,er,D1,ko,lu,Li,ss,uu,ja,Ts,hu,Ka,fu,ea,tt,Or,Ai,U1,N1,Ss,Qa,ii,Zd,Jd,on,Ic,z1,jd,Hr,rs,ec,Vo,F1,B1,Kd,Qd,ep,tp,O1,kr,du,Sn,Ri,os,pu,as,Vr,Gr,np,mu,gu,xu,vu,yu,_u,ar,rm,As,tc,Ke,Un,H1,Xi,jn,ls,om,un,nc,It,Lc,Dc,Oe,W1,mi,bu,Wr,si,Go,Mn,st,ip,tr,ic,sp,sc,rc,oc,Eu,ac,rp,cc,je,vt,Y1,$1,Z1,mn,Uc,Rs,op,ap,wn,qr,Xr,Th,Nc,Sh,wu,J1,j1,Ci,nr,uc,ta,An,Q1,ex,tx,nx,ix,sx,rx,ox,ax,cx,lx,ux,hx,fx,dx,px,mx,gx,xx,vx,yx,_x,Mx,bx,Ex,wx,Tx,Sx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Ux,Nx,zx,Fx,Bx,Ox,Hx,kx,Vx,Gx,Wx,qx,Xx,Yx,$x,Zx,Jx,jx,Kx,Qx,ev,tv,nv,iv,sv,rv,ov,av,cv,lv,uv,hv,fv,dv,pv,mv,gv,xv,vv,yv,_v,Mv,bv,Ev,wv,Tv,Sv,Av,Rv,Cv,Pv,Iv,Lv,Dv,Uv,Nv,zv,Fv,Bv,Ov,Hv,kv,Vv,Gv,Wv,qv,Xv,Yv,$v,Zv,Jv,jv,Kv,Qv,e2,t2,n2,i2,s2,r2,o2,a2,c2,l2,u2,h2,f2,d2,p2,m2,g2,x2,v2,y2,_2,M2,b2,E2,w2,T2,S2,A2,R2,C2,P2,I2,pt,Ne,Wi,hc,ir,L2,Ns,Zr,cp,cr,Tu,lp,Su,Au,Ru,Cu,rr,Yr,up,co,lo,lm,pp,um,hm,fm,mp,gp,xp,vp,yp,Ah,Rh,Ch,Pu,eo,Ny,zy,bp,dc,qy,Xy,$y,n_,Ih,Lh,l_,na,Dh,d_,p_,g_,Uh,Rt,M_,Zo,b_,E_,Nh,zh,sr,w_,zc,Fc,zs,ai,Di,$r,Lp,pc,Dp,A_,Wo,qo,Rn,ia,Bc,Oc,Up,Xo,mc,Iu,Np,Fh,zp,Fp,uo,Bh,Bp,Oh,xc,vc,sa,ci,xi,ra,Hh,yc,Lu,Du,Uu,oa,Hc,kh,kc,Vh,Vc,Gc,Wc,qc,Gh,ur,hr,Ot,Yt,fr,Xc,vi,N_,gi,Ui,K_,an,Yc,$c,zn,nn,Zc,ua,yi,ho,Xh,Yh,$h,Ni,pr,Zh,Jh,jh,Jc,mr,Kh,Wp,Qh,tM,ha,ef,jc,Kc,Qc,Nu,qp,Xp,tf,nf,el,fo,vf,nM,yf,iM,sM,rM,oM,aM,cM,lM,sf,Xt,qb,qn=pn(()=>{Vg=0,Dd=1,Gg=2,fa=1,rf=2,cs=3,Ls=0,Nn=1,Qt=2,Ps=0,jr=1,lr=2,Ud=3,Nd=4,Wg=5,or=100,qg=101,Xg=102,Yg=103,$g=104,Zg=200,Jg=201,jg=202,Kg=203,zu=204,Fu=205,Qg=206,e1=207,t1=208,n1=209,i1=210,s1=211,r1=212,o1=213,a1=214,Bu=0,Ou=1,Hu=2,to=3,ku=4,Vu=5,Gu=6,Wu=7,of=0,c1=1,l1=2,Is=0,u1=1,h1=2,f1=3,af=4,d1=5,p1=6,m1=7,Yp=300,no=301,io=302,qu=303,Xu=304,tl=306,Ds=1e3,us=1001,Yu=1002,oi=1003,g1=1004,Ya=1005,en=1006,tu=1007,Jn=1008,Pi=1009,$p=1010,Zp=1011,Ko=1012,cf=1013,ds=1014,qi=1015,li=1016,lf=1017,uf=1018,so=1020,Jp=35902,jp=1021,Kp=1022,ri=1023,Qp=1024,em=1025,Kr=1026,ro=1027,gr=1028,hf=1029,tm=1030,ff=1031,df=1033,Ec=33776,wc=33777,Tc=33778,Sc=33779,$u=35840,Zu=35841,Ju=35842,ju=35843,Ku=36196,Qu=37492,eh=37496,th=37808,nh=37809,ih=37810,sh=37811,rh=37812,oh=37813,ah=37814,ch=37815,lh=37816,uh=37817,hh=37818,fh=37819,dh=37820,ph=37821,Ac=36492,mh=36494,gh=36495,nm=36283,xh=36284,vh=36285,yh=36286,Rc=2300,_h=2301,nu=2302,zd=2400,Fd=2401,Bd=2402,x1=3200,pf=3201,mf=0,v1=1,Cs="",_t="srgb",po="srgb-linear",nl="linear",Nt="srgb",Ur=7680,Od=519,y1=512,_1=513,M1=514,im=515,b1=516,E1=517,w1=518,T1=519,Hd=35044,kd="300 es",hs=2e3,Cc=2001,Us=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],iu=Math.PI/180,Mh=180/Math.PI;Re=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class n{constructor(e,t,i,s,r,o,a,c,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,u)}set(e,t,i,s,r,o,a,c,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],u=i[1],h=i[4],l=i[7],f=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],_=s[1],y=s[4],v=s[7],b=s[2],M=s[5],R=s[8];return r[0]=o*x+a*_+c*b,r[3]=o*m+a*y+c*M,r[6]=o*g+a*v+c*R,r[1]=u*x+h*_+l*b,r[4]=u*m+h*y+l*M,r[7]=u*g+h*v+l*R,r[2]=f*x+d*_+p*b,r[5]=f*m+d*y+p*M,r[8]=f*g+d*v+p*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],h=e[8];return t*o*h-t*a*u-i*r*h+i*a*c+s*r*u-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],h=e[8],l=h*o-a*u,f=a*c-h*r,d=u*r-o*c,p=t*l+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=l*x,e[1]=(s*u-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-u*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),u=Math.sin(r);return this.set(i*c,i*u,-i*(c*o+u*a)+o+e,-s*u,s*c,-s*(-u*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ru.makeScale(e,t)),this}rotate(e){return this.premultiply(ru.makeRotation(-e)),this}translate(e,t){return this.premultiply(ru.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ru=new dt;Vd={};xt={enabled:!0,workingColorSpace:po,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Nt&&(n.r=fs(n.r),n.g=fs(n.g),n.b=fs(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Nt&&(n.r=Qr(n.r),n.g=Qr(n.g),n.b=Qr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Cs?nl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};Gd=[.64,.33,.3,.6,.15,.06],Wd=[.2126,.7152,.0722],qd=[.3127,.329],Xd=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xt.define({[po]:{primaries:Gd,whitePoint:qd,transfer:nl,toXYZ:Xd,fromXYZ:Yd,luminanceCoefficients:Wd,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:Gd,whitePoint:qd,transfer:Nt,toXYZ:Xd,fromXYZ:Yd,luminanceCoefficients:Wd,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}});bh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Nr===void 0&&(Nr=Qo("canvas")),Nr.width=e.width,Nr.height=e.height;let i=Nr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fs(t[i]/255)*255):t[i]=fs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},I1=0,Pc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=mo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ou(s[o].image)):r.push(ou(s[o]))}else r=ou(s);i.url=r}return t||(e.images[this.uuid]=i),i}};L1=0,Tn=class n extends Us{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=us,s=us,r=en,o=Jn,a=ri,c=Pi,u=n.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=mo(),this.name="",this.source=new Pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ds:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case Yu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ds:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case Yu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Yp;Tn.DEFAULT_ANISOTROPY=1;Mt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,u=c[0],h=c[4],l=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(l-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(l+x)<.1&&Math.abs(p+m)<.1&&Math.abs(u+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(u+1)/2,v=(d+1)/2,b=(g+1)/2,M=(h+f)/4,R=(l+x)/4,D=(p+m)/4;return y>v&&y>b?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=R/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=D/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=R/r,s=D/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(l-x)*(l-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(l-x)/_,this.z=(f-h)/_,this.w=Math.acos((u+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eh=class extends Us{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Pc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Eh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oo=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wh=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],u=i[s+1],h=i[s+2],l=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=u,e[t+2]=h,e[t+3]=l;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(l!==x||c!==f||u!==d||h!==p){let m=1-a,g=c*f+u*d+h*p+l*x,_=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let b=Math.sqrt(y),M=Math.atan2(b,g*_);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b}let v=a*_;if(c=c*m+f*v,u=u*m+d*v,h=h*m+p*v,l=l*m+x*v,m===1-a){let b=1/Math.sqrt(c*c+u*u+h*h+l*l);c*=b,u*=b,h*=b,l*=b}}e[t]=c,e[t+1]=u,e[t+2]=h,e[t+3]=l}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],u=i[s+2],h=i[s+3],l=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*l+c*d-u*f,e[t+1]=c*p+h*f+u*l-a*d,e[t+2]=u*p+h*d+a*f-c*l,e[t+3]=h*p-a*l-c*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,u=a(i/2),h=a(s/2),l=a(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*l+u*d*p,this._y=u*d*l-f*h*p,this._z=u*h*p+f*d*l,this._w=u*h*l-f*d*p;break;case"YXZ":this._x=f*h*l+u*d*p,this._y=u*d*l-f*h*p,this._z=u*h*p-f*d*l,this._w=u*h*l+f*d*p;break;case"ZXY":this._x=f*h*l-u*d*p,this._y=u*d*l+f*h*p,this._z=u*h*p+f*d*l,this._w=u*h*l-f*d*p;break;case"ZYX":this._x=f*h*l-u*d*p,this._y=u*d*l+f*h*p,this._z=u*h*p-f*d*l,this._w=u*h*l+f*d*p;break;case"YZX":this._x=f*h*l+u*d*p,this._y=u*d*l+f*h*p,this._z=u*h*p-f*d*l,this._w=u*h*l-f*d*p;break;case"XZY":this._x=f*h*l-u*d*p,this._y=u*d*l-f*h*p,this._z=u*h*p+f*d*l,this._w=u*h*l+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],u=t[2],h=t[6],l=t[10],f=i+a+l;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(i>a&&i>l){let d=2*Math.sqrt(1+i-a-l);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>l){let d=2*Math.sqrt(1+a-i-l);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+l-i-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,u=t._z,h=t._w;return this._x=i*h+o*a+s*u-r*c,this._y=s*h+o*c+r*a-i*u,this._z=r*h+o*u+i*c-s*a,this._w=o*h-i*a-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let u=Math.sqrt(c),h=Math.atan2(u,a),l=Math.sin((1-t)*h)/u,f=Math.sin(t*h)/u;return this._w=o*l+this._w*f,this._x=i*l+this._x*f,this._y=s*l+this._y*f,this._z=r*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,u=2*(o*s-a*i),h=2*(a*t-r*s),l=2*(r*i-o*t);return this.x=t+c*u+o*l-a*h,this.y=i+c*h+a*u-r*l,this.z=s+c*l+r*h-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return au.copy(this).projectOnVector(e),this.sub(au)}reflect(e){return this.sub(au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},au=new W,$d=new tn,Ii=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$a.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$a.copy(i.boundingBox)),$a.applyMatrix4(e.matrixWorld),this.union($a)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ho),Za.subVectors(this.max,Ho),zr.subVectors(e.a,Ho),Fr.subVectors(e.b,Ho),Br.subVectors(e.c,Ho),Es.subVectors(Fr,zr),ws.subVectors(Br,Fr),Qs.subVectors(zr,Br);let t=[0,-Es.z,Es.y,0,-ws.z,ws.y,0,-Qs.z,Qs.y,Es.z,0,-Es.x,ws.z,0,-ws.x,Qs.z,0,-Qs.x,-Es.y,Es.x,0,-ws.y,ws.x,0,-Qs.y,Qs.x,0];return!cu(t,zr,Fr,Br,Za)||(t=[1,0,0,0,1,0,0,0,1],!cu(t,zr,Fr,Br,Za))?!1:(Ja.crossVectors(Es,ws),t=[Ja.x,Ja.y,Ja.z],cu(t,zr,Fr,Br,Za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},is=[new W,new W,new W,new W,new W,new W,new W,new W],Si=new W,$a=new Ii,zr=new W,Fr=new W,Br=new W,Es=new W,ws=new W,Qs=new W,Ho=new W,Za=new W,Ja=new W,er=new W;D1=new Ii,ko=new W,lu=new W,Li=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):D1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ko.subVectors(e,this.center);let t=ko.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ko,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ko.copy(e.center).add(lu)),this.expandByPoint(ko.copy(e.center).sub(lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ss=new W,uu=new W,ja=new W,Ts=new W,hu=new W,Ka=new W,fu=new W,ea=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){uu.copy(e).add(t).multiplyScalar(.5),ja.copy(t).sub(e).normalize(),Ts.copy(this.origin).sub(uu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ja),a=Ts.dot(this.direction),c=-Ts.dot(ja),u=Ts.lengthSq(),h=Math.abs(1-o*o),l,f,d,p;if(h>0)if(l=o*c-a,f=o*a-c,p=r*h,l>=0)if(f>=-p)if(f<=p){let x=1/h;l*=x,f*=x,d=l*(l+o*f+2*a)+f*(o*l+f+2*c)+u}else f=r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*c)+u;else f=-r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*c)+u;else f<=-p?(l=Math.max(0,-(-o*r+a)),f=l>0?-r:Math.min(Math.max(-r,-c),r),d=-l*l+f*(f+2*c)+u):f<=p?(l=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+u):(l=Math.max(0,-(o*r+a)),f=l>0?r:Math.min(Math.max(-r,-c),r),d=-l*l+f*(f+2*c)+u);else f=o>0?-r:r,l=Math.max(0,-(o*f+a)),d=-l*l+f*(f+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(uu).addScaledVector(ja,f),d}intersectSphere(e,t){ss.subVectors(e.center,this.origin);let i=ss.dot(this.direction),s=ss.dot(ss)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,u=1/this.direction.x,h=1/this.direction.y,l=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),l>=0?(a=(e.min.z-f.z)*l,c=(e.max.z-f.z)*l):(a=(e.max.z-f.z)*l,c=(e.min.z-f.z)*l),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,i,s,r){hu.subVectors(t,e),Ka.subVectors(i,e),fu.crossVectors(hu,Ka);let o=this.direction.dot(fu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ts.subVectors(this.origin,e);let c=a*this.direction.dot(Ka.crossVectors(Ts,Ka));if(c<0)return null;let u=a*this.direction.dot(hu.cross(Ts));if(u<0||c+u>o)return null;let h=-a*Ts.dot(fu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class n{constructor(e,t,i,s,r,o,a,c,u,h,l,f,d,p,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,u,h,l,f,d,p,x,m)}set(e,t,i,s,r,o,a,c,u,h,l,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=u,g[6]=h,g[10]=l,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Or.setFromMatrixColumn(e,0).length(),r=1/Or.setFromMatrixColumn(e,1).length(),o=1/Or.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),u=Math.sin(s),h=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*l,p=a*h,x=a*l;t[0]=c*h,t[4]=-c*l,t[8]=u,t[1]=d+p*u,t[5]=f-x*u,t[9]=-a*c,t[2]=x-f*u,t[6]=p+d*u,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*l,p=u*h,x=u*l;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*u,t[1]=o*l,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*l,p=u*h,x=u*l;t[0]=f-x*a,t[4]=-o*l,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*u,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*l,p=a*h,x=a*l;t[0]=c*h,t[4]=p*u-d,t[8]=f*u+x,t[1]=c*l,t[5]=x*u+f,t[9]=d*u-p,t[2]=-u,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*u,p=a*c,x=a*u;t[0]=c*h,t[4]=x-f*l,t[8]=p*l+d,t[1]=l,t[5]=o*h,t[9]=-a*h,t[2]=-u*h,t[6]=d*l+p,t[10]=f-x*l}else if(e.order==="XZY"){let f=o*c,d=o*u,p=a*c,x=a*u;t[0]=c*h,t[4]=-l,t[8]=u*h,t[1]=f*l+x,t[5]=o*h,t[9]=d*l-p,t[2]=p*l-d,t[6]=a*h,t[10]=x*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(U1,e,N1)}lookAt(e,t,i){let s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Ss.crossVectors(i,ii),Ss.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Ss.crossVectors(i,ii)),Ss.normalize(),Qa.crossVectors(ii,Ss),s[0]=Ss.x,s[4]=Qa.x,s[8]=ii.x,s[1]=Ss.y,s[5]=Qa.y,s[9]=ii.y,s[2]=Ss.z,s[6]=Qa.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],u=i[12],h=i[1],l=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],y=i[7],v=i[11],b=i[15],M=s[0],R=s[4],D=s[8],T=s[12],E=s[1],I=s[5],H=s[9],Y=s[13],Z=s[2],z=s[6],U=s[10],X=s[14],B=s[3],O=s[7],S=s[11],N=s[15];return r[0]=o*M+a*E+c*Z+u*B,r[4]=o*R+a*I+c*z+u*O,r[8]=o*D+a*H+c*U+u*S,r[12]=o*T+a*Y+c*X+u*N,r[1]=h*M+l*E+f*Z+d*B,r[5]=h*R+l*I+f*z+d*O,r[9]=h*D+l*H+f*U+d*S,r[13]=h*T+l*Y+f*X+d*N,r[2]=p*M+x*E+m*Z+g*B,r[6]=p*R+x*I+m*z+g*O,r[10]=p*D+x*H+m*U+g*S,r[14]=p*T+x*Y+m*X+g*N,r[3]=_*M+y*E+v*Z+b*B,r[7]=_*R+y*I+v*z+b*O,r[11]=_*D+y*H+v*U+b*S,r[15]=_*T+y*Y+v*X+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],u=e[13],h=e[2],l=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15];return p*(+r*c*l-s*u*l-r*a*f+i*u*f+s*a*d-i*c*d)+x*(+t*c*d-t*u*f+r*o*f-s*o*d+s*u*h-r*c*h)+m*(+t*u*l-t*a*d-r*o*l+i*o*d+r*a*h-i*u*h)+g*(-s*a*h-t*c*l+t*a*f+s*o*l-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],h=e[8],l=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=l*m*u-x*f*u+x*c*d-a*m*d-l*c*g+a*f*g,y=p*f*u-h*m*u-p*c*d+o*m*d+h*c*g-o*f*g,v=h*x*u-p*l*u+p*a*d-o*x*d-h*a*g+o*l*g,b=p*l*c-h*x*c-p*a*f+o*x*f+h*a*m-o*l*m,M=t*_+i*y+s*v+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=_*R,e[1]=(x*f*r-l*m*r-x*s*d+i*m*d+l*s*g-i*f*g)*R,e[2]=(a*m*r-x*c*r+x*s*u-i*m*u-a*s*g+i*c*g)*R,e[3]=(l*c*r-a*f*r-l*s*u+i*f*u+a*s*d-i*c*d)*R,e[4]=y*R,e[5]=(h*m*r-p*f*r+p*s*d-t*m*d-h*s*g+t*f*g)*R,e[6]=(p*c*r-o*m*r-p*s*u+t*m*u+o*s*g-t*c*g)*R,e[7]=(o*f*r-h*c*r+h*s*u-t*f*u-o*s*d+t*c*d)*R,e[8]=v*R,e[9]=(p*l*r-h*x*r-p*i*d+t*x*d+h*i*g-t*l*g)*R,e[10]=(o*x*r-p*a*r+p*i*u-t*x*u-o*i*g+t*a*g)*R,e[11]=(h*a*r-o*l*r-h*i*u+t*l*u+o*i*d-t*a*d)*R,e[12]=b*R,e[13]=(h*x*s-p*l*s+p*i*f-t*x*f-h*i*m+t*l*m)*R,e[14]=(p*a*s-o*x*s-p*i*c+t*x*c+o*i*m-t*a*m)*R,e[15]=(o*l*s-h*a*s+h*i*c-t*l*c-o*i*f+t*a*f)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,u=r*o,h=r*a;return this.set(u*o+i,u*a-s*c,u*c+s*a,0,u*a+s*c,h*a+i,h*c-s*o,0,u*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,u=r+r,h=o+o,l=a+a,f=r*u,d=r*h,p=r*l,x=o*h,m=o*l,g=a*l,_=c*u,y=c*h,v=c*l,b=i.x,M=i.y,R=i.z;return s[0]=(1-(x+g))*b,s[1]=(d+v)*b,s[2]=(p-y)*b,s[3]=0,s[4]=(d-v)*M,s[5]=(1-(f+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(p+y)*R,s[9]=(m-_)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Or.set(s[0],s[1],s[2]).length(),o=Or.set(s[4],s[5],s[6]).length(),a=Or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ai.copy(this);let u=1/r,h=1/o,l=1/a;return Ai.elements[0]*=u,Ai.elements[1]*=u,Ai.elements[2]*=u,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=l,Ai.elements[9]*=l,Ai.elements[10]*=l,t.setFromRotationMatrix(Ai),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=hs){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),l=(t+e)/(t-e),f=(i+s)/(i-s),d,p;if(a===hs)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Cc)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=l,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=hs){let c=this.elements,u=1/(t-e),h=1/(i-s),l=1/(o-r),f=(t+e)*u,d=(i+s)*h,p,x;if(a===hs)p=(o+r)*l,x=-2*l;else if(a===Cc)p=r*l,x=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Or=new W,Ai=new tt,U1=new W(0,0,0),N1=new W(1,1,1),Ss=new W,Qa=new W,ii=new W,Zd=new tt,Jd=new tn,on=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],u=s[5],h=s[9],l=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(bn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-bn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(bn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-bn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";Ic=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},z1=0,jd=new W,Hr=new tn,rs=new tt,ec=new W,Vo=new W,F1=new W,B1=new tn,Kd=new W(1,0,0),Qd=new W(0,1,0),ep=new W(0,0,1),tp={type:"added"},O1={type:"removed"},kr={type:"childadded",child:null},du={type:"childremoved",child:null},Sn=class n extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new on,i=new tn,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new dt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis(Qd,e)}rotateZ(e){return this.rotateOnAxis(ep,e)}translateOnAxis(e,t){return jd.copy(e).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis(Qd,e)}translateZ(e){return this.translateOnAxis(ep,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ec.copy(e):ec.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Vo,ec,this.up):rs.lookAt(ec,Vo,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(rs),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tp),kr.child=e,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O1),du.child=e,this.dispatchEvent(du),du.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tp),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,F1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,B1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){let l=c[u];r(e.shapes,l)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),u=o(e.textures),h=o(e.images),l=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),l.length>0&&(i.shapes=l),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let u in a){let h=a[u];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Sn.DEFAULT_UP=new W(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ri=new W,os=new W,pu=new W,as=new W,Vr=new W,Gr=new W,np=new W,mu=new W,gu=new W,xu=new W,vu=new Mt,yu=new Mt,_u=new Mt,ar=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ri.subVectors(e,t),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ri.subVectors(s,t),os.subVectors(i,t),pu.subVectors(e,t);let o=Ri.dot(Ri),a=Ri.dot(os),c=Ri.dot(pu),u=os.dot(os),h=os.dot(pu),l=o*u-a*a;if(l===0)return r.set(0,0,0),null;let f=1/l,d=(u*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,as)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,as.x),c.addScaledVector(o,as.y),c.addScaledVector(a,as.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return vu.setScalar(0),yu.setScalar(0),_u.setScalar(0),vu.fromBufferAttribute(e,t),yu.fromBufferAttribute(e,i),_u.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vu,r.x),o.addScaledVector(yu,r.y),o.addScaledVector(_u,r.z),o}static isFrontFacing(e,t,i,s){return Ri.subVectors(i,t),os.subVectors(e,t),Ri.cross(os).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ri.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Vr.subVectors(s,i),Gr.subVectors(r,i),mu.subVectors(e,i);let c=Vr.dot(mu),u=Gr.dot(mu);if(c<=0&&u<=0)return t.copy(i);gu.subVectors(e,s);let h=Vr.dot(gu),l=Gr.dot(gu);if(h>=0&&l<=h)return t.copy(s);let f=c*l-h*u;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Vr,o);xu.subVectors(e,r);let d=Vr.dot(xu),p=Gr.dot(xu);if(p>=0&&d<=p)return t.copy(r);let x=d*u-c*p;if(x<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(i).addScaledVector(Gr,a);let m=h*p-d*l;if(m<=0&&l-h>=0&&d-p>=0)return np.subVectors(r,s),a=(l-h)/(l-h+(d-p)),t.copy(s).addScaledVector(np,a);let g=1/(m+x+f);return o=x*g,a=f*g,t.copy(i).addScaledVector(Vr,o).addScaledVector(Gr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},tc={h:0,s:0,l:0};Ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=xt.workingColorSpace){if(e=S1(e,1),t=bn(t,0,1),i=bn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Mu(o,r,e+1/3),this.g=Mu(o,r,e),this.b=Mu(o,r,e-1/3)}return xt.toWorkingColorSpace(this,s),this}setStyle(e,t=_t){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let i=rm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return xt.fromWorkingColorSpace(Un.copy(this),e),Math.round(bn(Un.r*255,0,255))*65536+Math.round(bn(Un.g*255,0,255))*256+Math.round(bn(Un.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.fromWorkingColorSpace(Un.copy(this),t);let i=Un.r,s=Un.g,r=Un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,u,h=(a+o)/2;if(a===o)c=0,u=0;else{let l=o-a;switch(u=h<=.5?l/(o+a):l/(2-o-a),o){case i:c=(s-r)/l+(s<r?6:0);break;case s:c=(r-i)/l+2;break;case r:c=(i-s)/l+4;break}c/=6}return e.h=c,e.s=u,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.fromWorkingColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=_t){xt.fromWorkingColorSpace(Un.copy(this),e);let t=Un.r,i=Un.g,s=Un.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(tc);let i=su(As.h,tc.h,t),s=su(As.s,tc.s,t),r=su(As.l,tc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Ke;Ke.NAMES=rm;H1=0,Xi=class extends Us{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=mo(),this.name="",this.blending=jr,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zu,this.blendDst=Fu,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==jr&&(i.blending=this.blending),this.side!==Ls&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zu&&(i.blendSrc=this.blendSrc),this.blendDst!==Fu&&(i.blendDst=this.blendDst),this.blendEquation!==or&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==to&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Od&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},jn=class extends Xi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ls=k1();om={toHalfFloat:V1,fromHalfFloat:G1},un=new W,nc=new Re,It=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hd,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Oo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Oo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Oo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Oo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Oo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Zn(t,this.array),i=Zn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Zn(t,this.array),i=Zn(i,this.array),s=Zn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Zn(t,this.array),i=Zn(i,this.array),s=Zn(s,this.array),r=Zn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hd&&(e.usage=this.usage),e}},Lc=class extends It{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Dc=class extends It{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Oe=class extends It{constructor(e,t,i){super(new Float32Array(e),t,i)}},W1=0,mi=new tt,bu=new Sn,Wr=new W,si=new Ii,Go=new Ii,Mn=new W,st=class n extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sm(e)?Dc:Lc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new dt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,i){return mi.makeTranslation(e,t,i),this.applyMatrix4(mi),this}scale(e,t,i){return mi.makeScale(e,t,i),this.applyMatrix4(mi),this}lookAt(e){return bu.lookAt(e),bu.updateMatrix(),this.applyMatrix4(bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(si.min,Go.min),si.expandByPoint(Mn),Mn.addVectors(si.max,Go.max),si.expandByPoint(Mn)):(si.expandByPoint(Go.min),si.expandByPoint(Go.max))}si.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)Mn.fromBufferAttribute(a,u),c&&(Wr.fromBufferAttribute(e,u),Mn.add(Wr)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new W,c[D]=new W;let u=new W,h=new W,l=new W,f=new Re,d=new Re,p=new Re,x=new W,m=new W;function g(D,T,E){u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,T),l.fromBufferAttribute(i,E),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,E),h.sub(u),l.sub(u),d.sub(f),p.sub(f);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(l,-d.y).multiplyScalar(I),m.copy(l).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(I),a[D].add(x),a[T].add(x),a[E].add(x),c[D].add(m),c[T].add(m),c[E].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,T=_.length;D<T;++D){let E=_[D],I=E.start,H=E.count;for(let Y=I,Z=I+H;Y<Z;Y+=3)g(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let y=new W,v=new W,b=new W,M=new W;function R(D){b.fromBufferAttribute(s,D),M.copy(b);let T=a[D];y.copy(T),y.sub(b.multiplyScalar(b.dot(T))).normalize(),v.crossVectors(M,T);let I=v.dot(c[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,I)}for(let D=0,T=_.length;D<T;++D){let E=_[D],I=E.start,H=E.count;for(let Y=I,Z=I+H;Y<Z;Y+=3)R(e.getX(Y+0)),R(e.getX(Y+1)),R(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,u=new W,h=new W,l=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),l.subVectors(s,r),h.cross(l),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),u.fromBufferAttribute(i,m),a.add(h),c.add(h),u.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),l.subVectors(s,r),h.cross(l),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,c){let u=a.array,h=a.itemSize,l=a.normalized,f=new u.constructor(c.length*h),d=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let g=0;g<h;g++)f[p++]=u[d++]}return new It(f,h,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],u=e(c,i);t.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let c=[],u=r[a];for(let h=0,l=u.length;h<l;h++){let f=u[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let u=i[c];e.data.attributes[c]=u.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],h=[];for(let l=0,f=u.length;l<f;l++){let d=u[l];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],l=r[u];for(let f=0,d=l.length;f<d;f++)h.push(l[f].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,h=o.length;u<h;u++){let l=o[u];this.addGroup(l.start,l.count,l.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ip=new tt,tr=new ea,ic=new Li,sp=new W,sc=new W,rc=new W,oc=new W,Eu=new W,ac=new W,rp=new W,cc=new W,je=class extends Sn{constructor(e=new st,t=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ac.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let h=a[c],l=r[c];h!==0&&(Eu.fromBufferAttribute(l,e),o?ac.addScaledVector(Eu,h):ac.addScaledVector(Eu.sub(t),h))}t.add(ac)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ic.copy(i.boundingSphere),ic.applyMatrix4(r),tr.copy(e.ray).recast(e.near),!(ic.containsPoint(tr.origin)===!1&&(tr.intersectSphere(ic,sp)===null||tr.origin.distanceToSquared(sp)>(e.far-e.near)**2))&&(ip.copy(r).invert(),tr.copy(e.ray).applyMatrix4(ip),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,l=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,b=y;v<b;v+=3){let M=a.getX(v),R=a.getX(v+1),D=a.getX(v+2);s=lc(this,g,e,i,u,h,l,M,R,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=lc(this,o,e,i,u,h,l,_,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,b=y;v<b;v+=3){let M=v,R=v+1,D=v+2;s=lc(this,g,e,i,u,h,l,M,R,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=m,y=m+1,v=m+2;s=lc(this,o,e,i,u,h,l,_,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};vt=class n extends st{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],u=[],h=[],l=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(l,2));function p(x,m,g,_,y,v,b,M,R,D,T){let E=v/R,I=b/D,H=v/2,Y=b/2,Z=M/2,z=R+1,U=D+1,X=0,B=0,O=new W;for(let S=0;S<U;S++){let N=S*I-Y;for(let P=0;P<z;P++){let ee=P*E-H;O[x]=ee*_,O[m]=N*y,O[g]=Z,u.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[g]=M>0?1:-1,h.push(O.x,O.y,O.z),l.push(P/R),l.push(1-S/D),X+=1}}for(let S=0;S<D;S++)for(let N=0;N<R;N++){let P=f+N+z*S,ee=f+N+z*(S+1),k=f+(N+1)+z*(S+1),Q=f+(N+1)+z*S;c.push(P,ee,Q),c.push(ee,k,Q),B+=6}a.addGroup(d,B,T),d+=B,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Y1={clone:ao,merge:Gn},$1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Xi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$1,this.fragmentShader=Z1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ao(e.uniforms),this.uniformsGroups=X1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Uc=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=hs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new W,op=new Re,ap=new Re,wn=class extends Uc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(iu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mh*2*Math.atan(Math.tan(iu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,op,ap),t.subVectors(ap,op)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(iu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/u,s*=o.width/c,i*=o.height/u}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qr=-90,Xr=1,Th=class extends Sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(qr,Xr,e,t);s.layers=this.layers,this.add(s);let r=new wn(qr,Xr,e,t);r.layers=this.layers,this.add(r);let o=new wn(qr,Xr,e,t);o.layers=this.layers,this.add(o);let a=new wn(qr,Xr,e,t);a.layers=this.layers,this.add(a);let c=new wn(qr,Xr,e,t);c.layers=this.layers,this.add(c);let u=new wn(qr,Xr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let u of t)this.remove(u);if(e===hs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Cc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,u,h]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,u),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(l,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Nc=class extends Tn{constructor(e,t,i,s,r,o,a,c,u,h){e=e!==void 0?e:[],t=t!==void 0?t:no,super(e,t,i,s,r,o,a,c,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sh=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Nc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vt(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:ao(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Ps});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===Jn&&(t.minFilter=en),new Th(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},wu=new W,J1=new W,j1=new dt,Ci=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wu.subVectors(i,t).cross(J1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||j1.getNormalMatrix(e),s=this.coplanarPoint(wu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},nr=new Li,uc=new W,ta=class{constructor(e=new Ci,t=new Ci,i=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hs){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],u=s[4],h=s[5],l=s[6],f=s[7],d=s[8],p=s[9],x=s[10],m=s[11],g=s[12],_=s[13],y=s[14],v=s[15];if(i[0].setComponents(c-r,f-u,m-d,v-g).normalize(),i[1].setComponents(c+r,f+u,m+d,v+g).normalize(),i[2].setComponents(c+o,f+h,m+p,v+_).normalize(),i[3].setComponents(c-o,f-h,m-p,v-_).normalize(),i[4].setComponents(c-a,f-l,m-x,v-y).normalize(),t===hs)i[5].setComponents(c+a,f+l,m+x,v+y).normalize();else if(t===Cc)i[5].setComponents(a,l,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){return nr.center.set(0,0,0),nr.radius=.7071067811865476,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(uc.x=s.normal.x>0?e.max.x:e.min.x,uc.y=s.normal.y>0?e.max.y:e.min.y,uc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(uc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};An=class n extends st{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),u=a+1,h=c+1,l=e/a,f=t/c,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*f-o;for(let y=0;y<u;y++){let v=y*l-r;p.push(v,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let y=_+u*g,v=_+u*(g+1),b=_+1+u*(g+1),M=_+1+u*g;d.push(y,v,M),d.push(v,b,M)}this.setIndex(d),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ex=`#ifdef USE_ALPHAHASH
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
#endif`,tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rx=`#ifdef USE_AOMAP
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
#endif`,ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ax=`#ifdef USE_BATCHING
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
#endif`,cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fx=`#ifdef USE_IRIDESCENCE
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
#endif`,dx=`#ifdef USE_BUMPMAP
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
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bx=`#define PI 3.141592653589793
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
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hx=`#ifdef USE_GRADIENTMAP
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
}`,kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wx=`uniform bool receiveShadow;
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
#endif`,Xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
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
}`,Kx=`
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ov=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,av=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cv=`#if defined( USE_POINTS_UV )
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
#endif`,lv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pv=`#ifdef USE_MORPHTARGETS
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
#endif`,mv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_v=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mv=`#ifdef USE_NORMALMAP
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
#endif`,bv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Av=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fv=`float getShadowMask() {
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
}`,Bv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ov=`#ifdef USE_SKINNING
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
#endif`,Hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kv=`#ifdef USE_SKINNING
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
#endif`,Vv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xv=`#ifdef USE_TRANSMISSION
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
#endif`,Yv=`#ifdef USE_TRANSMISSION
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
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qv=`uniform sampler2D t2D;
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s2=`#include <common>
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
}`,r2=`#if DEPTH_PACKING == 3200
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
}`,o2=`#define DISTANCE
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
}`,a2=`#define DISTANCE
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
}`,c2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u2=`uniform float scale;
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
}`,h2=`uniform vec3 diffuse;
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
}`,f2=`#include <common>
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
}`,d2=`uniform vec3 diffuse;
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
}`,p2=`#define LAMBERT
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
}`,m2=`#define LAMBERT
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
}`,g2=`#define MATCAP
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
}`,x2=`#define MATCAP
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
}`,v2=`#define NORMAL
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
}`,y2=`#define NORMAL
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
}`,_2=`#define PHONG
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
}`,M2=`#define PHONG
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
}`,b2=`#define STANDARD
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
}`,E2=`#define STANDARD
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
}`,w2=`#define TOON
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
}`,T2=`#define TOON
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
}`,S2=`uniform float size;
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
}`,A2=`uniform vec3 diffuse;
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
}`,R2=`#include <common>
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
}`,C2=`uniform vec3 color;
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
}`,P2=`uniform float rotation;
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
}`,I2=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Q1,alphahash_pars_fragment:ex,alphamap_fragment:tx,alphamap_pars_fragment:nx,alphatest_fragment:ix,alphatest_pars_fragment:sx,aomap_fragment:rx,aomap_pars_fragment:ox,batching_pars_vertex:ax,batching_vertex:cx,begin_vertex:lx,beginnormal_vertex:ux,bsdfs:hx,iridescence_fragment:fx,bumpmap_pars_fragment:dx,clipping_planes_fragment:px,clipping_planes_pars_fragment:mx,clipping_planes_pars_vertex:gx,clipping_planes_vertex:xx,color_fragment:vx,color_pars_fragment:yx,color_pars_vertex:_x,color_vertex:Mx,common:bx,cube_uv_reflection_fragment:Ex,defaultnormal_vertex:wx,displacementmap_pars_vertex:Tx,displacementmap_vertex:Sx,emissivemap_fragment:Ax,emissivemap_pars_fragment:Rx,colorspace_fragment:Cx,colorspace_pars_fragment:Px,envmap_fragment:Ix,envmap_common_pars_fragment:Lx,envmap_pars_fragment:Dx,envmap_pars_vertex:Ux,envmap_physical_pars_fragment:qx,envmap_vertex:Nx,fog_vertex:zx,fog_pars_vertex:Fx,fog_fragment:Bx,fog_pars_fragment:Ox,gradientmap_pars_fragment:Hx,lightmap_pars_fragment:kx,lights_lambert_fragment:Vx,lights_lambert_pars_fragment:Gx,lights_pars_begin:Wx,lights_toon_fragment:Xx,lights_toon_pars_fragment:Yx,lights_phong_fragment:$x,lights_phong_pars_fragment:Zx,lights_physical_fragment:Jx,lights_physical_pars_fragment:jx,lights_fragment_begin:Kx,lights_fragment_maps:Qx,lights_fragment_end:ev,logdepthbuf_fragment:tv,logdepthbuf_pars_fragment:nv,logdepthbuf_pars_vertex:iv,logdepthbuf_vertex:sv,map_fragment:rv,map_pars_fragment:ov,map_particle_fragment:av,map_particle_pars_fragment:cv,metalnessmap_fragment:lv,metalnessmap_pars_fragment:uv,morphinstance_vertex:hv,morphcolor_vertex:fv,morphnormal_vertex:dv,morphtarget_pars_vertex:pv,morphtarget_vertex:mv,normal_fragment_begin:gv,normal_fragment_maps:xv,normal_pars_fragment:vv,normal_pars_vertex:yv,normal_vertex:_v,normalmap_pars_fragment:Mv,clearcoat_normal_fragment_begin:bv,clearcoat_normal_fragment_maps:Ev,clearcoat_pars_fragment:wv,iridescence_pars_fragment:Tv,opaque_fragment:Sv,packing:Av,premultiplied_alpha_fragment:Rv,project_vertex:Cv,dithering_fragment:Pv,dithering_pars_fragment:Iv,roughnessmap_fragment:Lv,roughnessmap_pars_fragment:Dv,shadowmap_pars_fragment:Uv,shadowmap_pars_vertex:Nv,shadowmap_vertex:zv,shadowmask_pars_fragment:Fv,skinbase_vertex:Bv,skinning_pars_vertex:Ov,skinning_vertex:Hv,skinnormal_vertex:kv,specularmap_fragment:Vv,specularmap_pars_fragment:Gv,tonemapping_fragment:Wv,tonemapping_pars_fragment:qv,transmission_fragment:Xv,transmission_pars_fragment:Yv,uv_pars_fragment:$v,uv_pars_vertex:Zv,uv_vertex:Jv,worldpos_vertex:jv,background_vert:Kv,background_frag:Qv,backgroundCube_vert:e2,backgroundCube_frag:t2,cube_vert:n2,cube_frag:i2,depth_vert:s2,depth_frag:r2,distanceRGBA_vert:o2,distanceRGBA_frag:a2,equirect_vert:c2,equirect_frag:l2,linedashed_vert:u2,linedashed_frag:h2,meshbasic_vert:f2,meshbasic_frag:d2,meshlambert_vert:p2,meshlambert_frag:m2,meshmatcap_vert:g2,meshmatcap_frag:x2,meshnormal_vert:v2,meshnormal_frag:y2,meshphong_vert:_2,meshphong_frag:M2,meshphysical_vert:b2,meshphysical_frag:E2,meshtoon_vert:w2,meshtoon_frag:T2,points_vert:S2,points_frag:A2,shadow_vert:R2,shadow_frag:C2,sprite_vert:P2,sprite_frag:I2},Ne={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Wi={basic:{uniforms:Gn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Gn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ke(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Gn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Gn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Gn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ke(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Gn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Gn([Ne.points,Ne.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Gn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Gn([Ne.common,Ne.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Gn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Gn([Ne.sprite,Ne.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Gn([Ne.common,Ne.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Gn([Ne.lights,Ne.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Wi.physical={uniforms:Gn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};hc={r:0,b:0,g:0},ir=new on,L2=new tt;Ns=class extends Uc{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zr=4,cp=[.125,.215,.35,.446,.526,.582],cr=20,Tu=new Ns,lp=new Ke,Su=null,Au=0,Ru=0,Cu=!1,rr=(1+Math.sqrt(5))/2,Yr=1/rr,up=[new W(-rr,Yr,0),new W(rr,Yr,0),new W(-Yr,0,rr),new W(Yr,0,rr),new W(0,rr,-Yr),new W(0,rr,Yr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],co=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Su=this._renderer.getRenderTarget(),Au=this._renderer.getActiveCubeFace(),Ru=this._renderer.getActiveMipmapLevel(),Cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Su,Au,Ru),this._renderer.xr.enabled=Cu,e.scissorTest=!1,fc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===no||e.mapping===io?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Su=this._renderer.getRenderTarget(),Au=this._renderer.getActiveCubeFace(),Ru=this._renderer.getActiveMipmapLevel(),Cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:li,format:ri,colorSpace:po,depthBuffer:!1},s=hp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=O2(r)),this._blurMaterial=H2(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,Tu)}_sceneToCubeUV(e,t,i,s){let a=new wn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,l=h.autoClear,f=h.toneMapping;h.getClearColor(lp),h.toneMapping=Is,h.autoClear=!1;let d=new jn({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),p=new je(new vt,d),x=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(lp),x=!0);for(let g=0;g<6;g++){let _=g%3;_===0?(a.up.set(0,c[g],0),a.lookAt(u[g],0,0)):_===1?(a.up.set(0,0,c[g]),a.lookAt(0,u[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,u[g]));let y=this._cubeSize;fc(s,_*y,g>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=l,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===no||e.mapping===io;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;fc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Tu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=up[(s-r-1)%up.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,l=new je(this._lodPlanes[s],u),f=u.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*cr-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):cr;m>cr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cr}`);let g=[],_=0;for(let R=0;R<cr;++R){let D=R/x,T=Math.exp(-D*D/2);g.push(T),R===0?_+=T:R<m&&(_+=2*T)}for(let R=0;R<g.length;R++)g[R]=g[R]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-i;let v=this._sizeLods[s],b=3*v*(s>y-Zr?s-y+Zr:0),M=4*(this._cubeSize-v);fc(t,b,M,3*v,2*v),c.setRenderTarget(t),c.render(l,Tu)}};lo=class extends Tn{constructor(e,t,i,s,r,o,a,c,u,h=Kr){if(h!==Kr&&h!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Kr&&(i=ds),i===void 0&&h===ro&&(i=so),super(null,s,r,o,a,c,h,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:oi,this.minFilter=c!==void 0?c:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},lm=new Tn,pp=new lo(1,1),um=new oo,hm=new wh,fm=new Nc,mp=[],gp=[],xp=new Float32Array(16),vp=new Float32Array(9),yp=new Float32Array(4);Ah=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=dy(t.type)}},Rh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dy(t.type)}},Ch=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Pu=/(\w+)(\])?(\[|\.)?/g;eo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Uy(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};Ny=37297,zy=0;bp=new dt;dc=new W;qy=/^[ \t]*#include +<([\w\d./]+)>/gm;Xy=new Map;$y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;n_=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Lh(e),t.set(e,i)),i}},Lh=class{constructor(e){this.id=n_++,this.code=e,this.usedTimes=0}};l_=0;na=class extends Xi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=x1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dh=class extends Xi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`;g_={[Bu]:Ou,[Hu]:Gu,[ku]:Wu,[to]:Vu,[Ou]:Bu,[Gu]:Hu,[Wu]:ku,[Vu]:to};Uh=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Rt=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},M_={type:"move"},Zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(u,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=u.joints["index-finger-tip"],l=u.joints["thumb-tip"],f=h.position.distanceTo(l.position),d=.02,p=.005;u.inputState.pinching&&f>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(M_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E_=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Tn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mn({vertexShader:b_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new An(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends Us{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,u=null,h=null,l=null,f=null,d=null,p=null,x=new Nh,m=t.getContextAttributes(),g=null,_=null,y=[],v=[],b=new Re,M=null,R=new wn;R.viewport=new Mt;let D=new wn;D.viewport=new Mt;let T=[R,D],E=new Uh,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Q=y[k];return Q===void 0&&(Q=new Zo,y[k]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(k){let Q=y[k];return Q===void 0&&(Q=new Zo,y[k]=Q),Q.getGripSpace()},this.getHand=function(k){let Q=y[k];return Q===void 0&&(Q=new Zo,y[k]=Q),Q.getHandSpace()};function Y(k){let Q=v.indexOf(k.inputSource);if(Q===-1)return;let G=y[Q];G!==void 0&&(G.update(k.inputSource,k.frame,u||o),G.dispatchEvent({type:k.type,data:k.inputSource}))}function Z(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",z);for(let k=0;k<y.length;k++){let Q=v[k];Q!==null&&(v[k]=null,y[k].disconnect(Q))}I=null,H=null,x.reset(),e.setRenderTarget(g),d=null,f=null,l=null,s=null,_=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(k){u=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return l},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Wn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,G=null,$=null;m.depth&&($=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=m.stencil?ro:Kr,G=m.stencil?so:ds);let ae={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:r};l=new XRWebGLBinding(s,t),f=l.createProjectionLayer(ae),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Wn(f.textureWidth,f.textureHeight,{format:ri,type:Pi,depthTexture:new lo(f.textureWidth,f.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(k){for(let Q=0;Q<k.removed.length;Q++){let G=k.removed[Q],$=v.indexOf(G);$>=0&&(v[$]=null,y[$].disconnect(G))}for(let Q=0;Q<k.added.length;Q++){let G=k.added[Q],$=v.indexOf(G);if($===-1){for(let q=0;q<y.length;q++)if(q>=v.length){v.push(G),$=q;break}else if(v[q]===null){v[q]=G,$=q;break}if($===-1)break}let ae=y[$];ae&&ae.connect(G)}}let U=new W,X=new W;function B(k,Q,G){U.setFromMatrixPosition(Q.matrixWorld),X.setFromMatrixPosition(G.matrixWorld);let $=U.distanceTo(X),ae=Q.projectionMatrix.elements,q=G.projectionMatrix.elements,se=ae[14]/(ae[10]-1),le=ae[14]/(ae[10]+1),ie=(ae[9]+1)/ae[5],K=(ae[9]-1)/ae[5],C=(ae[8]-1)/ae[0],pe=(q[8]+1)/q[0],F=se*C,J=se*pe,ce=$/(-C+pe),fe=ce*-C;if(Q.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(fe),k.translateZ(ce),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),ae[10]===-1)k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let oe=se+ce,A=le+ce,w=F-fe,te=J+($-fe),re=ie*le/A*oe,me=K*le/A*oe;k.projectionMatrix.makePerspective(w,te,re,me,oe,A),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function O(k,Q){Q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let Q=k.near,G=k.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(G=x.depthFar)),E.near=D.near=R.near=Q,E.far=D.far=R.far=G,(I!==E.near||H!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,H=E.far),R.layers.mask=k.layers.mask|2,D.layers.mask=k.layers.mask|4,E.layers.mask=R.layers.mask|D.layers.mask;let $=k.parent,ae=E.cameras;O(E,$);for(let q=0;q<ae.length;q++)O(ae[q],$);ae.length===2?B(E,R,D):E.projectionMatrix.copy(R.projectionMatrix),S(k,E,$)};function S(k,Q,G){G===null?k.matrix.copy(Q.matrixWorld):(k.matrix.copy(G.matrixWorld),k.matrix.invert(),k.matrix.multiply(Q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Mh*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)};let N=null;function P(k,Q){if(h=Q.getViewerPose(u||o),p=Q,h!==null){let G=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let $=!1;G.length!==E.cameras.length&&(E.cameras.length=0,$=!0);for(let q=0;q<G.length;q++){let se=G[q],le=null;if(d!==null)le=d.getViewport(se);else{let K=l.getViewSubImage(f,se);le=K.viewport,q===0&&(e.setRenderTargetTextures(_,K.colorTexture,f.ignoreDepthValues?void 0:K.depthStencilTexture),e.setRenderTarget(_))}let ie=T[q];ie===void 0&&(ie=new wn,ie.layers.enable(q),ie.viewport=new Mt,T[q]=ie),ie.matrix.fromArray(se.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(se.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(le.x,le.y,le.width,le.height),q===0&&(E.matrix.copy(ie.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),$===!0&&E.cameras.push(ie)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")){let q=l.getDepthInformation(G[0]);q&&q.isValid&&q.texture&&x.init(e,q,s.renderState)}}for(let G=0;G<y.length;G++){let $=v[G],ae=y[G];$!==null&&ae!==void 0&&ae.update($,Q,u||o)}N&&N(k,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),p=null}let ee=new cm;ee.setAnimationLoop(P),this.setAnimationLoop=function(k){N=k},this.dispose=function(){}}},sr=new on,w_=new tt;zc=class{constructor(e={}){let{canvas:t=A1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_t,this.toneMapping=Is,this.toneMappingExposure=1;let v=this,b=!1,M=0,R=0,D=null,T=-1,E=null,I=new Mt,H=new Mt,Y=null,Z=new Ke(0),z=0,U=t.width,X=t.height,B=1,O=null,S=null,N=new Mt(0,0,U,X),P=new Mt(0,0,U,X),ee=!1,k=new ta,Q=!1,G=!1,$=new tt,ae=new tt,q=new W,se=new Mt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function K(){return D===null?B:1}let C=i;function pe(L,ue){return t.getContext(L,ue)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),C===null){let ue="webgl2";if(C=pe(ue,L),C===null)throw pe(ue)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let F,J,ce,fe,oe,A,w,te,re,me,ne,xe,_e,Se,Be,be,Ce,ze,We,He,ct,it,Ut,j;function Te(){F=new V2(C),F.init(),it=new __(C,F),J=new z2(C,F,e,it),ce=new x_(C,F),J.reverseDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),fe=new q2(C),oe=new s_,A=new y_(C,F,ce,oe,J,it,fe),w=new B2(v),te=new k2(v),re=new K1(C),Ut=new U2(C,re),me=new G2(C,re,fe,Ut),ne=new Y2(C,me,re,fe),We=new X2(C,J,A),be=new F2(oe),xe=new i_(v,w,te,F,J,Ut,be),_e=new T_(v,oe),Se=new o_,Be=new f_(F),ze=new D2(v,w,te,ce,ne,d,c),Ce=new m_(v,ne,J),j=new S_(C,fe,J,ce),He=new N2(C,F,fe),ct=new W2(C,F,fe),fe.programs=xe.programs,v.capabilities=J,v.extensions=F,v.properties=oe,v.renderLists=Se,v.shadowMap=Ce,v.state=ce,v.info=fe}Te();let ge=new zh(v,C);this.xr=ge,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let L=F.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=F.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(L){L!==void 0&&(B=L,this.setSize(U,X,!1))},this.getSize=function(L){return L.set(U,X)},this.setSize=function(L,ue,ve=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=L,X=ue,t.width=Math.floor(L*B),t.height=Math.floor(ue*B),ve===!0&&(t.style.width=L+"px",t.style.height=ue+"px"),this.setViewport(0,0,L,ue)},this.getDrawingBufferSize=function(L){return L.set(U*B,X*B).floor()},this.setDrawingBufferSize=function(L,ue,ve){U=L,X=ue,B=ve,t.width=Math.floor(L*ve),t.height=Math.floor(ue*ve),this.setViewport(0,0,L,ue)},this.getCurrentViewport=function(L){return L.copy(I)},this.getViewport=function(L){return L.copy(N)},this.setViewport=function(L,ue,ve,ye){L.isVector4?N.set(L.x,L.y,L.z,L.w):N.set(L,ue,ve,ye),ce.viewport(I.copy(N).multiplyScalar(B).round())},this.getScissor=function(L){return L.copy(P)},this.setScissor=function(L,ue,ve,ye){L.isVector4?P.set(L.x,L.y,L.z,L.w):P.set(L,ue,ve,ye),ce.scissor(H.copy(P).multiplyScalar(B).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(L){ce.setScissorTest(ee=L)},this.setOpaqueSort=function(L){O=L},this.setTransparentSort=function(L){S=L},this.getClearColor=function(L){return L.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(L=!0,ue=!0,ve=!0){let ye=0;if(L){let he=!1;if(D!==null){let Le=D.texture.format;he=Le===df||Le===ff||Le===hf}if(he){let Le=D.texture.type,ke=Le===Pi||Le===ds||Le===Ko||Le===so||Le===lf||Le===uf,$e=ze.getClearColor(),Ze=ze.getClearAlpha(),at=$e.r,ft=$e.g,Je=$e.b;ke?(p[0]=at,p[1]=ft,p[2]=Je,p[3]=Ze,C.clearBufferuiv(C.COLOR,0,p)):(x[0]=at,x[1]=ft,x[2]=Je,x[3]=Ze,C.clearBufferiv(C.COLOR,0,x))}else ye|=C.COLOR_BUFFER_BIT}ue&&(ye|=C.DEPTH_BUFFER_BIT),ve&&(ye|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Se.dispose(),Be.dispose(),oe.dispose(),w.dispose(),te.dispose(),ne.dispose(),Ut.dispose(),j.dispose(),xe.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Td),ge.removeEventListener("sessionend",Sd),Ks.stop()};function Ee(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let L=fe.autoReset,ue=Ce.enabled,ve=Ce.autoUpdate,ye=Ce.needsUpdate,he=Ce.type;Te(),fe.autoReset=L,Ce.enabled=ue,Ce.autoUpdate=ve,Ce.needsUpdate=ye,Ce.type=he}function Ue(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ht(L){let ue=L.target;ue.removeEventListener("dispose",ht),Kt(ue)}function Kt(L){Ln(L),oe.remove(L)}function Ln(L){let ue=oe.get(L).programs;ue!==void 0&&(ue.forEach(function(ve){xe.releaseProgram(ve)}),L.isShaderMaterial&&xe.releaseShaderCache(L))}this.renderBufferDirect=function(L,ue,ve,ye,he,Le){ue===null&&(ue=le);let ke=he.isMesh&&he.matrixWorld.determinant()<0,$e=Bg(L,ue,ve,ye,he);ce.setMaterial(ye,ke);let Ze=ve.index,at=1;if(ye.wireframe===!0){if(Ze=me.getWireframeAttribute(ve),Ze===void 0)return;at=2}let ft=ve.drawRange,Je=ve.attributes.position,yt=ft.start*at,Bt=(ft.start+ft.count)*at;Le!==null&&(yt=Math.max(yt,Le.start*at),Bt=Math.min(Bt,(Le.start+Le.count)*at)),Ze!==null?(yt=Math.max(yt,0),Bt=Math.min(Bt,Ze.count)):Je!=null&&(yt=Math.max(yt,0),Bt=Math.min(Bt,Je.count));let Vt=Bt-yt;if(Vt<0||Vt===1/0)return;Ut.setup(he,ye,$e,ve,Ze);let $n,St=He;if(Ze!==null&&($n=re.get(Ze),St=ct,St.setIndex($n)),he.isMesh)ye.wireframe===!0?(ce.setLineWidth(ye.wireframeLinewidth*K()),St.setMode(C.LINES)):St.setMode(C.TRIANGLES);else if(he.isLine){let Qe=ye.linewidth;Qe===void 0&&(Qe=1),ce.setLineWidth(Qe*K()),he.isLineSegments?St.setMode(C.LINES):he.isLineLoop?St.setMode(C.LINE_LOOP):St.setMode(C.LINE_STRIP)}else he.isPoints?St.setMode(C.POINTS):he.isSprite&&St.setMode(C.TRIANGLES);if(he.isBatchedMesh)if(he._multiDrawInstances!==null)St.renderMultiDrawInstances(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount,he._multiDrawInstances);else if(F.get("WEBGL_multi_draw"))St.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let Qe=he._multiDrawStarts,ns=he._multiDrawCounts,At=he._multiDrawCount,Ti=Ze?re.get(Ze).bytesPerElement:1,Dr=oe.get(ye).currentProgram.getUniforms();for(let ni=0;ni<At;ni++)Dr.setValue(C,"_gl_DrawID",ni),St.render(Qe[ni]/Ti,ns[ni])}else if(he.isInstancedMesh)St.renderInstances(yt,Vt,he.count);else if(ve.isInstancedBufferGeometry){let Qe=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,ns=Math.min(ve.instanceCount,Qe);St.renderInstances(yt,Vt,ns)}else St.render(yt,Vt)};function Pt(L,ue,ve){L.transparent===!0&&L.side===Qt&&L.forceSinglePass===!1?(L.side=Nn,L.needsUpdate=!0,Xa(L,ue,ve),L.side=Ls,L.needsUpdate=!0,Xa(L,ue,ve),L.side=Qt):Xa(L,ue,ve)}this.compile=function(L,ue,ve=null){ve===null&&(ve=L),g=Be.get(ve),g.init(ue),y.push(g),ve.traverseVisible(function(he){he.isLight&&he.layers.test(ue.layers)&&(g.pushLight(he),he.castShadow&&g.pushShadow(he))}),L!==ve&&L.traverseVisible(function(he){he.isLight&&he.layers.test(ue.layers)&&(g.pushLight(he),he.castShadow&&g.pushShadow(he))}),g.setupLights();let ye=new Set;return L.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let Le=he.material;if(Le)if(Array.isArray(Le))for(let ke=0;ke<Le.length;ke++){let $e=Le[ke];Pt($e,ve,he),ye.add($e)}else Pt(Le,ve,he),ye.add(Le)}),y.pop(),g=null,ye},this.compileAsync=function(L,ue,ve=null){let ye=this.compile(L,ue,ve);return new Promise(he=>{function Le(){if(ye.forEach(function(ke){oe.get(ke).currentProgram.isReady()&&ye.delete(ke)}),ye.size===0){he(L);return}setTimeout(Le,10)}F.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let wi=null;function ts(L){wi&&wi(L)}function Td(){Ks.stop()}function Sd(){Ks.start()}let Ks=new cm;Ks.setAnimationLoop(ts),typeof self<"u"&&Ks.setContext(self),this.setAnimationLoop=function(L){wi=L,ge.setAnimationLoop(L),L===null?Ks.stop():Ks.start()},ge.addEventListener("sessionstart",Td),ge.addEventListener("sessionend",Sd),this.render=function(L,ue){if(ue!==void 0&&ue.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ue.parent===null&&ue.matrixWorldAutoUpdate===!0&&ue.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(ue),ue=ge.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,ue,D),g=Be.get(L,y.length),g.init(ue),y.push(g),ae.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),k.setFromProjectionMatrix(ae),G=this.localClippingEnabled,Q=be.init(this.clippingPlanes,G),m=Se.get(L,_.length),m.init(),_.push(m),ge.enabled===!0&&ge.isPresenting===!0){let Le=v.xr.getDepthSensingMesh();Le!==null&&eu(Le,ue,-1/0,v.sortObjects)}eu(L,ue,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(O,S),ie=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,ie&&ze.addToRenderList(m,L),this.info.render.frame++,Q===!0&&be.beginShadows();let ve=g.state.shadowsArray;Ce.render(ve,L,ue),Q===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let ye=m.opaque,he=m.transmissive;if(g.setupLights(),ue.isArrayCamera){let Le=ue.cameras;if(he.length>0)for(let ke=0,$e=Le.length;ke<$e;ke++){let Ze=Le[ke];Rd(ye,he,L,Ze)}ie&&ze.render(L);for(let ke=0,$e=Le.length;ke<$e;ke++){let Ze=Le[ke];Ad(m,L,Ze,Ze.viewport)}}else he.length>0&&Rd(ye,he,L,ue),ie&&ze.render(L),Ad(m,L,ue);D!==null&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),L.isScene===!0&&L.onAfterRender(v,L,ue),Ut.resetDefaultState(),T=-1,E=null,y.pop(),y.length>0?(g=y[y.length-1],Q===!0&&be.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function eu(L,ue,ve,ye){if(L.visible===!1)return;if(L.layers.test(ue.layers)){if(L.isGroup)ve=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ue);else if(L.isLight)g.pushLight(L),L.castShadow&&g.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||k.intersectsSprite(L)){ye&&se.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ae);let ke=ne.update(L),$e=L.material;$e.visible&&m.push(L,ke,$e,ve,se.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||k.intersectsObject(L))){let ke=ne.update(L),$e=L.material;if(ye&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),se.copy(L.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),se.copy(ke.boundingSphere.center)),se.applyMatrix4(L.matrixWorld).applyMatrix4(ae)),Array.isArray($e)){let Ze=ke.groups;for(let at=0,ft=Ze.length;at<ft;at++){let Je=Ze[at],yt=$e[Je.materialIndex];yt&&yt.visible&&m.push(L,ke,yt,ve,se.z,Je)}}else $e.visible&&m.push(L,ke,$e,ve,se.z,null)}}let Le=L.children;for(let ke=0,$e=Le.length;ke<$e;ke++)eu(Le[ke],ue,ve,ye)}function Ad(L,ue,ve,ye){let he=L.opaque,Le=L.transmissive,ke=L.transparent;g.setupLightsView(ve),Q===!0&&be.setGlobalState(v.clippingPlanes,ve),ye&&ce.viewport(I.copy(ye)),he.length>0&&qa(he,ue,ve),Le.length>0&&qa(Le,ue,ve),ke.length>0&&qa(ke,ue,ve),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Rd(L,ue,ve,ye){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ye.id]===void 0&&(g.state.transmissionRenderTarget[ye.id]=new Wn(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?li:Pi,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let Le=g.state.transmissionRenderTarget[ye.id],ke=ye.viewport||I;Le.setSize(ke.z,ke.w);let $e=v.getRenderTarget();v.setRenderTarget(Le),v.getClearColor(Z),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),ie&&ze.render(ve);let Ze=v.toneMapping;v.toneMapping=Is;let at=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),g.setupLightsView(ye),Q===!0&&be.setGlobalState(v.clippingPlanes,ye),qa(L,ve,ye),A.updateMultisampleRenderTarget(Le),A.updateRenderTargetMipmap(Le),F.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Je=0,yt=ue.length;Je<yt;Je++){let Bt=ue[Je],Vt=Bt.object,$n=Bt.geometry,St=Bt.material,Qe=Bt.group;if(St.side===Qt&&Vt.layers.test(ye.layers)){let ns=St.side;St.side=Nn,St.needsUpdate=!0,Cd(Vt,ve,ye,$n,St,Qe),St.side=ns,St.needsUpdate=!0,ft=!0}}ft===!0&&(A.updateMultisampleRenderTarget(Le),A.updateRenderTargetMipmap(Le))}v.setRenderTarget($e),v.setClearColor(Z,z),at!==void 0&&(ye.viewport=at),v.toneMapping=Ze}function qa(L,ue,ve){let ye=ue.isScene===!0?ue.overrideMaterial:null;for(let he=0,Le=L.length;he<Le;he++){let ke=L[he],$e=ke.object,Ze=ke.geometry,at=ye===null?ke.material:ye,ft=ke.group;$e.layers.test(ve.layers)&&Cd($e,ue,ve,Ze,at,ft)}}function Cd(L,ue,ve,ye,he,Le){L.onBeforeRender(v,ue,ve,ye,he,Le),L.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),he.onBeforeRender(v,ue,ve,ye,L,Le),he.transparent===!0&&he.side===Qt&&he.forceSinglePass===!1?(he.side=Nn,he.needsUpdate=!0,v.renderBufferDirect(ve,ue,ye,he,L,Le),he.side=Ls,he.needsUpdate=!0,v.renderBufferDirect(ve,ue,ye,he,L,Le),he.side=Qt):v.renderBufferDirect(ve,ue,ye,he,L,Le),L.onAfterRender(v,ue,ve,ye,he,Le)}function Xa(L,ue,ve){ue.isScene!==!0&&(ue=le);let ye=oe.get(L),he=g.state.lights,Le=g.state.shadowsArray,ke=he.state.version,$e=xe.getParameters(L,he.state,Le,ue,ve),Ze=xe.getProgramCacheKey($e),at=ye.programs;ye.environment=L.isMeshStandardMaterial?ue.environment:null,ye.fog=ue.fog,ye.envMap=(L.isMeshStandardMaterial?te:w).get(L.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&L.envMap===null?ue.environmentRotation:L.envMapRotation,at===void 0&&(L.addEventListener("dispose",ht),at=new Map,ye.programs=at);let ft=at.get(Ze);if(ft!==void 0){if(ye.currentProgram===ft&&ye.lightsStateVersion===ke)return Id(L,$e),ft}else $e.uniforms=xe.getUniforms(L),L.onBeforeCompile($e,v),ft=xe.acquireProgram($e,Ze),at.set(Ze,ft),ye.uniforms=$e.uniforms;let Je=ye.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Je.clippingPlanes=be.uniform),Id(L,$e),ye.needsLights=Hg(L),ye.lightsStateVersion=ke,ye.needsLights&&(Je.ambientLightColor.value=he.state.ambient,Je.lightProbe.value=he.state.probe,Je.directionalLights.value=he.state.directional,Je.directionalLightShadows.value=he.state.directionalShadow,Je.spotLights.value=he.state.spot,Je.spotLightShadows.value=he.state.spotShadow,Je.rectAreaLights.value=he.state.rectArea,Je.ltc_1.value=he.state.rectAreaLTC1,Je.ltc_2.value=he.state.rectAreaLTC2,Je.pointLights.value=he.state.point,Je.pointLightShadows.value=he.state.pointShadow,Je.hemisphereLights.value=he.state.hemi,Je.directionalShadowMap.value=he.state.directionalShadowMap,Je.directionalShadowMatrix.value=he.state.directionalShadowMatrix,Je.spotShadowMap.value=he.state.spotShadowMap,Je.spotLightMatrix.value=he.state.spotLightMatrix,Je.spotLightMap.value=he.state.spotLightMap,Je.pointShadowMap.value=he.state.pointShadowMap,Je.pointShadowMatrix.value=he.state.pointShadowMatrix),ye.currentProgram=ft,ye.uniformsList=null,ft}function Pd(L){if(L.uniformsList===null){let ue=L.currentProgram.getUniforms();L.uniformsList=eo.seqWithValue(ue.seq,L.uniforms)}return L.uniformsList}function Id(L,ue){let ve=oe.get(L);ve.outputColorSpace=ue.outputColorSpace,ve.batching=ue.batching,ve.batchingColor=ue.batchingColor,ve.instancing=ue.instancing,ve.instancingColor=ue.instancingColor,ve.instancingMorph=ue.instancingMorph,ve.skinning=ue.skinning,ve.morphTargets=ue.morphTargets,ve.morphNormals=ue.morphNormals,ve.morphColors=ue.morphColors,ve.morphTargetsCount=ue.morphTargetsCount,ve.numClippingPlanes=ue.numClippingPlanes,ve.numIntersection=ue.numClipIntersection,ve.vertexAlphas=ue.vertexAlphas,ve.vertexTangents=ue.vertexTangents,ve.toneMapping=ue.toneMapping}function Bg(L,ue,ve,ye,he){ue.isScene!==!0&&(ue=le),A.resetTextureUnits();let Le=ue.fog,ke=ye.isMeshStandardMaterial?ue.environment:null,$e=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:po,Ze=(ye.isMeshStandardMaterial?te:w).get(ye.envMap||ke),at=ye.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,ft=!!ve.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),Je=!!ve.morphAttributes.position,yt=!!ve.morphAttributes.normal,Bt=!!ve.morphAttributes.color,Vt=Is;ye.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Vt=v.toneMapping);let $n=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,St=$n!==void 0?$n.length:0,Qe=oe.get(ye),ns=g.state.lights;if(Q===!0&&(G===!0||L!==E)){let pi=L===E&&ye.id===T;be.setState(ye,L,pi)}let At=!1;ye.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==ns.state.version||Qe.outputColorSpace!==$e||he.isBatchedMesh&&Qe.batching===!1||!he.isBatchedMesh&&Qe.batching===!0||he.isBatchedMesh&&Qe.batchingColor===!0&&he.colorTexture===null||he.isBatchedMesh&&Qe.batchingColor===!1&&he.colorTexture!==null||he.isInstancedMesh&&Qe.instancing===!1||!he.isInstancedMesh&&Qe.instancing===!0||he.isSkinnedMesh&&Qe.skinning===!1||!he.isSkinnedMesh&&Qe.skinning===!0||he.isInstancedMesh&&Qe.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&Qe.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&Qe.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&Qe.instancingMorph===!1&&he.morphTexture!==null||Qe.envMap!==Ze||ye.fog===!0&&Qe.fog!==Le||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==be.numPlanes||Qe.numIntersection!==be.numIntersection)||Qe.vertexAlphas!==at||Qe.vertexTangents!==ft||Qe.morphTargets!==Je||Qe.morphNormals!==yt||Qe.morphColors!==Bt||Qe.toneMapping!==Vt||Qe.morphTargetsCount!==St)&&(At=!0):(At=!0,Qe.__version=ye.version);let Ti=Qe.currentProgram;At===!0&&(Ti=Xa(ye,ue,he));let Dr=!1,ni=!1,Fo=!1,Gt=Ti.getUniforms(),Gi=Qe.uniforms;if(ce.useProgram(Ti.program)&&(Dr=!0,ni=!0,Fo=!0),ye.id!==T&&(T=ye.id,ni=!0),Dr||E!==L){ce.buffers.depth.getReversed()?($.copy(L.projectionMatrix),C1($),P1($),Gt.setValue(C,"projectionMatrix",$)):Gt.setValue(C,"projectionMatrix",L.projectionMatrix),Gt.setValue(C,"viewMatrix",L.matrixWorldInverse);let Ms=Gt.map.cameraPosition;Ms!==void 0&&Ms.setValue(C,q.setFromMatrixPosition(L.matrixWorld)),J.logarithmicDepthBuffer&&Gt.setValue(C,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&Gt.setValue(C,"isOrthographic",L.isOrthographicCamera===!0),E!==L&&(E=L,ni=!0,Fo=!0)}if(he.isSkinnedMesh){Gt.setOptional(C,he,"bindMatrix"),Gt.setOptional(C,he,"bindMatrixInverse");let pi=he.skeleton;pi&&(pi.boneTexture===null&&pi.computeBoneTexture(),Gt.setValue(C,"boneTexture",pi.boneTexture,A))}he.isBatchedMesh&&(Gt.setOptional(C,he,"batchingTexture"),Gt.setValue(C,"batchingTexture",he._matricesTexture,A),Gt.setOptional(C,he,"batchingIdTexture"),Gt.setValue(C,"batchingIdTexture",he._indirectTexture,A),Gt.setOptional(C,he,"batchingColorTexture"),he._colorsTexture!==null&&Gt.setValue(C,"batchingColorTexture",he._colorsTexture,A));let Bo=ve.morphAttributes;if((Bo.position!==void 0||Bo.normal!==void 0||Bo.color!==void 0)&&We.update(he,ve,Ti),(ni||Qe.receiveShadow!==he.receiveShadow)&&(Qe.receiveShadow=he.receiveShadow,Gt.setValue(C,"receiveShadow",he.receiveShadow)),ye.isMeshGouraudMaterial&&ye.envMap!==null&&(Gi.envMap.value=Ze,Gi.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),ye.isMeshStandardMaterial&&ye.envMap===null&&ue.environment!==null&&(Gi.envMapIntensity.value=ue.environmentIntensity),ni&&(Gt.setValue(C,"toneMappingExposure",v.toneMappingExposure),Qe.needsLights&&Og(Gi,Fo),Le&&ye.fog===!0&&_e.refreshFogUniforms(Gi,Le),_e.refreshMaterialUniforms(Gi,ye,B,X,g.state.transmissionRenderTarget[L.id]),eo.upload(C,Pd(Qe),Gi,A)),ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(eo.upload(C,Pd(Qe),Gi,A),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&Gt.setValue(C,"center",he.center),Gt.setValue(C,"modelViewMatrix",he.modelViewMatrix),Gt.setValue(C,"normalMatrix",he.normalMatrix),Gt.setValue(C,"modelMatrix",he.matrixWorld),ye.isShaderMaterial||ye.isRawShaderMaterial){let pi=ye.uniformsGroups;for(let Ms=0,bs=pi.length;Ms<bs;Ms++){let Ld=pi[Ms];j.update(Ld,Ti),j.bind(Ld,Ti)}}return Ti}function Og(L,ue){L.ambientLightColor.needsUpdate=ue,L.lightProbe.needsUpdate=ue,L.directionalLights.needsUpdate=ue,L.directionalLightShadows.needsUpdate=ue,L.pointLights.needsUpdate=ue,L.pointLightShadows.needsUpdate=ue,L.spotLights.needsUpdate=ue,L.spotLightShadows.needsUpdate=ue,L.rectAreaLights.needsUpdate=ue,L.hemisphereLights.needsUpdate=ue}function Hg(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(L,ue,ve){oe.get(L.texture).__webglTexture=ue,oe.get(L.depthTexture).__webglTexture=ve;let ye=oe.get(L);ye.__hasExternalTextures=!0,ye.__autoAllocateDepthBuffer=ve===void 0,ye.__autoAllocateDepthBuffer||F.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ye.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,ue){let ve=oe.get(L);ve.__webglFramebuffer=ue,ve.__useDefaultFramebuffer=ue===void 0},this.setRenderTarget=function(L,ue=0,ve=0){D=L,M=ue,R=ve;let ye=!0,he=null,Le=!1,ke=!1;if(L){let Ze=oe.get(L);if(Ze.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(C.FRAMEBUFFER,null),ye=!1;else if(Ze.__webglFramebuffer===void 0)A.setupRenderTarget(L);else if(Ze.__hasExternalTextures)A.rebindTextures(L,oe.get(L.texture).__webglTexture,oe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Je=L.depthTexture;if(Ze.__boundDepthTexture!==Je){if(Je!==null&&oe.has(Je)&&(L.width!==Je.image.width||L.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(L)}}let at=L.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(ke=!0);let ft=oe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ft[ue])?he=ft[ue][ve]:he=ft[ue],Le=!0):L.samples>0&&A.useMultisampledRTT(L)===!1?he=oe.get(L).__webglMultisampledFramebuffer:Array.isArray(ft)?he=ft[ve]:he=ft,I.copy(L.viewport),H.copy(L.scissor),Y=L.scissorTest}else I.copy(N).multiplyScalar(B).floor(),H.copy(P).multiplyScalar(B).floor(),Y=ee;if(ce.bindFramebuffer(C.FRAMEBUFFER,he)&&ye&&ce.drawBuffers(L,he),ce.viewport(I),ce.scissor(H),ce.setScissorTest(Y),Le){let Ze=oe.get(L.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ze.__webglTexture,ve)}else if(ke){let Ze=oe.get(L.texture),at=ue||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ze.__webglTexture,ve||0,at)}T=-1},this.readRenderTargetPixels=function(L,ue,ve,ye,he,Le,ke){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=oe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ke!==void 0&&($e=$e[ke]),$e){ce.bindFramebuffer(C.FRAMEBUFFER,$e);try{let Ze=L.texture,at=Ze.format,ft=Ze.type;if(!J.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ue>=0&&ue<=L.width-ye&&ve>=0&&ve<=L.height-he&&C.readPixels(ue,ve,ye,he,it.convert(at),it.convert(ft),Le)}finally{let Ze=D!==null?oe.get(D).__webglFramebuffer:null;ce.bindFramebuffer(C.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(L,ue,ve,ye,he,Le,ke){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=oe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ke!==void 0&&($e=$e[ke]),$e){let Ze=L.texture,at=Ze.format,ft=Ze.type;if(!J.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ue>=0&&ue<=L.width-ye&&ve>=0&&ve<=L.height-he){ce.bindFramebuffer(C.FRAMEBUFFER,$e);let Je=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Je),C.bufferData(C.PIXEL_PACK_BUFFER,Le.byteLength,C.STREAM_READ),C.readPixels(ue,ve,ye,he,it.convert(at),it.convert(ft),0);let yt=D!==null?oe.get(D).__webglFramebuffer:null;ce.bindFramebuffer(C.FRAMEBUFFER,yt);let Bt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await R1(C,Bt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Je),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Le),C.deleteBuffer(Je),C.deleteSync(Bt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,ue=null,ve=0){L.isTexture!==!0&&(Yo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ue=arguments[0]||null,L=arguments[1]);let ye=Math.pow(2,-ve),he=Math.floor(L.image.width*ye),Le=Math.floor(L.image.height*ye),ke=ue!==null?ue.x:0,$e=ue!==null?ue.y:0;A.setTexture2D(L,0),C.copyTexSubImage2D(C.TEXTURE_2D,ve,0,0,ke,$e,he,Le),ce.unbindTexture()},this.copyTextureToTexture=function(L,ue,ve=null,ye=null,he=0){L.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture function signature has changed."),ye=arguments[0]||null,L=arguments[1],ue=arguments[2],he=arguments[3]||0,ve=null);let Le,ke,$e,Ze,at,ft,Je,yt,Bt,Vt=L.isCompressedTexture?L.mipmaps[he]:L.image;ve!==null?(Le=ve.max.x-ve.min.x,ke=ve.max.y-ve.min.y,$e=ve.isBox3?ve.max.z-ve.min.z:1,Ze=ve.min.x,at=ve.min.y,ft=ve.isBox3?ve.min.z:0):(Le=Vt.width,ke=Vt.height,$e=Vt.depth||1,Ze=0,at=0,ft=0),ye!==null?(Je=ye.x,yt=ye.y,Bt=ye.z):(Je=0,yt=0,Bt=0);let $n=it.convert(ue.format),St=it.convert(ue.type),Qe;ue.isData3DTexture?(A.setTexture3D(ue,0),Qe=C.TEXTURE_3D):ue.isDataArrayTexture||ue.isCompressedArrayTexture?(A.setTexture2DArray(ue,0),Qe=C.TEXTURE_2D_ARRAY):(A.setTexture2D(ue,0),Qe=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,ue.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,ue.unpackAlignment);let ns=C.getParameter(C.UNPACK_ROW_LENGTH),At=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ti=C.getParameter(C.UNPACK_SKIP_PIXELS),Dr=C.getParameter(C.UNPACK_SKIP_ROWS),ni=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Vt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Vt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ze),C.pixelStorei(C.UNPACK_SKIP_ROWS,at),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ft);let Fo=L.isDataArrayTexture||L.isData3DTexture,Gt=ue.isDataArrayTexture||ue.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let Gi=oe.get(L),Bo=oe.get(ue),pi=oe.get(Gi.__renderTarget),Ms=oe.get(Bo.__renderTarget);ce.bindFramebuffer(C.READ_FRAMEBUFFER,pi.__webglFramebuffer),ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ms.__webglFramebuffer);for(let bs=0;bs<$e;bs++)Fo&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,oe.get(L).__webglTexture,he,ft+bs),L.isDepthTexture?(Gt&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,oe.get(ue).__webglTexture,he,Bt+bs),C.blitFramebuffer(Ze,at,Le,ke,Je,yt,Le,ke,C.DEPTH_BUFFER_BIT,C.NEAREST)):Gt?C.copyTexSubImage3D(Qe,he,Je,yt,Bt+bs,Ze,at,Le,ke):C.copyTexSubImage2D(Qe,he,Je,yt,Bt+bs,Ze,at,Le,ke);ce.bindFramebuffer(C.READ_FRAMEBUFFER,null),ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Gt?L.isDataTexture||L.isData3DTexture?C.texSubImage3D(Qe,he,Je,yt,Bt,Le,ke,$e,$n,St,Vt.data):ue.isCompressedArrayTexture?C.compressedTexSubImage3D(Qe,he,Je,yt,Bt,Le,ke,$e,$n,Vt.data):C.texSubImage3D(Qe,he,Je,yt,Bt,Le,ke,$e,$n,St,Vt):L.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,he,Je,yt,Le,ke,$n,St,Vt.data):L.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,he,Je,yt,Vt.width,Vt.height,$n,Vt.data):C.texSubImage2D(C.TEXTURE_2D,he,Je,yt,Le,ke,$n,St,Vt);C.pixelStorei(C.UNPACK_ROW_LENGTH,ns),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,At),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ti),C.pixelStorei(C.UNPACK_SKIP_ROWS,Dr),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ni),he===0&&ue.generateMipmaps&&C.generateMipmap(Qe),ce.unbindTexture()},this.copyTextureToTexture3D=function(L,ue,ve=null,ye=null,he=0){return L.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ve=arguments[0]||null,ye=arguments[1]||null,L=arguments[2],ue=arguments[3],he=arguments[4]||0),Yo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,ue,ve,ye,he)},this.initRenderTarget=function(L){oe.get(L).__webglFramebuffer===void 0&&A.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?A.setTextureCube(L,0):L.isData3DTexture?A.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?A.setTexture2DArray(L,0):A.setTexture2D(L,0),ce.unbindTexture()},this.resetState=function(){M=0,R=0,D=null,ce.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}},Fc=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},zs=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=class extends Tn{constructor(e=null,t=1,i=1,s,r,o,a,c,u=oi,h=oi,l,f){super(null,o,a,c,u,h,s,r,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Di=class extends It{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$r=new tt,Lp=new tt,pc=[],Dp=new Ii,A_=new tt,Wo=new je,qo=new Li,Rn=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,A_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$r),Dp.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(Dp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$r),qo.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qo.copy(this.boundingSphere),qo.applyMatrix4(i),e.ray.intersectsSphere(qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),Lp.multiplyMatrices(i,$r),Wo.matrixWorld=Lp,Wo.raycast(e,pc);for(let o=0,a=pc.length;o<a;o++){let c=pc[o];c.instanceId=r,c.object=this,t.push(c)}pc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ai(new Float32Array(s*this.count),s,this.count,gr,qi));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<i.length;u++)o+=i[u];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},ia=class extends Xi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bc=new W,Oc=new W,Up=new tt,Xo=new ea,mc=new Li,Iu=new W,Np=new W,Fh=class extends Sn{constructor(e=new st,t=new ia){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Bc.fromBufferAttribute(t,s-1),Oc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Bc.distanceTo(Oc);e.setAttribute("lineDistance",new Oe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mc.copy(i.boundingSphere),mc.applyMatrix4(s),mc.radius+=r,e.ray.intersectsSphere(mc)===!1)return;Up.copy(s).invert(),Xo.copy(e.ray).applyMatrix4(Up);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=u){let g=h.getX(x),_=h.getX(x+1),y=gc(this,e,Xo,c,g,_);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=gc(this,e,Xo,c,x,m);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=u){let g=gc(this,e,Xo,c,x,x+1);g&&t.push(g)}if(this.isLineLoop){let x=gc(this,e,Xo,c,p-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};zp=new W,Fp=new W,uo=class extends Fh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)zp.fromBufferAttribute(t,s),Fp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+zp.distanceTo(Fp);e.setAttribute("lineDistance",new Oe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Bh=class extends Xi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bp=new tt,Oh=new ea,xc=new Li,vc=new W,sa=class extends Sn{constructor(e=new st,t=new Bh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,e.ray.intersectsSphere(xc)===!1)return;Bp.copy(s).invert(),Oh.copy(e.ray).applyMatrix4(Bp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=i.index,l=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let m=u.getX(p);vc.fromBufferAttribute(l,m),Op(vc,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,x=d;p<x;p++)vc.fromBufferAttribute(l,p),Op(vc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ci=class extends Tn{constructor(e,t,i,s,r,o,a,c,u){super(e,t,i,s,r,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,u;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),u=i[s]-o,u<0)a=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Re:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new W,s=[],r=[],o=[],a=new W,c=new tt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new W)}r[0]=new W,o[0]=new W;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),l=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=u&&(u=h,i.set(1,0,0)),l<=u&&(u=l,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(bn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(bn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ra=class extends xi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Re){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=c-this.aX,d=u-this.aY;c=f*h-d*l+this.aX,u=f*l+d*h+this.aY}return i.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hh=class extends ra{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};yc=new W,Lu=new xf,Du=new xf,Uu=new xf,oa=class extends xi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new W){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let u,h;this.closed||a>0?u=s[(a-1)%r]:(yc.subVectors(s[0],s[1]).add(s[0]),u=yc);let l=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(yc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(l),d),x=Math.pow(l.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Lu.initNonuniformCatmullRom(u.x,l.x,f.x,h.x,p,x,m),Du.initNonuniformCatmullRom(u.y,l.y,f.y,h.y,p,x,m),Uu.initNonuniformCatmullRom(u.z,l.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Lu.initCatmullRom(u.x,l.x,f.x,h.x,this.tension),Du.initCatmullRom(u.y,l.y,f.y,h.y,this.tension),Uu.initCatmullRom(u.z,l.z,f.z,h.z,this.tension));return i.set(Lu.calc(c),Du.calc(c),Uu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Hc=class extends xi{constructor(e=new Re,t=new Re,i=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Re){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(jo(e,s.x,r.x,o.x,a.x),jo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kh=class extends xi{constructor(e=new W,t=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(jo(e,s.x,r.x,o.x,a.x),jo(e,s.y,r.y,o.y,a.y),jo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kc=class extends xi{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vh=class extends xi{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vc=class extends xi{constructor(e=new Re,t=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Re){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends xi{constructor(e=new W,t=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y),Jo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wc=class extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],u=s[o],h=s[o>s.length-2?s.length-1:o+1],l=s[o>s.length-3?s.length-1:o+2];return i.set(Hp(a,c.x,u.x,h.x,l.x),Hp(a,c.y,u.y,h.y,l.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},qc=Object.freeze({__proto__:null,ArcCurve:Hh,CatmullRomCurve3:oa,CubicBezierCurve:Hc,CubicBezierCurve3:kh,EllipseCurve:ra,LineCurve:kc,LineCurve3:Vh,QuadraticBezierCurve:Vc,QuadraticBezierCurve3:Gc,SplineCurve:Wc}),Gh=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),u=c===0?0:1-o/c;return a.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let u=0;u<c.length;u++){let h=c[u];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new qc[s.type]().fromJSON(s))}return this}},ur=class extends Gh{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new kc(this.currentPoint.clone(),new Re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Vc(this.currentPoint.clone(),new Re(e,t),new Re(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Hc(this.currentPoint.clone(),new Re(e,t),new Re(i,s),new Re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Wc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let u=new ra(e,t,i,s,r,o,a,c);if(this.curves.length>0){let l=u.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hr=class n extends st{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=bn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],u=[],h=1/t,l=new W,f=new Re,d=new W,p=new W,x=new W,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=t;_++){let y=i+_*h*s,v=Math.sin(y),b=Math.cos(y);for(let M=0;M<=e.length-1;M++){l.x=e[M].x*v,l.y=e[M].y,l.z=e[M].x*b,o.push(l.x,l.y,l.z),f.x=_/t,f.y=M/(e.length-1),a.push(f.x,f.y);let R=c[3*M+0]*v,D=c[3*M+1],T=c[3*M+0]*b;u.push(R,D,T)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,b=v,M=v+e.length,R=v+e.length+1,D=v+1;r.push(b,M,D),r.push(R,D,M)}this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("uv",new Oe(a,2)),this.setAttribute("normal",new Oe(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ot=class n extends hr{constructor(e=1,t=1,i=4,s=8){let r=new ur;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Yt=class n extends st{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],l=[],f=[],d=[],p=0,x=[],m=i/2,g=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(d,2));function _(){let v=new W,b=new W,M=0,R=(t-e)/i;for(let D=0;D<=r;D++){let T=[],E=D/r,I=E*(t-e)+e;for(let H=0;H<=s;H++){let Y=H/s,Z=Y*c+a,z=Math.sin(Z),U=Math.cos(Z);b.x=I*z,b.y=-E*i+m,b.z=I*U,l.push(b.x,b.y,b.z),v.set(z,R,U).normalize(),f.push(v.x,v.y,v.z),d.push(Y,1-E),T.push(p++)}x.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){let E=x[T][D],I=x[T+1][D],H=x[T+1][D+1],Y=x[T][D+1];(e>0||T!==0)&&(h.push(E,I,Y),M+=3),(t>0||T!==r-1)&&(h.push(I,H,Y),M+=3)}u.addGroup(g,M,0),g+=M}function y(v){let b=p,M=new Re,R=new W,D=0,T=v===!0?e:t,E=v===!0?1:-1;for(let H=1;H<=s;H++)l.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),p++;let I=p;for(let H=0;H<=s;H++){let Z=H/s*c+a,z=Math.cos(Z),U=Math.sin(Z);R.x=T*U,R.y=m*E,R.z=T*z,l.push(R.x,R.y,R.z),f.push(0,E,0),M.x=z*.5+.5,M.y=U*.5*E+.5,d.push(M.x,M.y),p++}for(let H=0;H<s;H++){let Y=b+H,Z=I+H;v===!0?h.push(Z,Z+1,Y):h.push(Z+1,Z,Y),D+=3}u.addGroup(g,D,v===!0?1:2),g+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fr=class n extends Yt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xc=class n extends st{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),u(i),h(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new W,v=new W,b=new W;for(let M=0;M<t.length;M+=3)d(t[M+0],y),d(t[M+1],v),d(t[M+2],b),c(y,v,b,_)}function c(_,y,v,b){let M=b+1,R=[];for(let D=0;D<=M;D++){R[D]=[];let T=_.clone().lerp(v,D/M),E=y.clone().lerp(v,D/M),I=M-D;for(let H=0;H<=I;H++)H===0&&D===M?R[D][H]=T:R[D][H]=T.clone().lerp(E,H/I)}for(let D=0;D<M;D++)for(let T=0;T<2*(M-D)-1;T++){let E=Math.floor(T/2);T%2===0?(f(R[D][E+1]),f(R[D+1][E]),f(R[D][E])):(f(R[D][E+1]),f(R[D+1][E+1]),f(R[D+1][E]))}}function u(_){let y=new W;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new W;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=m(_)/2/Math.PI+.5,b=g(_)/Math.PI+.5;o.push(v,1-b)}p(),l()}function l(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],b=o[_+4],M=Math.max(y,v,b),R=Math.min(y,v,b);M>.9&&R<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function p(){let _=new W,y=new W,v=new W,b=new W,M=new Re,R=new Re,D=new Re;for(let T=0,E=0;T<r.length;T+=9,E+=6){_.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),M.set(o[E+0],o[E+1]),R.set(o[E+2],o[E+3]),D.set(o[E+4],o[E+5]),b.copy(_).add(y).add(v).divideScalar(3);let I=m(b);x(M,E+0,_,I),x(R,E+2,y,I),x(D,E+4,v,I)}}function x(_,y,v,b){b<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},vi=class extends ur{constructor(e){super(e),this.uuid=mo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ur().fromJSON(s))}return this}},N_={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=dm(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,u,h,l,f,d;if(i&&(r=H_(n,e,r,t)),n.length>80*t){a=u=n[0],c=h=n[1];for(let p=t;p<s;p+=t)l=n[p],f=n[p+1],l<a&&(a=l),f<c&&(c=f),l>u&&(u=l),f>h&&(h=f);d=Math.max(u-a,h-c),d=d!==0?32767/d:0}return aa(r,o,t,a,c,d,0),o}};gi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Vp(e),Gp(i,e);let o=e.length;t.forEach(Vp);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Gp(i,t[c]);let a=N_.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};Ui=class n extends st{constructor(e=new vi([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let u=e[a];o(u)}this.setAttribute("position",new Oe(s,3)),this.setAttribute("uv",new Oe(r,2)),this.computeVertexNormals();function o(a){let c=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,l=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:K_,y,v=!1,b,M,R,D;g&&(y=g.getSpacedPoints(h),v=!0,f=!1,b=g.computeFrenetFrames(h,!1),M=new W,R=new W,D=new W),f||(m=0,d=0,p=0,x=0);let T=a.extractPoints(u),E=T.shape,I=T.holes;if(!gi.isClockWise(E)){E=E.reverse();for(let ie=0,K=I.length;ie<K;ie++){let C=I[ie];gi.isClockWise(C)&&(I[ie]=C.reverse())}}let Y=gi.triangulateShape(E,I),Z=E;for(let ie=0,K=I.length;ie<K;ie++){let C=I[ie];E=E.concat(C)}function z(ie,K,C){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(K,C)}let U=E.length,X=Y.length;function B(ie,K,C){let pe,F,J,ce=ie.x-K.x,fe=ie.y-K.y,oe=C.x-ie.x,A=C.y-ie.y,w=ce*ce+fe*fe,te=ce*A-fe*oe;if(Math.abs(te)>Number.EPSILON){let re=Math.sqrt(w),me=Math.sqrt(oe*oe+A*A),ne=K.x-fe/re,xe=K.y+ce/re,_e=C.x-A/me,Se=C.y+oe/me,Be=((_e-ne)*A-(Se-xe)*oe)/(ce*A-fe*oe);pe=ne+ce*Be-ie.x,F=xe+fe*Be-ie.y;let be=pe*pe+F*F;if(be<=2)return new Re(pe,F);J=Math.sqrt(be/2)}else{let re=!1;ce>Number.EPSILON?oe>Number.EPSILON&&(re=!0):ce<-Number.EPSILON?oe<-Number.EPSILON&&(re=!0):Math.sign(fe)===Math.sign(A)&&(re=!0),re?(pe=-fe,F=ce,J=Math.sqrt(w)):(pe=ce,F=fe,J=Math.sqrt(w/2))}return new Re(pe/J,F/J)}let O=[];for(let ie=0,K=Z.length,C=K-1,pe=ie+1;ie<K;ie++,C++,pe++)C===K&&(C=0),pe===K&&(pe=0),O[ie]=B(Z[ie],Z[C],Z[pe]);let S=[],N,P=O.concat();for(let ie=0,K=I.length;ie<K;ie++){let C=I[ie];N=[];for(let pe=0,F=C.length,J=F-1,ce=pe+1;pe<F;pe++,J++,ce++)J===F&&(J=0),ce===F&&(ce=0),N[pe]=B(C[pe],C[J],C[ce]);S.push(N),P=P.concat(N)}for(let ie=0;ie<m;ie++){let K=ie/m,C=d*Math.cos(K*Math.PI/2),pe=p*Math.sin(K*Math.PI/2)+x;for(let F=0,J=Z.length;F<J;F++){let ce=z(Z[F],O[F],pe);$(ce.x,ce.y,-C)}for(let F=0,J=I.length;F<J;F++){let ce=I[F];N=S[F];for(let fe=0,oe=ce.length;fe<oe;fe++){let A=z(ce[fe],N[fe],pe);$(A.x,A.y,-C)}}}let ee=p+x;for(let ie=0;ie<U;ie++){let K=f?z(E[ie],P[ie],ee):E[ie];v?(R.copy(b.normals[0]).multiplyScalar(K.x),M.copy(b.binormals[0]).multiplyScalar(K.y),D.copy(y[0]).add(R).add(M),$(D.x,D.y,D.z)):$(K.x,K.y,0)}for(let ie=1;ie<=h;ie++)for(let K=0;K<U;K++){let C=f?z(E[K],P[K],ee):E[K];v?(R.copy(b.normals[ie]).multiplyScalar(C.x),M.copy(b.binormals[ie]).multiplyScalar(C.y),D.copy(y[ie]).add(R).add(M),$(D.x,D.y,D.z)):$(C.x,C.y,l/h*ie)}for(let ie=m-1;ie>=0;ie--){let K=ie/m,C=d*Math.cos(K*Math.PI/2),pe=p*Math.sin(K*Math.PI/2)+x;for(let F=0,J=Z.length;F<J;F++){let ce=z(Z[F],O[F],pe);$(ce.x,ce.y,l+C)}for(let F=0,J=I.length;F<J;F++){let ce=I[F];N=S[F];for(let fe=0,oe=ce.length;fe<oe;fe++){let A=z(ce[fe],N[fe],pe);v?$(A.x,A.y+y[h-1].y,y[h-1].x+C):$(A.x,A.y,l+C)}}}k(),Q();function k(){let ie=s.length/3;if(f){let K=0,C=U*K;for(let pe=0;pe<X;pe++){let F=Y[pe];ae(F[2]+C,F[1]+C,F[0]+C)}K=h+m*2,C=U*K;for(let pe=0;pe<X;pe++){let F=Y[pe];ae(F[0]+C,F[1]+C,F[2]+C)}}else{for(let K=0;K<X;K++){let C=Y[K];ae(C[2],C[1],C[0])}for(let K=0;K<X;K++){let C=Y[K];ae(C[0]+U*h,C[1]+U*h,C[2]+U*h)}}i.addGroup(ie,s.length/3-ie,0)}function Q(){let ie=s.length/3,K=0;G(Z,K),K+=Z.length;for(let C=0,pe=I.length;C<pe;C++){let F=I[C];G(F,K),K+=F.length}i.addGroup(ie,s.length/3-ie,1)}function G(ie,K){let C=ie.length;for(;--C>=0;){let pe=C,F=C-1;F<0&&(F=ie.length-1);for(let J=0,ce=h+m*2;J<ce;J++){let fe=U*J,oe=U*(J+1),A=K+pe+fe,w=K+F+fe,te=K+F+oe,re=K+pe+oe;q(A,w,te,re)}}}function $(ie,K,C){c.push(ie),c.push(K),c.push(C)}function ae(ie,K,C){se(ie),se(K),se(C);let pe=s.length/3,F=_.generateTopUV(i,s,pe-3,pe-2,pe-1);le(F[0]),le(F[1]),le(F[2])}function q(ie,K,C,pe){se(ie),se(K),se(pe),se(K),se(C),se(pe);let F=s.length/3,J=_.generateSideWallUV(i,s,F-6,F-3,F-2,F-1);le(J[0]),le(J[1]),le(J[3]),le(J[1]),le(J[2]),le(J[3])}function se(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function le(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Q_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qc[s.type]().fromJSON(s)),new n(i,e.options)}},K_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],u=e[s*3],h=e[s*3+1];return[new Re(r,o),new Re(a,c),new Re(u,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],u=e[i*3],h=e[i*3+1],l=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-u)?[new Re(o,1-c),new Re(u,1-l),new Re(f,1-p),new Re(x,1-g)]:[new Re(a,1-c),new Re(h,1-l),new Re(d,1-p),new Re(m,1-g)]}};an=class n extends Xc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Yc=class n extends Xc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},$c=class n extends st{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],u=[],h=[],l=e,f=(t-e)/s,d=new W,p=new Re;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*o;d.x=l*Math.cos(g),d.y=l*Math.sin(g),c.push(d.x,d.y,d.z),u.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}l+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let _=g+m,y=_,v=_+i+1,b=_+i+2,M=_+1;a.push(y,v,M),a.push(v,b,M)}}this.setIndex(a),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},zn=class n extends st{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),u=0,h=[],l=new W,f=new W,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let _=[],y=g/i,v=0;g===0&&o===0?v=.5/t:g===i&&c===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let M=b/t;l.x=-e*Math.cos(s+M*r)*Math.sin(o+y*a),l.y=e*Math.cos(o+y*a),l.z=e*Math.sin(s+M*r)*Math.sin(o+y*a),p.push(l.x,l.y,l.z),f.copy(l).normalize(),x.push(f.x,f.y,f.z),m.push(M+v,1-y),_.push(u++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let y=h[g][_+1],v=h[g][_],b=h[g+1][_],M=h[g+1][_+1];(g!==0||o>0)&&d.push(y,v,M),(g!==i-1||c<Math.PI)&&d.push(v,b,M)}this.setIndex(d),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},nn=class n extends st{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],u=[],h=new W,l=new W,f=new W;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let x=p/s*r,m=d/i*Math.PI*2;l.x=(e+t*Math.cos(m))*Math.cos(x),l.y=(e+t*Math.cos(m))*Math.sin(x),l.z=t*Math.sin(m),a.push(l.x,l.y,l.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(l,h).normalize(),c.push(f.x,f.y,f.z),u.push(p/s),u.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,_=(s+1)*d+p;o.push(x,m,_),o.push(m,g,_)}this.setIndex(o),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Zc=class n extends st{constructor(e=new Gc(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,c=new W,u=new Re,h=new W,l=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(d,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),_(),g()}function m(y){h=e.getPointAt(y/t,h);let v=o.normals[y],b=o.binormals[y];for(let M=0;M<=s;M++){let R=M/s*Math.PI*2,D=Math.sin(R),T=-Math.cos(R);c.x=T*v.x+D*b.x,c.y=T*v.y+D*b.y,c.z=T*v.z+D*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,l.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let b=(s+1)*(y-1)+(v-1),M=(s+1)*y+(v-1),R=(s+1)*y+v,D=(s+1)*(y-1)+v;p.push(b,M,D),p.push(M,R,D)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)u.x=y/t,u.y=v/s,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new qc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ua=class extends Xi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mf,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yi=class extends Xi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mf,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};ho=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xh=class extends ho{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zd,endingEnd:zd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fd:r=e,a=2*t-i;break;case Bd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Fd:o=e,c=2*i-t;break;case Bd:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let u=(i-t)*.5,h=this.valueSize;this._weightPrev=u/(t-a),this._weightNext=u/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,h=this._offsetPrev,l=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,y=(-1-d)*m+(1.5+d)*x+.5*p,v=d*m-d*x;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+_*o[u+b]+y*o[c+b]+v*o[l+b];return r}},Yh=class extends ho{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,h=(i-t)/(s-t),l=1-h;for(let f=0;f!==a;++f)r[f]=o[u+f]*l+o[c+f]*h;return r}},$h=class extends ho{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ni=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bc(t,this.TimeBufferType),this.values=bc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:bc(e.times,Array),values:bc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rc:t=this.InterpolantFactoryMethodDiscrete;break;case _h:t=this.InterpolantFactoryMethodLinear;break;case nu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rc;case this.InterpolantFactoryMethodLinear:return _h;case this.InterpolantFactoryMethodSmooth:return nu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&eM(s))for(let a=0,c=s.length;a!==c;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===nu,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,u=e[a],h=e[a+1];if(u!==h&&(a!==1||u!==e[0]))if(s)c=!0;else{let l=a*i,f=l-i,d=l+i;for(let p=0;p!==i;++p){let x=t[l+p];if(x!==t[f+p]||x!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let l=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[l+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,u=0;u!==i;++u)t[c+u]=t[a+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=_h;pr=class extends Ni{constructor(e,t,i){super(e,t,i)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Rc;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;Zh=class extends Ni{};Zh.prototype.ValueTypeName="color";Jh=class extends Ni{};Jh.prototype.ValueTypeName="number";jh=class extends ho{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),u=e*a;for(let h=u+a;u!==h;u+=4)tn.slerpFlat(r,0,o,u-a,o,u,c);return r}},Jc=class extends Ni{InterpolantFactoryMethodLinear(e){return new jh(this.times,this.values,this.getValueSize(),e)}};Jc.prototype.ValueTypeName="quaternion";Jc.prototype.InterpolantFactoryMethodSmooth=void 0;mr=class extends Ni{constructor(e,t,i){super(e,t,i)}};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Rc;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;Kh=class extends Ni{};Kh.prototype.ValueTypeName="vector";Wp={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Qh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,l){return u.push(h,l),this},this.removeHandler=function(h){let l=u.indexOf(h);return l!==-1&&u.splice(l,2),this},this.getHandler=function(h){for(let l=0,f=u.length;l<f;l+=2){let d=u[l],p=u[l+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},tM=new Qh,ha=class{constructor(e){this.manager=e!==void 0?e:tM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ha.DEFAULT_MATERIAL_NAME="__DEFAULT";ef=class extends ha{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Wp.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Qo("img");function c(){h(),Wp.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(l){h(),s&&s(l),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},jc=class extends ha{constructor(e){super(e)}load(e,t,i,s){let r=new Tn,o=new ef(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Kc=class extends Sn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qc=class extends Kc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nu=new tt,qp=new W,Xp=new W,tf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ta,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;qp.setFromMatrixPosition(e.matrixWorld),t.position.copy(qp),Xp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xp),t.updateMatrixWorld(),Nu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nf=class extends tf{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},el=class extends Kc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new nf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},fo=class extends st{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},vf="\\[\\]\\.:\\/",nM=new RegExp("["+vf+"]","g"),yf="[^"+vf+"]",iM="[^"+vf.replace("\\.","")+"]",sM=/((?:WC+[\/:])*)/.source.replace("WC",yf),rM=/(WCOD+)?/.source.replace("WCOD",iM),oM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),aM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),cM=new RegExp("^"+sM+rM+oM+aM+"$"),lM=["material","materials","bones","map"],sf=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nM,"")}static parseTrackName(e){let t=cM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=sf;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];qb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});async function gm(n){let e=async(l,f)=>{let d=await fetch(l);if(!d.ok)throw Error(l+" "+d.status);return f?d.json():d.arrayBuffer()},t=0,i=l=>l.then(f=>(n(++t/3),f)),[s,r,o]=await Promise.all([i(e("./moroni.json",1)),i(e("./relief.bin")),i(e("./ile.json",1))]);Object.assign(de,s),de.x1=de.x0+(de.nx-1)*de.cell,de.z1=de.z0+(de.nz-1)*de.cell;let a=de.nx*de.nz,c=new Uint16Array(r,0,a);de.H=new Float32Array(a);for(let l=0;l<a;l++)de.H[l]=c[l]/40-60;de.G=new Uint8Array(r,a*2,a);let u=a*2+a+(a&1),h=new Uint16Array(r,u,o.nx*o.nz);de.ile=o,o.H=Float32Array.from(h,l=>l/20-100)}function De(n,e){let t=(n-de.x0)/de.cell,i=(e-de.z0)/de.cell;t=Ae(t,0,de.nx-1.001),i=Ae(i,0,de.nz-1.001);let s=t|0,r=i|0;t-=s,i-=r;let o=r*de.nx+s,a=de.H,c=a[o],u=a[o+1],h=a[o+de.nx],l=a[o+de.nx+1];return t+i<1?c+t*(u-c)+i*(h-c):l+(1-t)*(h-l)+(1-i)*(u-l)}function xm(){ps=Math.ceil((de.x1-de.x0)/ui),xo=Math.ceil((de.z1-de.z0)/ui),da=new Uint8Array(ps*xo)}function Ht(n,e){let t=(n-de.x0)/ui|0,i=(e-de.z0)/ui|0;return t<0||i<0||t>=ps||i>=xo?9:da[i*ps+t]}function rl(n,e,t,i){for(let s=(e-t-de.z0)/ui|0;s<=(e+t-de.z0)/ui;s++)for(let r=(n-t-de.x0)/ui|0;r<=(n+t-de.x0)/ui;r++)r>=0&&s>=0&&r<ps&&s<xo&&(da[s*ps+r]|=i)}function ol(n){let e=1e9,t=-1e9,i=1e9,s=-1e9;for(let r=0;r<n.length;r+=2)e=Math.min(e,n[r]),t=Math.max(t,n[r]),i=Math.min(i,n[r+1]),s=Math.max(s,n[r+1]);for(let r=(i-de.z0)/ui|0;r<=(s-de.z0)/ui;r++)for(let o=(e-de.x0)/ui|0;o<=(t-de.x0)/ui;o++)o>=0&&r>=0&&o<ps&&r<xo&&(da[r*ps+o]|=1)}function Yi(n,e,t){let i=!1;for(let s=0,r=n.length-2;s<n.length;r=s,s+=2)n[s+1]>t!=n[r+1]>t&&e<(n[r]-n[s])*(t-n[s+1])/(n[r+1]-n[s+1])+n[s]&&(i=!i);return i}var Zt,Ae,Ge,Fs,Wt,de,_f,ui,da,ps,xo,vm,Qn,ei=pn(()=>{Zt=n=>()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Ae=(n,e,t)=>n<e?e:n>t?t:n,Ge=(n,e,t)=>n+(e-n)*t,Fs=(n,e,t)=>(t=Ae((t-n)/(e-n),0,1),t*t*(3-2*t)),Wt=(n,e)=>e[n()*e.length|0],de={};_f=(n,e)=>de.G[Ae(Math.round((e-de.z0)/de.cell),0,de.nz-1)*de.nx+Ae(Math.round((n-de.x0)/de.cell),0,de.nx-1)],ui=4;vm=()=>({occ:da,ow:ps,oh:xo,OC:ui});Qn=class{constructor(e){this.s=e,this.m=new Map}add(e,t,i,s,r){let o=this.s;for(let a=Math.floor(t/o);a<=Math.floor(s/o);a++)for(let c=Math.floor(i/o);c<=Math.floor(r/o);c++){let u=a*10007+c,h=this.m.get(u);h?h.push(e):this.m.set(u,[e])}}near(e,t,i,s=new Set){let r=this.s;for(let o=Math.floor((e-i)/r);o<=Math.floor((e+i)/r);o++)for(let a=Math.floor((t-i)/r);a<=Math.floor((t+i)/r);a++){let c=this.m.get(o*10007+a);if(c)for(let u of c)s.add(u)}return s}}});function dl(n){let e={};for(let[t]of ga)e[t]=!0;return n>=1&&(e.flou=!1),n>=3&&(e.rayons=!1,e.reflets=!1),n>=4&&(e.bloom=!1,e.etalonnage=!1,e.relief=!1),n>=5&&(e.matiere=!1,e.ombres=!1),e}function Sm(n){let e=null;try{e=JSON.parse(localStorage.getItem(Tm))}catch{}let t=e&&e.v===2;return Object.assign(rt,dl(n),t&&e.fx?e.fx:{}),rt.perso=!!(t&&e.fx),t&&wm.some(i=>i[0]===e.moment)&&(rt.moment=e.moment),rt}function yo(){for(let n of["bruit","relief","matiere","ao","sss"])Ve[n].value=+!!rt[n]}function uM(n){let e=n.uniforms;e.uFxBruit=Ve.bruit,e.uFxRelief=Ve.relief,e.uFxMat=Ve.matiere,e.uFxAO=Ve.ao,e.uFxSss=Ve.sss,e.uAOt=Ve.aoTex,e.uAOB=Ve.aoB,e.uMouille=Ve.mouille,e.uPluie=Ve.pluie,e.uNuit=Ve.nuit,e.uTps=Ve.temps,e.uSunV=Ve.sunV,e.uSunC=Ve.sunC,e.uAir=Ve.air,e.uLp=Ve.lampes,e.uHl=Ve.phare,e.uHd=Ve.phareD,e.uRef=Ve.ref,e.uRefM=Ve.refM,e.uRefY=Ve.refY,e.uRefOn=Ve.refOn}function zi(n,e,t={}){uM(n);let i=n.fragmentShader;e||(e="vMonde",n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMonde;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 mP=vec4(transformed,1.);
#ifdef USE_INSTANCING
mP=instanceMatrix*mP;
#endif
vMonde=(modelMatrix*mP).xyz;`),i=i.replace("#include <common>",`#include <common>
varying vec3 vMonde;`+_o)),n.fragmentShader=i.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*nuitL(${e},inverseTransformDirection(normal,viewMatrix));${t.emis||""}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
#if defined(USE_ENVMAP)&&defined(STANDARD)
iblIrradiance=vec3(0.);
#endif`).replace("#include <opaque_fragment>",`${t.fin||""}{float fD=length(vViewPosition);float fS=max(dot(-vViewPosition/fD,uSunV),0.);outgoingLight=mix(outgoingLight,fogColor+uSunC*(pow(fS,5.)*.16+pow(fS,40.)*.2),1.-exp(-fD*uAir));}
#include <opaque_fragment>`).replace("#include <fog_fragment>","")}function Am(n,e,t){let{occ:i,ow:s,oh:r,OC:o}=n,a=new Float32Array(s*r),c=new Float32Array(s*r);for(let f=0;f<a.length;f++)a[f]=i[f]&1;let u=(f,d,p,x,m)=>{let g=1/(2*f+1);for(let y=0;y<p;y++){let v=0,b=y*m;for(let M=0;M<=f;M++)v+=a[b+M*x];for(let M=0;M<d;M++)c[b+M*x]=v*g,M+f+1<d&&(v+=a[b+(M+f+1)*x]),M-f>=0&&(v-=a[b+(M-f)*x])}let _=a;a=c,c=_};u(3,s,r,1,s),u(3,r,s,s,1),u(2,s,r,1,s),u(2,r,s,s,1);let h=new Uint8Array(s*r);for(let f=0;f<h.length;f++)h[f]=Math.min(255,a[f]*1.9*255);let l=new ai(h,s,r,gr,Pi);l.unpackAlignment=1,l.minFilter=l.magFilter=en,l.flipY=!1,l.needsUpdate=!0,Ve.aoTex.value=l,Ve.aoB.value.set(e,t,s*o,r*o)}function Rm(n,e,t,i,s,r=.4,o=420){n.getDrawingBufferSize(bf);let a=Math.max(64,bf.x*r|0),c=Math.max(64,bf.y*r|0);xr||(xr=new Wn(a,c,{type:li})),(xr.width!==a||xr.height!==c)&&xr.setSize(a,c),t.updateMatrixWorld(),En.position.set(t.position.x,2*i-t.position.y,t.position.z),al.set(0,0,-1).applyQuaternion(t.quaternion),al.y*=-1,al.add(En.position),En.up.set(0,1,0).applyQuaternion(t.quaternion),En.up.y*=-1,En.lookAt(al),En.near=t.near,En.far=o,En.fov=t.fov,En.aspect=t.aspect,En.updateProjectionMatrix(),En.updateMatrixWorld(),En.matrixWorldInverse.copy(En.matrixWorld).invert(),Ve.refM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(En.projectionMatrix).multiply(En.matrixWorldInverse),pa.set(hM.set(0,1,0),-(i-.03)).applyMatrix4(En.matrixWorldInverse),ms.set(pa.normal.x,pa.normal.y,pa.normal.z,pa.constant);let u=En.projectionMatrix.elements;ym.set((Math.sign(ms.x)+u[8])/u[0],(Math.sign(ms.y)+u[9])/u[5],-1,(1+u[10])/u[14]),ms.multiplyScalar(2/ms.dot(ym)),u[2]=ms.x,u[6]=ms.y,u[10]=ms.z+1,u[14]=ms.w;let h=s.map(f=>f.visible);for(let f of s)f.visible=!1;let l=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,Ve.refOn.value=0,Ve.ref.value=null,n.setRenderTarget(xr),n.clear(),n.render(e,En),n.setRenderTarget(null),n.shadowMap.autoUpdate=l,s.forEach((f,d)=>f.visible=h[d]),Ve.ref.value=xr.texture,Ve.refY.value=i,Ve.refOn.value=1}function ul(n,e,t=!1){return new mn({vertexShader:fM,fragmentShader:n,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:t})}function dM(n){if(Xn&&(Xn.depthTexture.dispose(),Xn.dispose()),Pm=n,Xn=new Wn(1,1,{type:li,samples:n}),Xn.depthTexture=new lo(1,1),Xn.depthTexture.type=ds,xa)return;let e=()=>new Wn(1,1,{type:li,depthBuffer:!1});fl=e(),hn=[e(),e(),e(),e()],xa=new je(new An(2,2)),xa.frustumCulled=!1,Cm=new Ns(-1,1,1,-1,0,1),hi.bright=ul("uniform sampler2D t;uniform vec2 d;varying vec2 vUv;vec3 g(vec2 o){return min(texture2D(t,vUv+o*d).rgb,vec3(12.));}void main(){vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.3,3.2,l),1.);}",{t:Lt(null),d:{value:new Re}}),hi.blur=ul("uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.38).rgb+texture2D(t,vUv-d*1.38).rgb)*.316;c+=(texture2D(t,vUv+d*3.23).rgb+texture2D(t,vUv-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}",{t:Lt(null),d:{value:new Re}}),hi.rays=ul(`uniform sampler2D dep;uniform vec3 sun,sc;uniform float ar;varying vec2 vUv;${Mm}
void main(){vec2 d=(sun.xy-vUv)/24.;vec2 p=vUv+d*h(vUv*999.);float a=0.,w=1.;for(int i=0;i<24;i++){float s=step(.99999,texture2D(dep,p).r);vec2 q=(p-sun.xy)*vec2(ar,1.);a+=s*w*exp(-dot(q,q)*11.);w*=.955;p+=d;}
gl_FragColor=vec4(sc*a/24.*sun.z,1.);}`,{dep:Lt(null),sun:vo(),sc:Ve.sunC,ar:Lt(1)}),hi.fin=ul(`uniform sampler2D col,dep,b1,b2,ray;uniform float uBloom,uRay,uFlou,uGrade,uT,uAA,uNt;uniform mat4 inv,prev;uniform vec2 px;uniform vec3 cp;varying vec2 vUv;${Mm}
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
 gl_FragColor.rgb+=(h(vUv+uT)-.5)/200.;}`,{col:Lt(null),dep:Lt(null),b1:Lt(null),b2:Lt(null),ray:Lt(null),uBloom:Lt(0),uRay:Lt(0),uFlou:Lt(0),uGrade:Lt(0),uT:Lt(0),uAA:Lt(0),uNt:Ve.nuit,inv:{value:new tt},prev:{value:new tt},cp:vo(),px:{value:new Re}},!0)}function hl(n,e,t){xa.material=e,n.setRenderTarget(t),n.render(xa,Cm)}function Im(n,e,t,i,s,r,o,a){if(a||!(rt.bloom||rt.rayons||rt.flou||rt.etalonnage)){n.render(e,t),ll=!1;return}let c=o<=1?4:0;(!Xn||Pm!==c)&&dM(c),n.getDrawingBufferSize(Ef);let u=Ef.x|0,h=Ef.y|0;if(Xn.width!==u||Xn.height!==h){Xn.setSize(u,h);let d=(p,x)=>p.setSize(Math.max(2,u>>x),Math.max(2,h>>x));d(fl,2),d(hn[0],2),d(hn[1],2),d(hn[2],4),d(hn[3],4),ll=!1}n.setRenderTarget(Xn),n.render(e,t);let l=hi.fin.uniforms;if(l.col.value=Xn.texture,l.dep.value=Xn.depthTexture,l.px.value.set(1/u,1/h),l.uAA.value=c?0:1,rt.bloom){hi.bright.uniforms.t.value=Xn.texture,hi.bright.uniforms.d.value.set(1/u,1/h),hl(n,hi.bright,hn[0]);let d=hi.blur.uniforms,p=(x,m,g,_)=>{d.t.value=x.texture,d.d.value.set(g/x.width,_/x.height),hl(n,hi.blur,m)};p(hn[0],hn[1],1,0),p(hn[1],hn[0],0,1),p(hn[0],hn[2],2,0),p(hn[2],hn[3],0,1),p(hn[3],hn[2],1.6,0),p(hn[2],hn[3],0,1.6),l.b1.value=hn[0].texture,l.b2.value=hn[3].texture}l.uBloom.value=rt.bloom?1:0,bm.set(0,0,-1).applyQuaternion(t.quaternion);let f=bm.dot(i);if(l.uRay.value=0,rt.rayons&&f>.15&&Ve.nuit.value<.6){ma.copy(i).multiplyScalar(5e3).add(t.position).project(t);let d=hi.rays.uniforms;d.dep.value=Xn.depthTexture,d.sun.value.set(ma.x*.5+.5,ma.y*.5+.5,Em((f-.15)/.5)*Em((1.7-Math.max(Math.abs(ma.x),Math.abs(ma.y)))/.9)),d.ar.value=u/h,hl(n,hi.rays,fl),l.ray.value=fl.texture,l.uRay.value=.42}cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),l.inv.value.copy(cl).invert(),l.cp.value.copy(t.position),l.prev.value.copy(ll?_m:cl),_m.copy(cl),ll=!0,l.uFlou.value=rt.flou?Math.min(1,Math.max(0,(s-5)/9))*.8:0,l.uGrade.value=rt.etalonnage?1:0,l.uT.value=r%1,hl(n,hi.fin,null)}function Lm(n,e,t){let i=document.querySelector("#fxp"),s=0,r=0,o=0,a=(l,f={},...d)=>{let p=Object.assign(document.createElement(l),f);return p.append(...d),p};function c(){i.innerHTML="";let l=a("div",{className:"fxp-in"});l.append(a("div",{className:"ecop-h"},a("h2",{textContent:"Effets visuels"}),Object.assign(a("button",{textContent:"Fermer",className:"ecop-x"}),{onclick:h}))),l.append(a("p",{className:"fxp-fps",textContent:"Fluidit\xE9 : \u2026"}));let f=a("div",{className:"fxp-row"});for(let[m,g]of wm){let _=a("button",{textContent:g,className:rt.moment===m?"on":""});_.onclick=()=>{rt.moment=m,Mf(),n("moment"),c()},f.append(_)}l.append(a("h3",{textContent:"Moment de la journ\xE9e"}),f);let d=a("button",{textContent:"Faire pleuvoir maintenant"});d.onclick=()=>{t(),h()},l.append(d),l.append(a("h3",{textContent:"Techniques"}));let p=a("div",{className:"fxp-list"});for(let[m,g,_]of ga){let y=a("label",{className:"fxp-it"}),v=a("input",{type:"checkbox",checked:!!rt[m]});v.onchange=()=>{rt[m]=v.checked,rt.perso=!0,Mf(),yo(),n(m)},y.append(v,a("span",{},a("b",{textContent:g}),a("small",{textContent:_}))),p.append(y)}l.append(p);let x=a("div",{className:"fxp-row"});for(let[m,g]of[["Tout allumer",()=>{for(let[_]of ga)rt[_]=!0;rt.perso=!0}],["Tout couper",()=>{for(let[_]of ga)rt[_]=!1;rt.perso=!0}],["Conseill\xE9 pour cet appareil",()=>{Object.assign(rt,dl(e())),rt.perso=!1}]]){let _=a("button",{textContent:m});_.onclick=()=>{g(),Mf(),yo(),n("*"),c()},x.append(_)}l.append(x),i.append(l)}function u(){c(),i.hidden=!1}function h(){i.hidden=!0}return{ouvrir:u,fermer:h,ouvert:()=>!i.hidden,image(l){if(o+=l,r++,o>=.5){s=r/o,r=0,o=0;let f=i.querySelector(".fxp-fps");f&&(f.textContent=`Fluidit\xE9 : ${Math.round(s)} images par seconde ${s>=50?"(tr\xE8s fluide)":s>=30?"(fluide)":"(saccad\xE9 : coupe des effets)"}`)}}}}var ga,wm,Tm,rt,Mf,vo,Lt,Ve,_o,En,pa,ms,ym,hM,al,bf,xr,Xn,fl,hn,xa,Cm,hi,Ef,_m,cl,ll,Pm,fM,Mm,ma,bm,Em,va=pn(()=>{qn();ga=[["bruit","Usure","Rouille sur les t\xF4les, traces de pluie et salet\xE9 au pied des murs."],["relief","Relief","Faux relief : pierre de lave, enduit, t\xF4le ondul\xE9e, sol."],["matiere","Mati\xE8res","Carrosserie et t\xF4le qui brillent, enduit mat, vitres qui refl\xE8tent le ciel."],["ao","Recoins sombres","Ombre douce dans les ruelles et au pied des maisons."],["ombres","Ombres douces","Ombres floues des cocotiers et des maisons."],["reflets","Reflets","La mer et les flaques refl\xE8tent vraiment la ville."],["sss","Feuilles en contre-jour","Le soleil traverse les palmes et les bananiers."],["particules","Vie dans l\u2019air","Poussi\xE8re des pistes, embruns, fum\xE9e des grillades, oiseaux."],["rayons","Rayons de soleil","Rayons \xE0 travers les palmiers et les ruelles."],["bloom","Halo des lumi\xE8res","Le soleil, les lampes et les fen\xEAtres \xE9clair\xE9es rayonnent."],["flou","Flou de vitesse","Effet de vitesse dans les descentes."],["etalonnage","Couleurs de film","Lumi\xE8res chaudes, ombres fra\xEEches, l\xE9ger contraste."],["pluie","Averses tropicales","De temps en temps : pluie, routes mouill\xE9es et flaques."]],wm=[["cycle","Le temps passe"],["matin","Matin"],["jour","Apr\xE8s-midi"],["coucher","Coucher de soleil"],["nuit","Nuit"]],Tm="mv_fx";rt={moment:"cycle",perso:!1};Mf=()=>{try{let n={};for(let[e]of ga)n[e]=rt[e];localStorage.setItem(Tm,JSON.stringify({v:2,fx:rt.perso?n:null,moment:rt.moment}))}catch{}},vo=(n=0,e=0,t=0)=>({value:new W(n,e,t)}),Lt=n=>({value:n}),Ve={bruit:Lt(1),relief:Lt(1),matiere:Lt(1),ao:Lt(1),sss:Lt(1),mouille:Lt(0),pluie:Lt(0),nuit:Lt(0),temps:Lt(0),aoTex:Lt(null),aoB:{value:new Mt(0,0,1,1)},sunV:vo(0,1,0),sunC:vo(1,1,1),air:Lt(7e-5),lampes:{value:Array.from({length:6},()=>new Mt(0,-999,0,0))},phare:vo(0,-999,0),phareD:vo(0,0,1),ref:Lt(null),refM:{value:new tt},refY:Lt(0),refOn:Lt(0)};_o=`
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
vec2 rondsP(vec2 p){vec2 c=floor(p),q=fract(p)-.5;float h=hash2(c),t=fract(uTps*(.8+h*.5)+h*7.);q-=(vec2(h,fract(h*13.7))-.5)*.5;float r=length(q)+1e-4;return q/r*sin((r-t*.42)*40.)*smoothstep(.1,0.,abs(r-t*.42))*(1.-t);}`;En=new wn,pa=new Ci,ms=new Mt,ym=new Mt,hM=new W,al=new W,bf=new Re,xr=null;Xn=null,fl=null,hn=[],xa=null,Cm=null,hi={},Ef=new Re,_m=new tt,cl=new tt,ll=!1,Pm=-1,fM="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Mm="float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}";ma=new W,bm=new W,Em=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n))});function wf(n,e=n){let t=document.createElement("canvas");return t.width=n,t.height=e,[t,t.getContext("2d",{willReadFrequently:!0})]}function Dm(){let e=new Uint8Array(qe*qe*4*17),t=Zt(7),i=(l,f=1)=>{l.fillStyle="#f1eee6",l.fillRect(0,0,qe,qe);for(let p=0;p<150;p++){let x=20+t()*95,m=t()*qe,g=t()*qe,_=t()<.5?"90,80,62":"255,255,255",y=l.createRadialGradient(m,g,0,m,g,x);y.addColorStop(0,`rgba(${_},${.03+t()*.09})`),y.addColorStop(1,`rgba(${_},0)`),l.fillStyle=y,l.fillRect(m-x,g-x,x*2,x*2)}for(let p=0;p<26;p++){let x=t()*qe,m=40+t()*190,g=l.createLinearGradient(0,0,0,m);g.addColorStop(0,`rgba(70,62,50,${.05+t()*.12})`),g.addColorStop(1,"rgba(70,62,50,0)"),l.fillStyle=g,l.fillRect(x,0,3+t()*12,m)}let d=l.createLinearGradient(0,qe-90,0,qe);d.addColorStop(0,"rgba(110,78,50,0)"),d.addColorStop(1,"rgba(110,78,50,.28)"),l.fillStyle=d,l.fillRect(0,qe-90,qe,90)},s=[],r=(l,f,d,p,x,m)=>{l.fillStyle=m,l.fillRect(f,d,p,x),s.push([f,d,p,x])},o=(l,f,d,p,x)=>{l.fillStyle="rgba(0,0,0,.35)",l.fillRect(f-6,d-6,p+12,8),l.fillStyle="rgba(255,255,255,.55)",l.fillRect(f-12,d+x,p+24,9),l.fillStyle="rgba(0,0,0,.22)",l.fillRect(f-12,d+x+9,p+24,7)},a=(l,f,d,p,x)=>{let m=l.createLinearGradient(f,d,f+p,d+x);m.addColorStop(0,"#26333c"),m.addColorStop(.5,"#3d5160"),m.addColorStop(1,"#1b242b"),l.fillStyle=m,l.fillRect(f,d,p,x),s.push([f,d,p,x])},c=(l,f,d,p,x)=>{l.beginPath(),l.moveTo(f,d+x),l.lineTo(f,d+p*.62),l.quadraticCurveTo(f+p*.06,d+p*.18,f+p/2,d),l.quadraticCurveTo(f+p*.94,d+p*.18,f+p,d+p*.62),l.lineTo(f+p,d+x),l.closePath()};[l=>i(l),l=>{i(l),o(l,170,150,172,190),a(l,170,150,172,190);for(let f of[88,342]){r(l,f,146,82,198,"#4d7f86");for(let d=156;d<336;d+=13)l.fillStyle="rgba(0,0,0,.28)",l.fillRect(f+9,d,64,5)}l.fillStyle="#e9e4d8",l.fillRect(252,150,8,190)},l=>{i(l),o(l,146,150,220,180),a(l,146,150,220,180),l.strokeStyle="#e8e6df",l.lineWidth=6;for(let f=158;f<366;f+=24)l.beginPath(),l.moveTo(f,150),l.lineTo(f,330),l.stroke();for(let f of[180,240,300])l.beginPath(),l.moveTo(146,f),l.lineTo(366,f),l.stroke();l.lineWidth=10,l.strokeRect(146,150,220,180)},l=>{i(l),r(l,164,170,184,342,"#6b4326"),l.strokeStyle="#4a2c17",l.lineWidth=7,l.strokeRect(164,170,184,346),l.strokeRect(256,170,0,342);for(let f of[182,270])for(let d of[196,340])l.fillStyle="#7d5231",l.fillRect(f,d,62,118),l.strokeStyle="#4a2c17",l.lineWidth=4,l.strokeRect(f,d,62,118);l.fillStyle="rgba(255,255,255,.4)",l.fillRect(140,150,232,14),l.fillStyle="rgba(0,0,0,.3)",l.fillRect(140,164,232,8)},l=>{i(l);for(let f of[96,274]){o(l,f,160,142,170),a(l,f,160,142,170);for(let d=164;d<328;d+=20)l.fillStyle="rgba(205,222,225,.62)",l.fillRect(f+6,d,130,12),l.fillStyle="rgba(255,255,255,.5)",l.fillRect(f+6,d,130,2);l.strokeStyle="#8a8f90",l.lineWidth=6,l.strokeRect(f,160,142,170)}},l=>{i(l),r(l,60,70,392,442,"#2e2b28"),a(l,190,150,132,300),l.fillStyle="#5a5148",l.fillRect(60,70,392,26),s.pop(),s.pop(),s.push([60,70,392,300],[66,370,380,142]),l.fillStyle="#ece7db",l.fillRect(40,366,432,14);for(let f=48;f<470;f+=26)l.fillRect(f,380,12,112);l.fillRect(40,490,432,22),s.pop(),s.push([60,380,392,110])},l=>{i(l),r(l,48,118,416,394,"#2a211b");for(let f=232;f<440;f+=74){let d=58;for(;d<440;){let p=14+t()*34,x=18+t()*34,m=Wt(t,["#a8483a","#c9a24a","#5b8762","#4d7896","#d8d2c4","#a8683c","#e4dccb","#8a6f52"]);if(t()<.16){d+=p;continue}l.fillStyle=m,t()<.4?(l.beginPath(),l.ellipse(d+p/2,f-x/2,p/2,x/2,0,0,7),l.fill()):l.fillRect(d,f-x,p,x),l.fillStyle="rgba(255,255,255,.25)",l.fillRect(d+3,f-x*.7,p*.5,4),d+=p+3}l.fillStyle="#6a5138",l.fillRect(52,f,408,8)}for(let f=56;f<440;f+=80){l.fillStyle="#8c6a44",l.fillRect(f,452,72,58);for(let d=0;d<9;d++)l.fillStyle=Wt(t,["#c98a35","#8ba04a","#b5503a","#d8c25a"]),l.beginPath(),l.arc(f+10+d*7,450+d%2*5,9,0,7),l.fill()}l.fillStyle="rgba(20,14,10,.4)",l.fillRect(48,118,416,70),l.fillStyle="#7b8287",l.fillRect(40,96,432,34);for(let f=100;f<130;f+=8)l.fillStyle="rgba(0,0,0,.25)",l.fillRect(40,f,432,3);s.push([40,96,432,34])},l=>{i(l);let f="#3c7a63";for(let d of[52,262]){r(l,d,120,198,392,f);for(let p=0;p<4;p++)l.strokeStyle="rgba(0,0,0,.35)",l.lineWidth=5,l.strokeRect(d+12,132+p*94,174,82);l.fillStyle="rgba(120,60,25,.28)",l.fillRect(d,430,198,82)}l.fillStyle="#d9d2c2",l.fillRect(228,300,14,34)},l=>{i(l),l.fillStyle="#fff",c(l,96,70,320,442),l.fill(),l.fillStyle="#d6d2c4",c(l,122,104,268,408),l.fill();let f=l.createLinearGradient(0,140,0,512);f.addColorStop(0,"#253037"),f.addColorStop(1,"#46545a"),l.fillStyle=f,c(l,146,140,220,372),l.fill(),s.push([160,230,192,282]),l.strokeStyle="#e9e6da",l.lineWidth=7;for(let d of[290,390])l.beginPath(),l.moveTo(146,d),l.lineTo(366,d),l.stroke();l.beginPath(),l.moveTo(256,142),l.lineTo(256,512),l.stroke()},l=>{i(l);for(let f=110;f<330;f+=44)for(let d=40;d<470;d+=44)l.fillStyle="#38352f",l.fillRect(d+4,f+4,34,34),l.fillStyle="#c9c4b6",l.save(),l.translate(d+21,f+21),l.rotate(.785),l.fillRect(-9,-9,18,18),l.restore();s.push([40,110,436,220]),l.fillStyle="rgba(60,110,160,.55)",l.fillRect(0,372,qe,140)},l=>{l.fillStyle="#b9b4a9",l.fillRect(0,0,qe,qe);for(let f=0;f<900;f++){l.fillStyle=`rgba(${t()<.6?"60,55,48":"240,235,225"},${t()*.09})`;let d=6+t()*70;l.beginPath(),l.ellipse(t()*qe,t()*qe,d,d*.6,t()*3,0,7),l.fill()}},l=>{for(let f=0;f<qe;f++){let d=205+Math.sin(f/qe*Math.PI*2*26)*38;l.fillStyle=`rgb(${d},${d},${d})`,l.fillRect(f,0,1,qe)}for(let f=0;f<110;f++)l.fillStyle=`rgba(${t()<.6?"120,62,30":"40,36,32"},${.04+t()*.14})`,l.fillRect(t()*qe,t()*qe,10+t()*60,30+t()*220);for(let f of[0,256])l.fillStyle="rgba(0,0,0,.3)",l.fillRect(0,f,qe,5)},l=>{l.fillStyle="#3c3936",l.fillRect(0,0,qe,qe);for(let f=0;f<150;f++){let d=62+t()*46;l.fillStyle=`rgb(${d+5},${d+2},${d})`;let p=22+t()*40;l.beginPath(),l.ellipse(t()*qe,t()*qe,p,p*.7,t()*3,0,7),l.fill(),l.strokeStyle="#8d877c",l.lineWidth=3,l.stroke()}s.push([0,0,qe,qe])},l=>{for(let f=0;f<qe;f++){let d=190+Math.sin(f/qe*Math.PI*2*20)*42;l.fillStyle=`rgb(${d},${d*.99},${d*.97})`,l.fillRect(f,0,1,qe)}for(let f=0;f<70;f++)l.fillStyle=`rgba(130,64,28,${.05+t()*.2})`,l.fillRect(t()*qe,t()*qe,8+t()*50,40+t()*260);l.fillStyle="rgba(0,0,0,.35)",l.fillRect(170,0,5,qe),l.fillRect(400,0,5,qe)},l=>{l.fillStyle="#8f8b83",l.fillRect(0,0,qe,qe);let f=qe/13;for(let d=0;d<13;d++)for(let p=-1;p<6;p++){let x=146+t()*30;l.fillStyle=`rgb(${x},${x-3},${x-10})`,l.fillRect(p*96+d%2*48+3,d*f+3,90,f-6)}s.push([0,0,qe,qe])},l=>{i(l),r(l,140,130,232,382,"#4b2c18"),l.fillStyle="#6a4024",l.fillRect(140,130,232,58);for(let f=0;f<14;f++)l.fillStyle="#8a5a34",l.beginPath(),l.arc(156+f*16.5,160,6,0,7),l.fill();for(let f of[158,264]){l.fillStyle="#5d361d",l.fillRect(f,200,92,300);for(let d=216;d<490;d+=44)for(let p of[22,70])l.fillStyle="#c79a4b",l.beginPath(),l.arc(f+p,d,7,0,7),l.fill()}l.fillStyle="#3a2110",l.fillRect(250,196,14,316)},l=>{l.fillStyle="#fff",l.fillRect(0,0,qe,qe)}].forEach((l,f)=>{let[,d]=wf(qe);s.length=0,l(d);let p=d.getImageData(0,0,qe,qe).data,x=f*qe*qe*4;for(let m=0;m<qe;m++)e.set(p.subarray((qe-1-m)*qe*4,(qe-m)*qe*4),x+m*qe*4);for(let[m,g,_,y]of s)for(let v=Math.max(0,g);v<Math.min(qe,g+y);v++)for(let b=Math.max(0,m|0);b<Math.min(qe,m+_);b++)e[x+((qe-1-(v|0))*qe+b)*4+3]=0});let h=new oo(e,qe,qe,17);return h.format=ri,h.colorSpace=_t,h.minFilter=Jn,h.magFilter=en,h.wrapS=h.wrapT=Ds,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,h}function pl(n,e,t){let i=new Float32Array(n*n),s=1,r=0;for(let o=0,a=4;o<e;o++,a*=2,s*=.55){r+=s;let c=Zt(t+o),u=Float32Array.from({length:a*a},c);for(let h=0;h<n;h++)for(let l=0;l<n;l++){let f=l/n*a,d=h/n*a,p=f|0,x=d|0;f-=p,d-=x,f=f*f*(3-2*f),d=d*d*(3-2*d);let m=u[x*a+p],g=u[x*a+(p+1)%a],_=u[(x+1)%a*a+p],y=u[(x+1)%a*a+(p+1)%a];i[h*n+l]+=s*(m+(g-m)*f+(_-m)*d+(m-g-_+y)*f*d)}}for(let o=0;o<i.length;o++)i[o]/=r;return i}function Nm(){let e=pl(256,6,3),t=pl(256,4,40),i=pl(256,5,90),s=new Uint8Array(256*256*4),r=Zt(5);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let c=o*256+a;s[c*4]=Math.min(255,(e[c]*.75+r()*.25)*255),s[c*4+1]=t[c]*255,s[c*4+2]=128+(i[o*256+(a+1)%256]-i[c])*1500,s[c*4+3]=128+(i[(o+1)%256*256+a]-i[c])*1500}return Um(s,256,256)}function zm(){let e=pl(512,7,11),t=new Uint8Array(512*512*4);for(let i=0;i<512*512;i++)t[i*4]=t[i*4+1]=t[i*4+2]=255,t[i*4+3]=Math.max(0,Math.min(1,(e[i]-.5)*4.2))*255;return Um(t,512,512)}function Fm(){let[n,e]=wf(1024,512),t=Zt(9);e.lineCap="round";for(let o=0;o<150;o++){let a=o/150,c=10+a*490,u=(1-a*a*.75)*125*Math.min(1,a*7+.25);for(let h of[-1,1]){let l=90+t()*70;e.strokeStyle=`rgb(${l*.78|0},${l|0},${l*.45|0})`,e.lineWidth=7-3*a,e.beginPath(),e.moveTo(c,256),e.quadraticCurveTo(c+34,256+h*u*.6,c+58+t()*10,256+h*u),e.stroke()}}e.strokeStyle="#b0a45c",e.lineWidth=9,e.beginPath(),e.moveTo(0,256),e.lineTo(505,256),e.stroke();for(let o=0;o<520;o++){let a=t()*7,c=Math.sqrt(t())*218,u=768+Math.cos(a)*c,h=256+Math.sin(a)*c,l=70+t()*95;e.fillStyle=`rgb(${l*.74|0},${l|0},${l*.44|0})`,e.beginPath(),e.ellipse(u,h,24+t()*12,9+t()*5,t()*7,0,7),e.fill()}let i=e.getImageData(0,0,1024,512),s=i.data;for(let o=0;o<s.length;o+=4)s[o+3]<8&&(s[o]=70,s[o+1]=110,s[o+2]=40);e.putImageData(i,0,0);let r=new ci(n);return r.colorSpace=_t,r.anisotropy=4,r}function Bm(n){let[e,t]=wf(2048,2048),i=42,s=Zt(21),r=0,o=0,a={p:["#1d7a45","#fff"],b:["#143f7a","#fff"],r:["#b23a22","#fff3d6"],f:["#e0b400","#1b1b1b"],h:["#134a50","#f3e6c0"],m:["#8a4b12","#fff"],e:["#e9e3d2","#1f3a5c"],s:0,o:0},c=[["#e8e2d2","#a3271c"],["#f2c230","#1d1d1d"],["#1f5fa0","#fff"],["#a3271c","#fff"],["#22604a","#fff"],["#f0ede4","#1d4f7a"],["#d86a1f","#fff"],["#35302b","#f0d9a0"]];for(let h of n){t.font='700 25px "Segoe UI",Arial,sans-serif';let l=Math.min(620,Math.ceil(t.measureText(h.t).width)+28);if(r+l>2048&&(r=0,o+=i),o+i>2048){h.uv=null;continue}let[f,d]=a[h.k]||Wt(s,c);t.fillStyle=f,t.fillRect(r,o,l,i),t.strokeStyle=d,t.globalAlpha=.5,t.lineWidth=2,t.strokeRect(r+3,o+3,l-6,i-6),t.globalAlpha=1,t.fillStyle=d,t.textAlign="center",t.textBaseline="middle",t.fillText(h.t,r+l/2,o+i/2+1,l-18),h.uv=[r/2048,1-(o+i)/2048,(r+l)/2048,1-o/2048],h.a=l/i,r+=l}let u=new ci(e);return u.colorSpace=_t,u.anisotropy=8,u}var qe,Um,ml=pn(()=>{qn();ei();qe=512;Um=(n,e,t)=>{let i=new ai(n,e,t);return i.wrapS=i.wrapT=Ds,i.minFilter=Jn,i.magFilter=en,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}});function _l(n){n.uniforms.uOv=vn.ov,n.uniforms.uDt=vn.dt,n.uniforms.uOvB=vn.ovB,n.uniforms.uDtC=vn.dtC,n.uniforms.uOrOn=vn.on}async function Vm(n){let e=new ai(new Uint8Array(4),1,1);e.needsUpdate=!0,vn.ov.value=vn.dt.value=e;try{fi=await(await fetch("./ortho/ortho.json")).json()}catch{return vn.on.value=0,null}fi.have&&(Cf=new Set(fi.have));let t=await new jc().loadAsync("./ortho/vue.webp");t.colorSpace=_t,t.flipY=!1,t.needsUpdate=!0,t.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),t.wrapS=t.wrapT=us,vn.ov.value=t,vn.ovB.value.set(fi.x0,fi.z0,fi.size,0);let i=1024,s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(t.image,0,0,i,i);let o=r.getImageData(0,0,i,i).data;vl=new Float32Array(i*i);for(let a=0;a<i*i;a++){let c=o[a*4],u=o[a*4+1],h=o[a*4+2],l=o[a*4+3];vl[a]=l<128?-1:(2*u-c-h)/Math.max(30,c+u+h)}return Mo=i,Fn=new ai(new Uint8Array(Mi*_i*Mi*_i*4),Mi*_i,Mi*_i),Fn.colorSpace=_t,Fn.flipY=!1,Fn.wrapS=Fn.wrapT=Ds,Fn.anisotropy=vn.ov.value.anisotropy,Fn.minFilter=Jn,Fn.magFilter=en,Fn.generateMipmaps=!0,Fn.needsUpdate=!0,n.initTexture(Fn),Fn.image.data=null,vn.dt.value=Fn,km=n,xl=new ai(new Uint8Array(_i*_i*4),_i,_i),xl.colorSpace=_t,xl.needsUpdate=!0,fi}function Gm(n,e){if(!vl)return-1;let t=Math.floor((n-fi.x0)/fi.size*Mo),i=Math.floor((e-fi.z0)/fi.size*Mo);return t<0||i<0||t>=Mo||i>=Mo?-1:vl[i*Mo+t]}function qm(n,e,t){if(!Fn||(vn.dtC.value.z=t?1:0,!t))return;for(;Rf.length;){let{k:c,sk:u,bm:h}=Rf.shift(),l=Tf.get(u);if(!l||l.k!==c){h.close();continue}let f=new Tn(h);f.colorSpace=_t,f.flipY=!1,f.generateMipmaps=!1,f.minFilter=en,Hm(f,u),f.dispose(),h.close(),l.ok=!0;break}let i=Math.floor(n/gl),s=Math.floor(e/gl),r=n/gl-i<.5?-2:-1,o=e/gl-s<.5?-2:-1;Sf.clear();for(let c=0;c<Mi;c++)for(let u=0;u<Mi;u++)Sf.add(i+r+u+","+(s+o+c));vn.dtC.value.x=n,vn.dtC.value.y=e,vn.dtC.value.w=370;let a=0;for(let c of Sf){let u=mM(c),h=Tf.get(u);if(h&&h.k===c)continue;if(Af>3||a>1)break;h&&h.ok&&!h.v&&(Hm(xl,u),a++);let l={k:c,ok:!1,v:!1};if(Tf.set(u,l),Om.has(c)||Cf&&!Cf.has(c)){l.ok=l.v=!0;continue}let[f,d]=c.split(",");Af++,fetch(`./ortho/d/${f}_${d}.webp`).then(p=>{if(!p.ok)throw 0;return p.blob()}).then(p=>createImageBitmap(p,{premultiplyAlpha:"none",colorSpaceConversion:"none",resizeWidth:_i,resizeHeight:_i})).then(p=>Rf.push({k:c,sk:u,bm:p})).catch(()=>{Om.add(c),l.ok=l.v=!0}).finally(()=>Af--)}}var vn,fi,Fn,xl,km,Cf,Tf,Sf,Af,gl,Mi,_i,yl,Om,vl,Mo,Wm,pM,Rf,Hm,mM,Ml=pn(()=>{qn();vn={ov:{value:null},dt:{value:null},ovB:{value:new Mt(0,0,1,0)},dtC:{value:new Mt(0,0,0,0)},on:{value:1}},fi=null,Fn=null,xl=null,km=null,Cf=null,Tf=new Map,Sf=new Set,Af=0,gl=256,Mi=4,_i=512,yl=`
uniform sampler2D uOv,uDt;uniform vec4 uOvB,uDtC;uniform float uOrOn;
vec4 orthoAt(vec2 xz){vec4 o=texture2D(uOv,(xz-uOvB.xy)/uOvB.z);
  float wd=uDtC.z*(1.-smoothstep(uDtC.w*.55,uDtC.w,length(xz-uDtC.xy)));
  if(wd>0.){vec4 d=texture2D(uDt,xz/1024.);wd*=d.a;o.rgb=mix(o.rgb,d.rgb,wd);o.a=max(o.a,wd);}
  o.a*=uOrOn;return o;}`;Om=new Set,vl=null,Mo=0;Wm=()=>vn.ov.value&&vn.ov.value.image&&fi?{img:vn.ov.value.image,...fi}:null,pM=new Re,Rf=[],Hm=(n,e)=>{let[t,i]=e.split(",").map(Number);Fn.generateMipmaps=!0,km.copyTextureToTexture(n,Fn,null,pM.set(t*_i,i*_i))};mM=n=>{let[e,t]=n.split(",").map(Number);return(e%Mi+Mi)%Mi+","+(t%Mi+Mi)%Mi}});function bl(n,e,t=.66,i=0){let s=new hr(n.map(c=>new Re(c[0],c[1])),e),r=s.attributes.position,o=n[0][1],a=n[n.length-1][1];for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getY(c),l=r.getZ(c),f=Math.atan2(u,l),d=1+i*Math.sin(f*7)*Ae(1-(h-o)/(a-o)*1.5,0,1);r.setXYZ(c,u*d,h,l*d*t)}return s.computeVertexNormals(),s}function Ym(){let n=new nt;for(let e of[-1,1]){let t=e>0?2:1,i=t+4;n.piece(new Ot(.078,.32,3,9),"#2b3a55",V(e*.088,.68,0),.99,t),n.piece(new Ot(.058,.32,3,8),"#2b3a55",V(e*.088,.27,0),.99,i),n.piece(vr(.085,.065,.25),"#d9d6cf",V(e*.088,.035,.045),.99,i),Xm(n,e,"#ffffff",!1,.225)}return n.piece(bl([[.001,.82],[.15,.84],[.158,.98],[.165,1.12],[.195,1.3],[.185,1.41],[.09,1.475],[.05,1.49]],12,.6),"#ffffff",null),Pf(n,1.62),n.piece(ya(.108,12,8,0,7,0,1.45),"#15100d",V(0,1.635,-.012,-.18,0,0,[.9,1.12,1.02])),n.geo()}function $m(){let n=new nt;for(let e of[-1,1]){let t=e>0?2:1;n.piece(new Ot(.045,.3,2,6),bo,V(e*.09,.24,0),.99,t+4),n.piece(vr(.09,.045,.25),"#4a3220",V(e*.09,.03,.045),.99,t+4),Xm(n,e,"#ffffff",!0,.235,1.42,1.25)}return n.piece(bl([[.255,.15],[.25,.17],[.225,.5],[.2,.85],[.195,1.1],[.21,1.3],[.195,1.42],[.1,1.49],[.055,1.51]],16,.66,.06),"#ffffff",null,.99,7),Pf(n,1.64),n.piece($i(.098,.104,.1,14),"#f3ead2",V(0,1.735,-.004),Pe.tissu),n.piece($i(.098,.098,.006,14),"#efe4c8",V(0,1.787,-.004)),n.geo()}function Zm(n){for(let e of[-1,1]){let t=e>0?2:1;n.piece(vr(.08,.045,.23),"#5a3a26",V(e*.08,.03,.05),.99,t+4),n.piece(ya(.042,8,6),bo,V(e*.27,.88,.1,0,0,0,[.7,1.15,.9]),.99,e>0?4:3),n.piece(new Ot(.05,.2,3,7),"#ffffff",V(e*.262,1.03,.06,-.25),Pe.tissu,e>0?4:3)}n.piece(bl([[.29,.07],[.285,.09],[.25,.45],[.215,.8],[.2,1],[.215,1.2]],16,.72,.07),"#ffffff",null,Pe.tissu,7),n.piece(bl([[.3,.92],[.295,.94],[.27,1.12],[.24,1.3],[.17,1.44],[.105,1.5]],16,.74,.05),"#ffffff",null,Pe.tissu),Pf(n,1.58),n.piece(ya(.135,16,12),"#ffffff",V(0,1.585,-.035,0,0,0,[.95,1.13,1]),Pe.tissu),n.piece($i(.09,.16,.14,12),"#ffffff",V(0,1.45,-.015),Pe.tissu)}function Jm(){let n=new nt;return Zm(n),n.geo()}function jm(){let n=new nt;Zm(n),n.piece($i(.27,.19,.13,16),"#c9542c",V(0,1.815,-.02)),n.piece($i(.05,.09,.05,10),"#e8dcc0",V(0,1.745,-.02));let e=["#e3a22c","#f0cf3a","#7aa336","#d8602a"];for(let t=0;t<9;t++)n.piece(new an(.075,1),e[t%4],V(Math.cos(t*2.4)*(t?.13:0),1.89,Math.sin(t*2.4)*(t?.13:0)-.02));return n.geo()}function Km(){let n=new nt,e=new vt(3.6,1.9,12,1,2,10).toNonIndexed(),t=e.attributes.position;for(let o=0;o<t.count;o++){let a=t.getZ(o)/6,c=t.getY(o),u=(a>0?1-a*a*.96:1-a*a*.3)*(c<-.5?.45:c<.2?.86:1);t.setX(o,t.getX(o)*u),c>.5&&t.setY(o,c+Math.max(0,a)**2*1.25+Math.max(0,-a)**2*.7)}e.computeVertexNormals(),n.piece(e,"#6e4a2c",V(0,.45,0)),n.piece(vr(2.7,.06,8.6),"#8b6a45",V(0,1.18,-.4)),n.piece($i(.09,.13,8.5,8),"#7b5a38",V(0,5.2,.7,.06)),n.piece($i(.05,.07,10.5,7),"#7b5a38",V(0,6.7,.9,.85));let i=new st,s=[0,10.1,-3,0,3.6,4.6,0,1.9,-3.9],r=[];for(let o=0;o<2;o++)for(let a of o?[0,2,1]:[0,1,2])r.push(s[a*3]+(o?-.02:.02),s[a*3+1],s[a*3+2]);return i.setAttribute("position",new Oe(r,3)),i.computeVertexNormals(),n.piece(i,"#efe6cf",null),n.piece(vr(1.6,1,1.8),"#7f5a37",V(0,1.6,-4)),n.geo()}function Qm(){let n=new nt;return n.piece($i(.05,.09,6.6,8),"#8d9296",V(0,3.3,0),Pe.chrome),n.piece($i(.035,.04,1.5,6),"#8d9296",V(0,6.6,.66,Math.PI/2-.12),Pe.chrome),n.piece(vr(.24,.09,.62),"#62676b",V(0,6.72,1.5)),n.piece(vr(.18,.03,.5),"#ffe2ae",V(0,6.665,1.5),Pe.ampoule),n.geo()}var Pe,nt,V,vr,$i,ya,bo,Xm,Pf,El=pn(()=>{qn();ei();Pe={phare:-9,feu:-8,ampoule:-7,tissu:-6,verre:-5,peinture:-4,chrome:-3},nt=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}add(e,t,i,s){e=e.index?e.toNonIndexed():e,i&&e.applyMatrix4(i);let r=new Ke(t),o=e.attributes.position,a=e.attributes.normal,c=e.attributes.uv;for(let u=0;u<o.count;u++){this.p.push(o.getX(u),o.getY(u),o.getZ(u)),this.n.push(a.getX(u),a.getY(u),a.getZ(u));let h=s?Ge(s,1,Ae(a.getY(u)*.5+.5,0,1)):1;this.c.push(r.r*h,r.g*h,r.b*h),this.u.push(c?c.getX(u):.99,c?c.getY(u):.01)}return this}piece(e,t,i,s=.99,r=-1){let o=this.u.length;this.add(e,t,i);for(let a=o;a<this.u.length;a+=2)this.u[a]=s,this.u[a+1]=r<0?.01:10+r;return this}geo(){let e=new st;return e.setAttribute("position",new Oe(this.p,3)),e.setAttribute("normal",new Oe(this.n,3)),e.setAttribute("color",new Oe(this.c,3)),e.setAttribute("uv",new Oe(this.u,2)),e}},V=(n,e,t,i=0,s=0,r=0,o=1)=>new tt().compose(new W(n,e,t),new tn().setFromEuler(new on(i,s,r,"YXZ")),Array.isArray(o)?new W(...o):new W(o,o,o)),vr=(n,e,t)=>new vt(n,e,t),$i=(n,e,t,i=6)=>new Yt(n,e,t,i,1),ya=(n,e=10,t=8,...i)=>new zn(n,e,t,...i),bo="#7a5038";Xm=(n,e,t,i,s=.24,r=1.4,o=1)=>{let a=e>0?4:3;n.piece(new Ot(.047*o,.23,3,8),t,V(e*s,r-.15,0,0,0,e*.12),.99,a),n.piece(new Ot(i?.05*o:.034,.22,3,8),i?t:bo,V(e*(s+.035),r-.4,.045,-.32),.99,a),n.piece(ya(.042,8,6),bo,V(e*(s+.035),r-.56,.1,0,0,0,[.7,1.15,.9]),.99,a)},Pf=(n,e=1.6)=>{n.piece($i(.052,.058,.12,8),bo,V(0,e-.13,0)),n.piece(ya(.102,14,11),bo,V(0,e,.008,0,0,0,[.86,1.14,.98]))}});function kf(n,e){for(let t of n0.near(n,e,1))if(Yi(t,n,e))return!0;return!1}function i0(){let n=(e,t,i,s,r)=>{for(let o=0;o<de.nz;o++)for(let a=0;a<de.nx;a++){let c=de.x0+a*de.cell,u=de.z0+o*de.cell,h=Math.hypot(c-e,u-t);if(h>s)continue;let l=o*de.nx+a;if(de.H[l]<1.2)continue;let f=Ae((h-i)/(s-i),0,1);f=f*f*(3-2*f),de.H[l]=Ge(r(c,u),de.H[l],f)}};n(16,24,44,96,(e,t)=>3.3+Ae((t+12)*.045,0,4)+Ae((e-20)*.02,0,1)),n(400,58,34,80,()=>34.4)}function Zi(n,e,t,{t:i=.4,type:s="plein",o:r=.72,haut:o=.5,bas:a=0,fl:c=1}={}){let u=new vi([Os(-n/2,0),Os(n/2,0),Os(n/2,e),Os(-n/2,e)]),h=n/t,l=h*r/2;for(let d=0;d<t;d++){let p=-n/2+h*(d+.5),x=new ur,m=s==="plein"?l*c:l*1.35*c,g=Math.max(a+.3,e-o-m);x.moveTo(p-l,a+.01),x.lineTo(p+l,a+.01),x.lineTo(p+l,g),s==="plein"?x.absellipse(p,g,l,m,0,Math.PI,!1,0):(x.quadraticCurveTo(p+l*.96,g+m*.62,p,g+m),x.quadraticCurveTo(p-l*.96,g+m*.62,p-l,g)),x.lineTo(p-l,a+.01),u.holes.push(x)}let f=new Ui(u,{depth:i,bevelEnabled:!1,curveSegments:s==="plein"?9:4});return f.translate(0,0,-i),f}function Al(n,e){return new Ui(new vi(n.map(i=>Os(...i))),{depth:e,bevelEnabled:!1})}function yr(n,e,t,i,s=.85,r=.34){let o=(c,u)=>Me(e.x,0,e.z,e.r).multiply(Me(c,u,-.18));n.a(bt(e.l,.1,.2),i,o(0,t+s),0).a(bt(e.l,.1,.2),i,o(0,t+.06),0);let a=Math.max(1,Math.round(e.l/r));for(let c=0;c<a;c++)n.b(Tt(.055,.085,s-.12,5,!0),i,o(-e.l/2+(c+.5)*e.l/a,t+s/2),0)}function xs(n,e,t,i,s,r,o=1){let a=Math.max(2,Math.round(e.l/r));for(let c=0;c<a;c++){let u=Me(e.x,0,e.z,e.r).multiply(Me(-e.l/2+(c+.5)*e.l/a,t,-.16));s==="rond"?n.b(new nn(.2*o,.065*o,4,9),i,u.multiply(Me(0,.24*o,0)),0):s==="pointe"?n.b(Al([[-.32*o,0],[.32*o,0],[.32*o,.3*o],[0,.72*o],[-.32*o,.3*o]],.2),i,u,0):n.b(bt(r*.5,.5*o,.24),i,u.multiply(Me(0,.25*o,0)),0)}}function r0(n,e,t,i,s,r,o=6,a=.17,c=.32){let u=Math.max(1,Math.round(s/a));for(let h=0;h<u;h++)n.box(e+0,s*(u-h)/u+1.2,c+.02,t,-1.2-0,i+c*(h+.5),r,o);return u*c}function vs(n,e,t,i,s,r,o,{ry:a=0,fg:c="#1b1b1b",bg:u=null,ar:h=!1}={}){s0.push({t:[].concat(e),w:t,h:i,fg:c,bg:u,m:n.B.clone().multiply(Me(s,r,o,a))})}function Cl(n,e,t,i,s,r=.3,o=0){n.a(bt(e.l+.02,i,r),s,Me(e.x,0,e.z,e.r).multiply(Me(0,t+i/2,-r/2)),o)}function yM(){let n=new Cn(If,Math.PI-.12),e=3.95,t=n.cotes();n.y=Math.max(De(1,-9),De(-12,-5))+.35,n.B=Me(n.x,n.y,n.z,n.f),n.dalle(-3.5,4.45,Xe,0,1.004),n.dalle(e+.55,.35,Xe,0,1.012),n.dalle(e*2+.75,.3,Xe,0,1.016),n.dalle(e*2+1.05,.05,"#d9d5c8",6,.985),n.dalle(.9,e*2,"#efe6cf",7,.76);for(let h of t){let l=Me(h.x,0,h.z,h.r),f=h.i<7;for(let d=0;d<2;d++){let p=.95+d*e,x=e-.12;if(f){let m=Math.max(2,Math.round(h.l/2.3));n.a(Zi(h.l+.12,x,m,{t:.42,o:.74,haut:.62}),Xe,l.clone().multiply(Me(0,p,0)),0),yr(n,h,p,Xe,.82)}else{Cl(n,h,p,x,"#ebe6d9");for(let m=-h.l/2+2;m<h.l/2-1;m+=3.1)n.b(gs(1,1.9),"#2c3a3a",l.clone().multiply(Me(m,p+.9,0)),2)}}n.a(bt(h.l+.1,.42,.3),Xe,l.clone().multiply(Me(0,e*2+1.25,-.15)),0),xs(n,h,e*2+1.45,Xe,"rond",.46)}for(let h of t)if(h.i<7)for(let l=0;l<2;l++){let f=Math.max(1,Math.round(h.l/3.4));for(let d=0;d<f;d++)n.b(gs(1.15,2.6),l?"#5b4028":"#3f5a4c",Me(h.x*.765,0,h.z*.765,h.r).multiply(Me((-h.l/2+(d+.5)*h.l/f)*.75,.95+l*e,.02)),8)}let[i,s]=n.uv(-6.2-n.x,-3.4-n.z),r=e*2+1.05,o=3.5;n.box(o,8.2,o,i,r,s,Xe,0);for(let h of[2.3,5.6,7.9])n.box(o+.35,.2,o+.35,i,r+h,s,Xe,0);for(let h=0;h<4;h++){let l=Me(i,0,s,h*Ft);for(let[f,d]of[[.35,1.75],[2.9,2.4],[6,1.6]])for(let p of[-.72,.72])n.a(gs(.72,d,.05),"#39433f",l.clone().multiply(Me(p,r+f,o/2-.02)),7),n.b(new nn(.4,.06,4,8,Math.PI),Xe,l.clone().multiply(Me(p,r+f+d-.36,o/2+.03)),0)}n.box(o+.5,.75,o+.5,i,r+8.1,s,_a,8);for(let h=0;h<4;h++)xs(n,{x:i+Math.sin(h*Ft)*(o/2+.25),z:s+Math.cos(h*Ft)*(o/2+.25),l:o+.5,r:h*Ft},r+8.8,_a,"pointe",.62,.8);for(let h of[-1,1])for(let l of[-1,1])n.a(new fr(.24,1.5,6),_a,Me(i+h*(o/2),r+9.6,s+l*(o/2)),8);n.a(Tt(1.25,1.35,.7,10),Xe,Me(i,r+9,s),0);let a=[];for(let h=0;h<=9;h++){let l=h/9;a.push(Os(1.3*Math.cos(l*Ft)*(1+.12*Math.sin(l*Math.PI)),l*2.5+(l>.85?(l-.85)*2:0)))}n.a(new hr(a,14),_a,Me(i,r+9.3,s),8),n.a(Tt(.05,.05,1.1,5),"#d8b64a",Me(i,r+12.5,s),8);let c=t[6],u=Me(c.x,0,c.z,c.r);for(let h=0;h<5;h++)n.a(bt(3.6,.9-h*.18+2,.34),"#dcd6c8",u.clone().multiply(Me(-1,(.9-h*.18)/2-1,.17+h*.32)),6);Bn.push(If);for(let[h,l]of[[-15,-12],[2,-14],[17,-6]])Hs.push([h,n.y+4.2,l]);return Object.assign(n,{k:20})}function _M(){let n=new Cn(Df,Math.PI),e=n.cotes(),t=5.3;n.dalle(-3,3.15,"#e4dfd2",6,1.012),n.dalle(t,.35,Xe,0,1.004),n.dalle(t+.34,.04,"#bdb8ac",6,.98),n.dalle(.15,t-.2,"#f3efe2",7,.86);for(let o of e){let a=Me(o.x,0,o.z,o.r),c=Math.max(1,Math.round(o.l/3.7));o.i===9?(n.a(Zi(o.l,t,3,{t:.5,type:"ogive",o:.86,haut:.35,fl:.8}),Xe,a.clone().multiply(Me(0,.1,0)),0),n.a(Zi(o.l,t-.05,3,{t:.5,type:"ogive",o:.8,haut:.55,fl:.8}),Eo,a.clone().multiply(Me(0,.1,-.5)),0)):(n.a(Zi(o.l,t,c,{t:.4,type:"ogive",o:.78,haut:.4}),Xe,a.clone().multiply(Me(0,.1,0)),0),n.a(Zi(o.l,t-.05,c,{t:.4,type:"ogive",o:.71,haut:.62}),Eo,a.clone().multiply(Me(0,.1,-.4)),0),yr(n,o,.15,Xe,.8,.4)),n.a(bt(o.l,.5,.3),Xe,a.clone().multiply(Me(0,t+.6,-.15)),0),xs(n,o,t+.85,Xe,"carre",1.7);for(let h=0;h<c;h++)n.b(Rl(1.5,3.1),"#43615c",Me(o.x*.865,0,o.z*.865,o.r).multiply(Me((-o.l/2+(h+.5)*o.l/c)*.86,.15,.02)),2)}let i=e[9];for(let o=0;o<4;o++)n.a(bt(9,2+(.6-o*.15),.36),"#dcd6c8",Me(i.x,0,i.z,i.r).multiply(Me(0,.15-o*.15-(2+(.6-o*.15))/2,.2+o*.34)),6);let[s,r]=n.uv(-82.3-n.x,253-n.z);n.a(Tt(4.5,4.6,1.1,20),Xe,Me(s,t+.9,r),0),n.dome(4.35,s,t+1.4,r,"#dcc47a",.86,8);for(let o=0;o<12;o++)n.b(new nn(4.38,.07,4,10,Ft).scale(1,.86,1),"#f4ecd0",Me(s,t+1.4,r,o*Math.PI/6),0);n.a(Tt(.07,.07,1.6,5),"#d8b64a",Me(s,t+5.9,r),8);for(let[o,a]of[[-101.6,288.5],[-65.6,289]]){let[c,u]=n.uv(o-n.x,a-n.z);n.box(2.8,t+1.6,2.8,c,0,u,Xe,0),n.a(Tt(.95,1.15,6.4,10),Xe,Me(c,t+4.6,u),0),n.a(Tt(1.75,1,.7,10),Xe,Me(c,t+7.9,u),0),n.a(Tt(1.72,1.72,.7,10,!0),Xe,Me(c,t+8.5,u),0),n.a(Tt(.75,.75,2.1,10),Xe,Me(c,t+9.2,u),0);for(let h=0;h<5;h++)n.b(Rl(.5,1.4),"#4a6a64",Me(c,t+8.5,u,h*Math.PI*.4).multiply(Me(0,0,.72)),7);n.a(Tt(1.05,.8,.35,10),Xe,Me(c,t+10.4,u),0),n.a(new zn(.95,12,9).scale(1,1.55,1),"#f3ead0",Me(c,t+11.8,u),0),n.a(Tt(.05,.05,1.1,5),"#d8b64a",Me(c,t+13.6,u),8)}Bn.push(Df);for(let[o,a]of[[-78,226],[-110,268],[-50,268]])Hs.push([o,n.y+4.5,a]);return Object.assign(n,{k:21})}function MM(){let n=new Cn(Lf,Math.PI-.1),e=n.cotes(),t=4.4;n.dalle(-2.5,3.05,"#e6e0d2",0,1.004),n.dalle(t+.5,.3,Xe,0,1.03),n.dalle(.55,t-.05,"#f1ecdd",7,.72);for(let i of e){let s=Me(i.x,0,i.z,i.r);if(i.i===3){n.a(Zi(i.l+.2,t,4,{t:.4,type:"ogive",o:.8,haut:.45}),Xe,s.clone().multiply(Me(0,.55,.1)),0),yr(n,i,.55,"#efe6c9",.85);for(let o=0;o<=4;o++)n.b(Tt(.2,.24,.3,8),"#d9b765",s.clone().multiply(Me(-i.l/2+o*i.l/4,2.75,.1)),8);n.b(Rl(1.5,2.4),"#7a4a34",s.clone().multiply(Me(i.l/8,2.9,-.2)),8)}else{Cl(n,i,.55,t,"#ece6d6");for(let o=-i.l/2+1.6;o<i.l/2-1;o+=2.6)n.b(Rl(.9,2),"#33423f",s.clone().multiply(Me(o,1.4,0)),2)}xs(n,i,t+.78,Xe,"pointe",.55,.55)}return n.a(Tt(1.1,1.2,1.6,8),Xe,Me(1.5,t+1.5,1.5),0),n.dome(1.25,1.5,t+2.3,1.5,Xe,1.1),Bn.push(Lf),n}function bM(){let n=new Cn(Uf,-Ft-.18),e=n.cotes(),t=6.4,i=n.lo-n.y;n.dalle(i-1.5,-i+1.55,"#cfc8b8",0,1),n.dalle(t,.3,Xe,0,1.006),n.dalle(.05,t-.05,"#e9e3d3",7,.7);for(let a of e){let c=Me(a.x,0,a.z,a.r);if(a.i===1)n.a(Zi(a.l,3.3,6,{t:.4,type:"ogive",o:.76,haut:.4}),Xe,c.clone().multiply(Me(0,t-3.3,0)),0),Cl(n,a,0,t-3.3,"#e7e2d4"),yr(n,a,t-3.3,Eo,.8,.4);else{Cl(n,a,0,t,"#e2dccd");for(let h=-a.l/2+1.8;h<a.l/2-1.2;h+=3.4)n.b(bt(.85,1.7,.08),"#2e3734",c.clone().multiply(Me(h,3.4,.01)),2)}n.a(bt(a.l,.55,.32),Eo,c.clone().multiply(Me(0,t+.5,-.16)),0),xs(n,a,t+.75,Eo,"pointe",.85,.95)}let[s,r]=n.uv(44.6-n.x,-161-n.z),o=3.1;n.box(o,16.5+1,o,s,-1,r,"#e4dfd1",0);for(let a of[4.2,8.1,12,15.6])n.box(o+.28,.2,o+.28,s,a,r,"#d3cdbd",0);for(let a=0;a<4;a++){let c=Me(s,0,r,a*Ft);for(let h of[5.4,9.3,13.1])n.a(gs(.75,1.6,.05),"#2b322f",c.clone().multiply(Me(0,h,o/2-.02)),7);let u={x:s+Math.sin(a*Ft)*(o/2+.2),z:r+Math.cos(a*Ft)*(o/2+.2),l:o+.4,r:a*Ft};n.a(bt(u.l,.7,.25),Xe,Me(u.x,0,u.z,u.r).multiply(Me(0,16.7,-.12)),0),xs(n,u,17,Eo,"pointe",.6,.8)}for(let a=0;a<8;a++)n.b(Tt(.09,.09,1.7,5),Xe,Me(s+Math.sin(a*Math.PI/4)*.85,17.3,r+Math.cos(a*Math.PI/4)*.85),0);return n.a(Tt(1.15,1.15,.2,10),Xe,Me(s,18.2,r),0),n.dome(1.05,s,18.3,r,"#d9ddd6",.8),n.a(Tt(.05,.05,.9,5),"#d8b64a",Me(s,19.5,r),8),Bn.push(Uf),Hs.push([38,n.y+5,-152]),n}function EM(){let n=new Cn(Nf,Ft-.24),e=n.w,t=n.d,i=t/2,s=n.lo-n.y-1.2;n.box(e,-s,t,0,s,0,"#d9d4c7",0);let r=e*.06,o=e*.56,a=8.6;n.box(o,a,t-2.2,r,0,-1.1,"#f0ece1",0),n.a(Zi(o,3,14,{t:.45,o:.68,haut:.5,bas:.55}),Xe,Me(r,a-3,i-.05),0),n.box(o,3,.2,r,a-3,i-1.6,"#cfd6cc",7),n.a(bt(o,a-3,.45),Xe,Me(r,(a-3)/2,i-.28),0),n.box(o+.3,.35,1.8,r,a,i-.9,Xe,0),n.box(o+.3,.18,.3,r,a-3.1,i+.02,Xe,0);for(let d of[-3.6,0,3.6])n.a(gs(2.3,3.9,.08),_a,Me(r+d,.05,i-.05),8);for(let d of[-7,7])n.b(gs(1.3,2.6,.08),"#2b4a40",Me(r+d,1,i-.05),2);vs(n,"BANQUE",4.2,.62,r,a-3.65,i+.04,{fg:"#25302c"}),xs(n,{x:r,z:i,l:o,r:0},a+.3,Xe,"rond",.62);let c=r-o/2-e*.1,u=e*.2;n.box(u,9.4,t-1.2,c,0,-.7,"#f0ece1",0);for(let d of[.1,4.7])n.a(Zi(u,4.3,3,{t:.5,o:.72,haut:.6,bas:.1}),Xe,Me(c,d,i+.6),0),n.box(u,4.2,.15,c,d,i-.6,"#c7d0c6",7),yr(n,{x:c,z:i+.6,l:u,r:0},d+.1,Xe,.75,.3);n.box(u+.5,.4,t,c,9.3,0,Xe,0),xs(n,{x:c,z:i+.6,l:u,r:0},9.65,Xe,"rond",.62);let h=-e/2+e*.07,l=e*.16;n.box(l,7.2,t-4,h,0,-1.6,"#ece8dc",0);for(let d of[.7,4.1])for(let p of[-1.4,1.4])n.b(gs(1.35,2.4,.08),"#2f6b52",Me(h+p,d,i-3.6),8);let f=e/2-2.9;n.box(4.6,13.2,4.8,f,0,i-2.2,Xe,0);for(let d of[3,6.9,10.4])n.b(gs(1,2.1,.08),"#3a4f49",Me(f,d,i+.2),2),n.b(gs(1,2.1,.08),"#3a4f49",Me(f+2.32,d,i-2.2,Ft),2),n.box(5,.22,5.2,f,d-.5,i-2.2,Xe,0);n.box(5.1,.4,5.3,f,13.2,i-2.2,Xe,0);for(let d=0;d<4;d++)xs(n,{x:f+Math.sin(d*Ft)*2.5,z:i-2.2+Math.cos(d*Ft)*2.6,l:5,r:d*Ft},13.6,Xe,"pointe",.7,.8);return n.dome(1.7,f,13.6,i-2.2,Xe,.9),r0(n,o,r,i,.75,"#d2cdc0"),n.box(e-1,.3,t-2,0,a+.1,-1,"#7c9a86",3),Bn.push(Nf),n.bloc(r-o/2,i-1,r+o/2,i+1.4),Hs.push([...n.monde(0,i+7),0].reduce((d,p,x)=>x===2?[d[0],n.y+5,d[1]]:[...d,p],[])),n}function wM(){let n=new Cn(zf,-Ft+.1),e=n.w,t=10.6,i=n.cotes(),s=n.lo-n.y-1.5;n.dalle(s,-s+.1,"#4b4744",1,1),n.dalle(.1,t-.3,"#e9b95c",0,.93),n.dalle(t-.2,.5,Xe,0,1.02);for(let a of i){if(a.l<2.2)continue;let c=Me(a.x,0,a.z,a.r),u=Math.max(1,Math.round(a.l/3.1));n.a(Zi(a.l+.1,t-.2,u,{t:.4,o:.82,haut:.55}),Xe,c.clone().multiply(Me(0,.1,0)),0);for(let h of[1.3,4.7])n.a(bt(a.l*.93,1.75,.1),"#416a86",Me(a.x*.95,0,a.z*.95,a.r).multiply(Me(0,h+.9,0)),2);n.a(bt(a.l*.93,2.2,.1),"#e6e1d3",Me(a.x*.95,0,a.z*.95,a.r).multiply(Me(0,8.6,.02)),0)}let[r,o]=[0,n.d/2-1.5];n.box(9,.35,5,r,3.6,o+2,Xe,0);for(let a of[-4,-1.4,1.4,4])n.box(.5,3.6,.5,r+a,0,o+4.1,Xe,0);return n.box(9.2,.8,.25,r,3.9,o+4.5,Xe,0),vs(n,"BANQUE CENTRALE DES COMORES",8,.5,r,4.3,o+4.64,{fg:"#22423a"}),r0(n,9,r,o+4.3,Math.max(.6,-n.g(r,o+6)),"#dcd8cc"),Bn.push(zf),n.bloc(r-4.5,o,r+4.5,o+5),n}function TM(){let n=new Cn(Ff,Math.PI+.15,{}),e=n.w,t=n.d,i=t/2,s=3.4,r=n.lo-n.y-1;n.box(e,-r+s,t,0,r,0,"#ece8de",0),n.box(e-1.4,3.5,t-3.6,0,s,-1.1,"#d8d2c4",0),n.box(e+1,.55,t+1,0,s+3.6,0,"#e6e2d6",6),n.box(e+1.3,.18,t+1.3,0,s+4.15,0,"#8f8b82",6);for(let u=-e*.12;u<e/2-.6;u+=.42)n.b(bt(.12,3.3,.55),"#6b2f28",Me(u,s+1.7,i-2.7,.5),8);n.box(e*.62,3.3,.1,e*.19,s,i-3.05,"#3a2320",2),n.box(.35,3.5,t-3,-e/2+.35,s,-1,"#8a3a30",0);let o=-e*.27;n.box(e,.25,2.6,0,s-.2,i-1.2,"#d9d4c8",6);for(let u of[.5,.95])n.box(e*.62,.09,.08,e*.19,s+u,i-.05,"#9c4a3e",8);for(let u=-e*.1;u<e/2;u+=1.6)n.b(bt(.08,1,.08),"#9c4a3e",Me(u,s+.5,i-.05),8);n.box(5.4,.4,4.6,o,s+3.2,i+1.2,Xe,0);for(let u of[-2.3,2.3])n.box(.35,3.2,.35,o+u,s,i+.2,Xe,0);vs(n,["\u062F\u0627\u0631 \u0627\u0644\u0642\u0636\u0627\u0621 \u0628\u0645\u0648\u0631\u0648\u0646\u064A","PALAIS DE JUSTICE"],4.8,1.15,o,s+4.25,i+3.5,{fg:"#1c4a37",bg:"#f4f2ea"});let a=s-n.g(o,i+5),c=Math.round(a/.18);for(let u=0;u<c;u++)n.box(4.6,.22,.36,o,s-.2-u*a/c,i+.3+u*.33,"#cfcabd",6);for(let u of[-2.45,2.45]){let h=Math.hypot(c*.33,a);n.a(bt(.3,.75,h),Xe,Me(o+u,s-a/2+.1,i+.3+c*.165,0,Math.atan2(a,c*.33)),0)}for(let u=-e*.05;u<e/2-1;u+=2.7)n.b(bt(1.3,.9,.08),"#2c3638",Me(u,1.9,i+.01),2);return n.a(Tt(.05,.05,5,5),"#c9c9c4",Me(o+3,s+6.6,i),8),Vf(n,o+3,s+8.5,i,1.9),Bn.push(Ff),n.bloc(o-2.4,i-.5,o+2.4,i+.3+c*.33),n}function SM(){let n=new Cn(Bf,-Ft+.46),e=n.w,t=n.d,i=t/2,s=3.7,r=n.lo-n.y-1;n.box(e,-r+s,t,0,r,0,"#eae6da",0),n.box(e-4.4,3.3,t-4.6,0,s,0,"#efe9da",7),n.box(e+.3,.25,t+.3,0,s-.05,0,"#dcd7ca",0);for(let[p,x,m]of[[0,e,i],[Math.PI,e,i],[Ft,t,e/2],[-Ft,t,e/2]]){let g=Me(0,0,0,p),_={x:Math.sin(p)*m,z:Math.cos(p)*m,l:x,r:p};yr(n,_,s+.2,Xe,.85,.3);for(let y=-x/2+.25;y<=x/2;y+=(x-.5)/Math.round(x/3.1))n.a(Tt(.13,.16,2.6,7),Xe,g.clone().multiply(Me(y,s+2.1,m-.25)),0);for(let y=-x/2+2.6;y<x/2-1.5;y+=3.6)n.b(bt(1.1,1.5,.08),"#333f42",g.clone().multiply(Me(y,1.9,m)),2),n.b(bt(1.1,.07,.12),Xe,g.clone().multiply(Me(y,1.9,m)),0),x>20&&n.b(bt(1.1,2.3,.08),"#6a4a30",g.clone().multiply(Me(y,s+1.3,m-2.28)),8)}let o=new st,a=e/2+1.1,c=i+1.1,u=s+3.35,h=u+2.7,l=e/2-i,f=[[-a,u,c],[a,u,c],[a,u,-c],[-a,u,-c],[-l,h,0],[l,h,0]],d=[[0,1,5],[0,5,4],[1,2,5],[2,3,4],[2,4,5],[3,0,4]];return o.setAttribute("position",new Oe(d.flat().flatMap(p=>f[p]),3)),o.computeVertexNormals(),n.a(o,"#8f8a80",Me(0,0,0),3),n.box(e+2.2,.12,t+2.2,0,u-.12,0,"#5a5148",8),vs(n,"MUS\xC9E NATIONAL DES COMORES",6.5,.55,0,3.05,i+.05,{fg:"#26322f",bg:"#f1eee3"}),Bn.push(Bf),n}function AM(){let n=new Cn(Of,-Ft+.13),e=n.w,t=n.d,i=t/2,s=n.lo-n.y-1.5,r=11.2,o="#cbbfa8";n.box(e,-s+.1,t,0,s,0,"#a9a294",6),n.box(e,r,15,0,0,i-8.6,o,6);for(let u of[-e/2+9,0,e/2-9])n.box(u?18:22,r-2.4,t-15,u,0,-7.5,o,6);n.box(e-16,r-3.4,9,0,0,-i+4.5,o,6),n.box(e+1.2,.7,17,0,r,i-8.2,"#dcd2bd",6);let a=16,c=e/a;for(let u=0;u<a;u++){let h=-e/2+(u+.5)*c,l=c*.33;n.a(Al([[-l,.5],[-l*.72,0],[l*.72,0],[l,.5],[l,4.6],[l*.72,5.2],[-l*.72,5.2],[-l,4.6]],.12),"#44648f",Me(h,5,i-1.1),2);for(let f of[-1,1])n.box(.42,6.5,1,h+f*c*.41,4.4,i-.75,"#ddd3bf",6);n.b(bt(l*2,.09,.1),"#e7e0cf",Me(h,7.4,i-.98),0),n.b(bt(.09,5.1,.1),"#e7e0cf",Me(h,7.6,i-.98),0)}n.box(e,.55,1.6,0,4,i-.6,"#ddd3bf",6);for(let u=0;u<=a;u++)n.box(.6,4.1,.6,-e/2+.3+u*(e-.6)/a,0,i-.7,"#d3c8b2",6);n.box(e-1,3.6,.12,0,.1,i-1.05,"#33505a",2);for(let u=0;u<7;u++)n.box(e*.62,1.5+-.15*u+1.5,.42,0,-3,i+.2+u*.4,"#b9b2a4",6);vs(n,["\u0642\u0635\u0631 \u0627\u0644\u0634\u0639\u0628","PALAIS DU PEUPLE"],13,2,0,r+1.5,i+.5,{fg:"#17553c",bg:"#eee7d6"});for(let u of[-9,0,9]){let h=n.g(u,i+9);n.a(Tt(.06,.09,11,6),"#d4d6d6",Me(u,h+5.5,i+9),8),Vf(n,u,h+9.9,i+9,2.6)}Bn.push(Of),n.bloc(-e*.31,i-.5,e*.31,i+2.8);for(let u of[-30,0,30]){let[h,l]=n.monde(u,i+8);Hs.push([h,n.y+6,l])}return n}function RM(){let n=new Cn(Sl,.32),e=n.w,t=n.d,i=t/2,s=n.lo-n.y-1.5,r=24;n.box(e,-s+.05,t,0,s,0,"#8f8d88",6);let o=6;for(let[d,p,x,m]of[[-e*.33,e*.27,2,t*.72],[e*.33,e*.27,2,t*.72],[0,e*.3,-6,t*.5]]){n.box(p,r,m,d,0,x,"#3f6d96",2);for(let g=0;g<7;g++)n.box(p+.5,.32,m+.5,d,g*4,x,"#cfd6dc",6);if(d)for(let g of[-1,1]){let _=g===Math.sign(d),y=_?p*.34:p*.16;n.box(y,r,.5,d+g*(p/2-y/2),0,x+m/2+.35,"#ffffff",5),_&&n.box(.5,r,m*.6,d+g*(p/2+.3),0,x+m*.2,"#ffffff",5)}}n.box(e*.36,5,t*.62,0,0,-1,"#b9c2c8",6);let a=new vi,c=30,u=d=>Math.sin(d*Math.PI*2.35+.5)*2.3;for(let d=0;d<=c;d++)d?a.lineTo((d/c-.5)*(e+7),u(d/c)):a.moveTo(-(e+7)/2,u(0));for(let d=c;d>=0;d--)a.lineTo((d/c-.5)*(e+7),u(d/c)+.75);a.closePath();let h=new Ui(a,{depth:t*.86,bevelEnabled:!1});n.a(h,"#c8431f",Me(0,r+2.4,-t*.4),8);let l=new vi;for(let d=0;d<=c;d++)d?l.lineTo((d/c-.5)*(e+7.6),u(d/c)+.76):l.moveTo(-(e+7.6)/2,u(0)+.76);for(let d=c;d>=0;d--)l.lineTo((d/c-.5)*(e+7.6),u(d/c)+1.25);l.closePath(),n.a(new Ui(l,{depth:t*.88,bevelEnabled:!1}),"#d9dcdc",Me(0,r+2.4,-t*.41),6);for(let d of[-e*.44,-e*.22,e*.22,e*.44])for(let p of[-8,i*.62])n.box(.7,3.2,.7,d,r-.2,p,"#d0d4d6",6);let f=-e*.33;n.box(e*.3,1.5,13,f,o,i-2,"#dfe3e5",6),n.box(e*.3,.12,13,f,o-.13,i-2,"#7d8a92",8);for(let d of[-9,9])for(let p of[-1,1])n.a(Tt(.32,.42,o+.8,8),"#c9ced1",Me(f+d+p*1.5,o/2,i+2.4,0,0,-p*.42),6);return vs(n,"URGENCES",10,1.2,f,o+.75,i+4.56,{fg:"#f4f8fb",bg:"#2a4f86"}),vs(n,"H\xD4PITAL EL MAAROUF",17,1.5,e*0,6.2,i*.55,{fg:"#ffffff",bg:"#23508c"}),Bn.push(Sl),n}function CM(){let n=new Cn(e0,-.32,{y:0}),e=Zt(31),t=n.w-20,i=-n.w/2+1,s=n.d-1,r=12,o=11,a=t/r,c=s/o,u=(v,b)=>De(...n.monde(v,b)),h=[];for(let v=0;v<r;v+=3){let b=-1e9;for(let M=0;M<=3;M++)for(let R=0;R<=6;R++)b=Math.max(b,u(i+(v+M)*a,-s/2+R*s/6));h.push(b+4.7)}let l=v=>h[Ae(v/3|0,0,3)],f="#b3aea3";for(let v=0;v<r;v++)for(let b=0;b<o;b++){let M=i+(v+.5)*a,R=-s/2+(b+.5)*c;v>2&&v<7&&b>4&&b<9||e()<.05||n.box(a-.4,.14,c-.4,M,l(v)+.46,R,e()<.2?"#96928a":f,6)}for(let v=0;v<=r;v++){let b=Math.max(l(v),l(Math.max(0,v-1)));n.box(.42,.8,s,i+v*a,l(Math.min(r-1,v)),0,"#a29d92",6),v%3===0&&v&&n.box(.4,Math.abs(l(Math.min(r-1,v))-l(v-1))+.8,s,i+v*a,Math.min(l(Math.min(r-1,v)),l(v-1)),0,"#a29d92",6)}for(let v=0;v<=o;v++)for(let b=0;b<4;b++)n.box(a*3,.8,.42,i+(b*3+1.5)*a,h[b],-s/2+v*c,"#a29d92",6);for(let v=0;v<=r;v+=2)for(let b=0;b<=o;b+=2){let M=i+v*a,R=-s/2+b*c,D=u(M,R),T=l(Math.min(r-1,v));n.a(Tt(.3,.34,T-D+.8,10),"#c9c4b8",Me(M,(T+D-.8)/2,R),0),n.bloc(M-.3,R-.3,M+.3,R+.3)}for(let v=1;v<r;v+=2)for(let b=1;b<o;b+=2){if(e()<.25||v>2&&v<7&&b>4&&b<9)continue;let M=i+(v+0)*a+a,R=-s/2+b*c+c*.5,D=u(M,R);n.box(3.6,1.25,1.15,M,D-.4,R,"#d9d6cc",0),n.box(3.8,.09,1.35,M,D+.85,R,"#eceae2",8);for(let T=0;T<9;T++){let E=["#d8432f","#e79a2b","#f0cf3a","#6da23a","#8a4a2a","#c7b98a","#3f7d3a"][e()*7|0];n.b(new an(.13+e()*.09,0),E,Me(M-1.6+T*.4,D+1.02,R+(e()-.5)*.7),0)}n.bloc(M-1.8,R-.6,M+1.8,R+.6)}let d=n.w/2-9.2,p=17,x=Math.max(u(d,-s/2),u(d,s/2),u(d+8,0))+.2,m=Math.min(u(d-8,-s/2),u(d-8,s/2))-1;n.box(p-3,x-m+7,s-2,d-1.4,m,0,"#ece6d6",0),n.box(p,.3,s-1,d,x+3.3,0,"#e6e0d0",0);let g={x:d+p/2,z:0,l:s-1,r:Ft},_=n.B;yr(n,g,x+3.6,"#f0ebdd",.9,.36);for(let v=-s/2+1;v<s/2;v+=3.7)n.box(.35,x-m+3.4,.35,d+p/2-.3,m,v,"#ece6d6",0),n.box(.3,3,.3,d+p/2-.3,x+3.6,v,"#ece6d6",0),n.b(bt(.1,2.6,2.6),v%2>0?"#8f3a30":"#3f6f86",Me(d+p/2-2.88,x+1.35,v+1.8),8),n.b(bt(.1,1.9,1.3),"#5b4632",Me(d+p/2-2.88,x+4.7,v+1.8),8);n.a(bt(p+1.4,.12,s+.6),"#dfe1df",Me(d,x+7.1,0,0,0,-.05),3),vs(n,"MARCH\xC9 VOLO-VOLO",9,1,d+p/2+.02,x+3.05,0,{ry:Ft,fg:"#fff6de",bg:"#1f6a4d"}),n.bloc(d-p/2+.1,-s/2+1,d+p/2-2.8,s/2-1);let y=[];for(let[v,b]of[[i,-s/2],[i+t,-s/2],[i+t,s/2],[i,s/2]])y.push(...n.monde(v,b));Tl(y,"#a8a398",wl.beton,.1),n.halle=y;for(let v of[.25,.75])for(let b of[-.25,.25]){let[M,R]=n.monde(i+t*v,s*b);Hs.push([M,l(v*12)-.35,R])}return n}function PM(){let n=new Cn([-2087,4381,-2062,4371.5,-2058,4384,-2083,4392],.36),e=25,t=12,i=t/2-1,s=Zt(8),r="#4d4844",o=n.lo-n.y-1.5,a=(c,u,h,l,f,d,p=0)=>{let x=Math.hypot(h-c,l-u),m=Math.atan2(-(l-u),h-c),g=Math.ceil(x/1.05);for(let _=0;_<g;_++){let y=(_+.5)/g,v=Ge(f,d,y)+(s()-.5)*.75,b=Ge(c,h,y),M=Ge(u,l,y);p&&_%3===1?(n.box(x/g+.03,1.5-o,.62,b,o,M,r,1,m),n.box(x/g+.03,Math.max(.3,v-3),.62,b,3,M,r,1,m)):n.box(x/g+.03,v-o,.62,b,o,M,r,1,m)}};n.box(e,-o+.9,t,0,o,0,"#57514b",1),a(-e/2,i,-1.8,i,4.6,4.2,1),a(1.8,i,e/2,i,4.2,5.6,1),a(-e/2,i,-e/2,-t/2,5.4,3),a(e/2,i,e/2,-t/2,6.2,4.4,1),a(-e/2,-t/2,2,-t/2,3,1.8),a(5,-t/2,e/2,-t/2,2,4.4),a(-3.5,i,-3.5,-t/2,3.8,1.4),n.a(Al([[-1.9,0],[-.75,0],[-.75,3.6],[.75,3.6],[.75,0],[1.9,0],[1.9,5.6],[1.55,6.3],[1.1,5.7],[0,7.3],[-1.1,5.7],[-1.55,6.3],[-1.9,5.6]],.95),"#55504a",Me(0,.8,i-.45),1);for(let c of[-e/2,e/2])n.a(Al([[-.7,0],[.7,0],[.7,1.2],[0,2.6],[-.7,1.2]],.62),r,Me(c,c<0?5:5.9,i-.3),1);for(let c of[-1,1])for(let u=0;u<7;u++){let h=.95-u*.16;n.box(.5,h-o,2,c*(1.7+u*.48),o,i+1.6,"#6b655c",1)}n.box(2.6,.95-o,2,0,o,i+1.6,"#6b655c",1);for(let c of[-1,1])n.a(bt(3.7,.8,.35),"#5d574f",Me(c*3,.75,i+2.65,0,0,-c*.32),1);return Bn.push(n.rect(-e/2,-t/2,e/2,i+2.7)),n}function IM(){let n=new Cn([36,-4,47,-4,47,7,36,7],0,{y:0}),e=0,t=0;n.x=41.6,n.z=1.7;let i=-1e9;for(let p=0;p<6.3;p+=.7)i=Math.max(i,De(41.6+Math.cos(p)*6,1.7+Math.sin(p)*6));n.lo=i-1,n.y=i,n.B=Me(41.6,i,1.7,0),n.a(Tt(7.6,7.8,2.2,20),"#94604c",Me(0,-.95,0),4),n.a(Tt(5.1,5.3,1.4,5),"#e9e5da",Me(0,.3,0,.3),0),n.a(Tt(4.6,4.6,.06,5),"#3b7f93",Me(0,1,0,.3),9);let s=new vi;for(let p=0;p<10;p++){let x=p%2?1.65:4.1,m=p*Math.PI/5+Ft;p?s.lineTo(Math.cos(m)*x,Math.sin(m)*x):s.moveTo(Math.cos(m)*x,Math.sin(m)*x)}s.closePath(),n.a(new Ui(s,{depth:.4,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:1}),"#3f8fdc",Me(0,1.75,0,-.5,-1.22),8),n.a(Tt(1.5,2.1,1.5,5),"#e9e5da",Me(0,1,0,.3),0),n.a(Tt(.06,.09,9,6),"#d6d8d8",Me(0,5,-6.2),8),Vf(n,0,8.6,-6.2,2.2);let r=(p,x,m,g=10)=>{let _=[];for(let y=0;y<g;y++)_.push(p+Math.cos(y/g*6.283)*m,x+Math.sin(y/g*6.283)*m);return _};Bn.push(r(41.6,1.7,7.5));{let g=new Cn([-135.4,129.4,-117.4,129.4,-117.4,147.4,-135.4,147.4],0);g.x=-126.4,g.z=138.4;let _=De(-126.4,138.4);g.y=_,g.B=Me(-126.4,_,138.4),Tl(r(-126.4,138.4,9.2+1,28),"#94604c",wl.pave,.14);let y=b=>De(-126.4+Math.sin(b)*5.6,138.4+Math.cos(b)*5.6)-_,v=Zt(5);for(let b=0;b<8;b++){let M=b*Math.PI/4;g.a(bt(1.7,1.42,4.6),"#e4dfd2",Me(Math.sin(M)*5.6,y(M)-.2,Math.cos(M)*5.6,M),0),g.a(bt(1.4,1.5,4.3),"#4f7f38",Me(Math.sin(M)*5.6,y(M)-.14,Math.cos(M)*5.6,M),0);for(let R=0;R<11;R++)g.b(new an(.17+v()*.12,0),["#e2466a","#f2c23c","#f4f1ea","#d8522d"][v()*4|0],Me(Math.sin(M)*(3.7+R*.38)+(v()-.5)*.9*Math.cos(M),y(M)+.7,Math.cos(M)*(3.7+R*.38)-(v()-.5)*.9*Math.sin(M)),0)}g.a(Tt(1.9,2.1,2,14),"#e9e5da",Me(0,-.05,0),0),g.a(Tt(1.7,1.7,.05,14),"#3b7f93",Me(0,.96,0),9),g.a(Tt(.25,.4,2.4,8),"#e9e5da",Me(0,1.5,0),0),g.a(Tt(.95,.3,.35,12),"#e9e5da",Me(0,2.6,0),0),Bn.push(r(-126.4,138.4,9.2)),u0(g)}let o=Math.max(De(16.5,21.5),De(34.6,20.8))-i,a=(p,x)=>[p-41.6,x-1.7],[c,u]=a(16.6,21.6),[h,l]=a(34.4,20.9),f=Math.hypot(h-c,l-u),d=Math.atan2(-(l-u),h-c);for(let[p,x]of[[c,u],[h,l]])n.a(Tt(.11,.13,5.6,8),"#2b2d2f",Me(p,o+2.3,x),8),Bn.push(r(p+41.6,x+1.7,.2,5));n.a(bt(f,1.25,.14),"#e8e4d6",Me((c+h)/2,o+4.7,(u+l)/2,d),8);for(let p of[0,Math.PI])vs(n,["\u0645\u0631\u062D\u0628\u0627 \u0628\u0643\u0645 \u0641\u064A \u0633\u0627\u062D\u0629 \u0628\u062F\u062C\u0646\u0627\u0646\u064A","BIENVENUE \xC0 LA PLACE BADJANANI"],11,1.1,(c+h)/2+Math.sin(d+p)*.09,o+4.7,(u+l)/2+Math.cos(d+p)*.09,{ry:d+p,fg:"#2b3a33",bg:"#f2efe4"});return Tl(gM,"#b9b4a4",wl.pave,.12),Tl(r(41.6,1.7,10.2,20),"#94604c",wl.pave,.14),Hs.push([25,De(25,36)+5.2,36]),n}function Vf(n,e,t,i,s){o0.push({m:n.B.clone().multiply(Me(e+s*.85,t,i)),h:s})}function Tl(n,e,t,i){Bs||(Bs=new nt);let s=[];for(let a=0;a<n.length;a+=2)s.push(Os(n[a],n[a+1]));let r=new Ke(e),o=(a,c,u,h)=>{let l=a.distanceTo(c),f=c.distanceTo(u),d=u.distanceTo(a),p=Math.max(l,f,d);if(p>3.5&&h<9){if(p===l){let m=a.clone().lerp(c,.5);o(a,m,u,h+1),o(m,c,u,h+1)}else if(p===f){let m=c.clone().lerp(u,.5);o(a,c,m,h+1),o(a,m,u,h+1)}else{let m=a.clone().lerp(u,.5);o(a,c,m,h+1),o(m,c,u,h+1)}return}let x=(c.y-a.y)*(u.x-a.x)-(c.x-a.x)*(u.y-a.y)<0?[a,u,c]:[a,c,u];for(let m of x)Bs.p.push(m.x,De(m.x,m.y)+i,m.y),Bs.n.push(0,1,0),Bs.c.push(r.r,r.g,r.b),Bs.u.push(t,De(m.x,m.y))};for(let a of gi.triangulateShape(s,[]))o(s[a[0]],s[a[1]],s[a[2]],0)}function u0(n){for(let[e,t]of[[n.K,0],[n.D,1]]){if(!e.p.length)continue;let i=e.geo();i.computeBoundingSphere();let s=new je(i,c0.monu);s.castShadow=!t,s.receiveShadow=!0,s.matrixAutoUpdate=!1,s.userData.det=t,a0.add(s),l0.push(s)}return n}function*h0(n,e,t,i,s){a0=n,c0=e,l0=t;for(let[_,y]of Object.entries({ancienne:yM,grande:_M,badjanani:MM,salmata:bM,banqueFrance:EM,banqueCentrale:wM,justice:TM,musee:SM,palaisPeuple:AM,hopital:RM,volo:CM,kavhiridjewo:PM,places:IM})){let v=u0(y());v.cx=v.x,v.cz=v.z,v.p=v.poly,Fi[_]=v,v.k&&s.push(v),yield _}for(let _ of Bn){_.monu=!0;let y=Hf(_);i.add(_,y[0],y[1],y[2],y[3]),(y[2]-y[0])*(y[3]-y[1])>30&&ol(_)}{let _=Fi.volo.halle,y=Hf(_);for(let v=y[0];v<y[2];v+=3)for(let b=y[1];b<y[3];b+=3)Yi(_,v,b)&&rl(v,b,1,4)}if(Bs){let _=new je(Bs.geo(),e.monuSol);_.receiveShadow=!0,_.renderOrder=-2,_.matrixAutoUpdate=!1,n.add(_)}let r=document.createElement("canvas");r.width=1024,r.height=2048;let o=r.getContext("2d"),a=[],c=[],u=[],h=[],l=0,f=new W,d=new W,p=(_,y,v,b,M,R,D,T=0)=>{let E=T?8:1,I=a.length/3;f.set(0,0,1).transformDirection(_);for(let H=0;H<=E;H++)for(let Y of[-1,1]){let Z=H/E,z=T?Math.sin(Z*7)*T*Z:0;d.set((Z-.5)*y,Y*v/2-(T?Z*Z*.12*v:0),z).applyMatrix4(_),a.push(d.x,d.y,d.z),c.push(b+(R-b)*Z,Y<0?M:D),u.push(f.x,f.y+.15,f.z)}for(let H=0;H<E;H++){let Y=I+H*2;h.push(Y,Y+2,Y+1,Y+1,Y+2,Y+3)}};for(let _ of s0){let y=Math.min(1020/_.w,150/_.h),v=_.w*y,b=_.h*y;_.bg&&(o.fillStyle=_.bg,o.fillRect(0,l,v,b)),o.fillStyle=_.fg,o.textAlign="center",o.textBaseline="middle";let M=b/_.t.length;_.t.forEach((R,D)=>{let T=M*.8;o.font=`700 ${T}px "Segoe UI",Tahoma,Arial,sans-serif`;let E=o.measureText(R).width;E>v*.95&&(T*=v*.95/E,o.font=`700 ${T}px "Segoe UI",Tahoma,Arial,sans-serif`),o.fillText(R,v/2,l+M*(D+.54))}),p(_.m,_.w,_.h,1/1024,1-(l+b-1)/2048,(v-1)/1024,1-(l+1)/2048),l+=Math.ceil(b)+6}{l=1864,["#ffc61e","#ffffff","#ce1126","#3a75c4"].forEach((v,b)=>{o.fillStyle=v,o.fillRect(0,l+b*180/4,300,180/4+1)}),o.fillStyle="#3d8e33",o.beginPath(),o.moveTo(0,l),o.lineTo(300*.5,l+180/2),o.lineTo(0,l+180),o.fill(),o.fillStyle="#fff",o.beginPath(),o.arc(44,l+180/2,33,0,7),o.fill(),o.fillStyle="#3d8e33",o.beginPath(),o.arc(58,l+180/2,31,0,7),o.fill(),o.fillStyle="#fff";for(let v=0;v<4;v++){o.beginPath();for(let b=0;b<10;b++){let M=b%2?2.8:7,R=b*Math.PI/5-Ft;o.lineTo(62+Math.cos(R)*M,l+180/2-22.5+v*15+Math.sin(R)*M)}o.fill()}for(let v of o0)p(v.m,v.h*1.67,v.h,0,1-(l+180)/2048,300/1024,1-l/2048,.22)}let x=new st;x.setAttribute("position",new Oe(a,3)),x.setAttribute("uv",new Oe(c,2)),x.setAttribute("normal",new Oe(u,3)),x.setIndex(h);let m=new ci(r);m.colorSpace=_t,m.anisotropy=8;let g=new je(x,e.ecrit(m));g.matrixAutoUpdate=!1,n.add(g),yield"textes"}var wl,Ft,Os,bt,Tt,Me,Xe,_a,Eo,If,Lf,Df,Uf,Nf,zf,Ff,Bf,Of,Sl,e0,gM,xM,t0,Hf,vM,n0,Cn,Bn,s0,Hs,Bs,Rl,gs,o0,a0,c0,l0,Fi,f0,Gf=pn(()=>{qn();ei();El();wl={enduit:0,lave:1,vitre:2,tole:3,pave:4,panneau:5,beton:6,interieur:7,laque:8,eau:9},Ft=Math.PI/2,Os=(n,e)=>new Re(n,e),bt=(n,e,t)=>new vt(n,e,t),Tt=(n,e,t,i=8,s=!1)=>new Yt(n,e,t,i,1,s),Me=(n,e,t,i=0,s=0,r=0)=>new tt().compose(new W(n,e,t),new tn().setFromEuler(new on(s,i,r,"YXZ")),new W(1,1,1)),Xe="#f6f3ea",_a="#1f7a55",Eo="#6fc9b8",If=[-17.5,2,-13.2,-5.4,-7.4,-8.6,1,-8.8,9,-6,13.4,-1.6,15.8,6,16.3,15.4,8.8,15.8,-13.6,4.3],Lf=[22.5,62,11.5,62.1,13.6,52.8,14.1,50.8,22.9,51.7],Df=[-88.2,235.1,-100.4,245.6,-103.7,288.3,-108.9,295.5,-88.7,291.2,-78.8,290.9,-79.1,297.3,-61.5,292.3,-58.3,249,-68.2,234.5],Uf=[67,-137.1,45.6,-140.3,41.1,-163.1,46.9,-165.1,52.1,-165.7,57.2,-163.9,56.7,-155.2,67.9,-154.1,67.7,-150.8,64.3,-147.3],Nf=[360,20.4,375.4,24.3,369.4,47.5,366.3,46.7,364.3,54.3,360.4,53.5,351.1,50.8,352.1,46.8,349,46,349.8,43.2,345.6,42.1,350.3,24.2],zf=[409.8,137.6,404,135.2,398.3,127.1,395.6,118.7,398.6,105.9,395.3,104.9,401.1,83.2,417.1,86.9,412.2,107,414,111.9,416.5,114,414.7,126.2],Ff=[376.6,-222.8,374,-216.2,349.5,-220,351.3,-234.9,376.9,-231.1],Bf=[421.5,-78,434,-84.5,458.5,-33.5,446.5,-27.5],Of=[-534.1,1563.4,-545.6,1654.2,-593.1,1650.1,-580.7,1552.7],Sl=[333.2,-1013.6,215.5,-1052.6,196.4,-996.1,314,-956.8],e0=[444.9,-1307.7,461.4,-1370.2,539.6,-1344.5,517.6,-1283.9],gM=[16.8,22.9,34.2,22.2,36.1,47.3,23.2,51.4,14.9,49.6],xM=[If,Lf,Df,Uf,Nf,zf,Ff,Bf,Of,Sl,e0],t0=n=>{let e=0,t=0;for(let i=0;i<n.length;i+=2)e+=n[i],t+=n[i+1];return[e*2/n.length,t*2/n.length]},Hf=n=>{let e=1e9,t=1e9,i=-1e9,s=-1e9;for(let r=0;r<n.length;r+=2)e=Math.min(e,n[r]),i=Math.max(i,n[r]),t=Math.min(t,n[r+1]),s=Math.max(s,n[r+1]);return[e,t,i,s]},vM=(n,e)=>{let[t,i]=t0(n);return n.map((s,r)=>r%2?i+(s-i)*e:t+(s-t)*e)},n0=new Qn(64);for(let n of xM){let e=n===Sl?vM(n,1.16):n;n0.add(e,...Hf(e))}Cn=class{constructor(e,t,i={}){this.poly=e,this.K=new nt,this.D=new nt;let[s,r]=i.c||t0(e),o=this.f=t;this.C=Math.cos(o),this.S=Math.sin(o);let a=1e9,c=1e9,u=-1e9,h=-1e9,l=1e9,f=-1e9;for(let x=0;x<e.length;x+=2){let[m,g]=this.uv(e[x]-s,e[x+1]-r);a=Math.min(a,m),u=Math.max(u,m),c=Math.min(c,g),h=Math.max(h,g);let _=De(e[x],e[x+1]);l=Math.min(l,_),f=Math.max(f,_)}let d=(a+u)/2,p=(c+h)/2;this.x=s+d*this.C+p*this.S,this.z=r-d*this.S+p*this.C,this.w=u-a,this.d=h-c,this.lo=l,this.hi=f,this.y=i.y??f+.25,this.B=Me(this.x,this.y,this.z,o)}uv(e,t){return[e*this.C-t*this.S,e*this.S+t*this.C]}monde(e,t){return[this.x+e*this.C+t*this.S,this.z-e*this.S+t*this.C]}g(e,t){return De(...this.monde(e,t))-this.y}put(e,t,i,s,r=0){let o=e.u.length;e.add(t,i,this.B.clone().multiply(s));for(let a=o;a<e.u.length;a+=2)e.u[a]=r,e.u[a+1]=this.lo;return this}a(e,t,i,s){return this.put(this.K,e,t,i,s)}b(e,t,i,s){return this.put(this.D,e,t,i,s)}box(e,t,i,s,r,o,a,c,u=0){return this.a(bt(e,t,i),a,Me(s,r+t/2,o,u),c)}det(e,t,i,s,r,o,a,c,u=0){return this.b(bt(e,t,i),a,Me(s,r+t/2,o,u),c)}bloc(e,t,i,s){let r=[];for(let[o,a]of[[e,t],[i,t],[i,s],[e,s]])r.push(...this.monde(o,a));Bn.push(r)}dome(e,t,i,s,r,o=1.1,a=0){return this.a(new zn(e,18,8,0,7,0,Ft).scale(1,o,1),r,Me(t,i,s),a)}cotes(e=this.poly){let t=[],i=e.length/2,s=0;for(let r=0;r<i;r++){let o=(r+1)%i;s+=e[r*2]*e[o*2+1]-e[o*2]*e[r*2+1]}for(let r=0;r<i;r++){let o=(r+1)%i,[a,c]=this.uv(e[r*2]-this.x,e[r*2+1]-this.z),[u,h]=this.uv(e[o*2]-this.x,e[o*2+1]-this.z),l=Math.hypot(u-a,h-c),f=s>0?1:-1;t.push({x:(a+u)/2,z:(c+h)/2,l,r:Math.atan2((h-c)/l*f,-(u-a)/l*f),i:r})}return t}dalle(e,t,i,s,r=1,o=this.K){let a=new vi,c=[];for(let h=0;h<this.poly.length;h+=2){let[l,f]=this.uv(this.poly[h]-this.x,this.poly[h+1]-this.z);c.push(Os(l*r,-f*r))}a.setFromPoints(c);let u=new Ui(a,{depth:t,bevelEnabled:!1});return u.rotateX(-Ft),this.put(o,u,i,Me(0,e,0),s)}},Bn=[],s0=[],Hs=[],Bs=null;Rl=(n,e,t=.06)=>{let i=n/2,s=new vi;return s.moveTo(-i,0),s.lineTo(i,0),s.lineTo(i,e-i*1.35),s.quadraticCurveTo(i*.96,e-i*.5,0,e),s.quadraticCurveTo(-i*.96,e-i*.5,-i,e-i*1.35),s.closePath(),new Ui(s,{depth:t,bevelEnabled:!1,curveSegments:4})},gs=(n,e,t=.06)=>{let i=n/2,s=new vi;return s.moveTo(-i,0),s.lineTo(i,0),s.lineTo(i,e-i),s.absarc(0,e-i,i,0,Math.PI,!1),s.closePath(),new Ui(s,{depth:t,bevelEnabled:!1,curveSegments:8})};Cn.prototype.rect=function(n,e,t,i){let s=[];for(let[r,o]of[[n,e],[t,e],[t,i],[n,i]])s.push(...this.monde(r,o));return s};o0=[];a0=null,c0=null,l0=null;Fi={};f0=Hs});function Xf(n=!0){sn.noise.value=sn.noise.value||Nm();let e=n?ua:yi,t=c=>n?{...c,roughness:1,metalness:0,envMapIntensity:.85}:c,i=(c,u,h)=>{c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+u).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(1.,fR,uFxMat);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=fM*uFxMat;`)},s=lt.wall=new e(t({vertexColors:!0})),r=d0||(d0={value:Dm()});s.onBeforeCompile=c=>{c.uniforms.uWave=sn.wave,c.uniforms.uArr=r,c.uniforms.uN=sn.noise,_l(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aU;attribute vec4 aS;varying vec3 vU;varying vec3 vS;varying vec3 vWP;uniform float uWave;`).replace("#include <begin_vertex>","vec3 transformed=position;vWP=position;float gr=clamp((uWave-length(position.xz))/260.,0.,1.);gr=1.-(1.-gr)*(1.-gr);transformed.y=mix(aU.w,position.y,gr);vU=aU.xyz;vS=aS.xyz;"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler2DArray uArr;uniform sampler2D uN;varying vec3 vU;varying vec3 vS;varying vec3 vWP;${yl}${_o}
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
fR=mix(fR,.18,uMouille*step(9.5,st));`).replace("#include <color_fragment>",""),i(c,"float dist0=length(vViewPosition);if(uFxRelief>0.&&bs>0.)normal=bumpN(-vViewPosition,normal,bh*(1.-smoothstep(25.,90.,dist0)),uFxRelief);"),zi(c,"vWP",{emis:LM})};let o=lt.ground=new e(t({vertexColors:!0}));o.onBeforeCompile=c=>{c.uniforms.uN=sn.noise,_l(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;uniform sampler2D uN;`+yl+_o).replace("#include <color_fragment>",`float n1=texture2D(uN,vP.xz*.21).r,n2=texture2D(uN,vP.zx*.013).g,n3=texture2D(uN,vP.xz*.0021).g,n4=texture2D(uN,vP.xz*.045).r;float fR=.97,fM=0.;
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
float wet=uMouille*smoothstep(.6,.68,n4*.55+n2*.45);vec2 rv=vec2(0.);c*=1.-uMouille*.22-wet*.25;fR=mix(mix(fR,.72,uMouille),.1,wet);diffuseColor.rgb=c;`),i(c,"float dg=length(vViewPosition);if(uFxRelief>0.)normal=bumpN(-vViewPosition,normal,(n1*.05+n4*.09)*(1.-smoothstep(15.,70.,dg)),uFxRelief);"),zi(c,"vP",{fin:p0("wet*.9")})};let a=lt.road=new e(t({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}));a.onBeforeCompile=c=>{c.uniforms.uN=sn.noise,_l(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;uniform sampler2D uN;`+yl+_o).replace("#include <color_fragment>",`float n1=texture2D(uN,vP.xz*.35).r,n2=texture2D(uN,vP.zx*.03).g,n5=texture2D(uN,vP.xz*.08).g;float fR=.84,fM=0.;
float bit=smoothstep(.035,.0,abs(vColor.r-vColor.b)),fin=texture2D(uN,mat2(.8,.6,-.6,.8)*vP.xz*.57).r,dv=length(vViewPosition);float pres=1.-smoothstep(10.,60.,dv);
vec3 bc=vColor*(.66+.5*n1+.55*(n2-.3));vec4 o=orthoAt(vP.xz);bc=mix(bc,o.rgb*(.8+.4*n1),o.a*.45);
vec3 as=vec3(.092,.09,.088)*(.7+.35*n1+.5*n2)*(1.+(fin-.5)*.9*pres);as*=1.-.35*smoothstep(.6,.63,texture2D(uN,vP.zx*.021+.3).g);
float fi=smoothstep(.02,.0,abs(texture2D(uN,vP.xz*.075).g-.5))*smoothstep(.42,.6,n2);as*=1.-.55*fi*pres;
as=mix(as,vec3(.30,.235,.16)*(.7+.5*n1),smoothstep(.56,.78,n5)*.5);as=mix(as,o.rgb*.8,o.a*.22);
float mq=smoothstep(.55,.65,vColor.r);bc=mix(bc,mix(as,vColor*(.55+.5*fin),clamp(.1/max(length(fwidth(vP.xz)),1e-4),0.,1.)*.85),mq); // peinture au sol, usee, sans scintiller de loin
diffuseColor.rgb*=mix(bc*(1.+(fin-.5)*.5*pres*(1.-mq)),as,bit);
diffuseColor.rgb*=mix(1.,1.-.3*aoAt(vP.xz),uFxAO);
float pud=uMouille*smoothstep(.5,.62,n5+n2*.2);vec2 rv=vec2(0.);if(uPluie>.02&&dv<26.)rv=(rondsP(vP.xz*2.3)+rondsP(vP.zx*3.1+4.).yx)*uPluie*smoothstep(26.,9.,dv);diffuseColor.rgb*=1.-uMouille*.3-pud*.25;fR=mix(mix(fR,.35,uMouille),.03,pud);`),i(c,"float dr=length(vViewPosition);if(uFxRelief>0.)normal=bumpN(-vViewPosition,normal,(n1*.012+fin*.006+smoothstep(.62,.7,n5)*.02)*(1.-uMouille*.8)*(1.-smoothstep(12.,60.,dr)),uFxRelief);normal=normalize(normal+(viewMatrix*vec4(rv.x,0.,rv.y,0.)).xyz*.16*(.25+pud));"),zi(c,"vP",{fin:p0("pud+uMouille*.16")})};for(let c of[0,1]){let u=lt[c?"monuSol":"monu"]=new e(t(c?{vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-10}:{vertexColors:!0}));u.onBeforeCompile=h=>{h.uniforms.uN=sn.noise,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vP;varying vec3 vNo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;vK=uv;vNo=normal;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vP;varying vec3 vNo;uniform sampler2D uN;`+_o).replace("#include <color_fragment>",DM),i(h,"float dm=length(vViewPosition);if(uFxRelief>0.&&bh!=0.)normal=bumpN(-vViewPosition,normal,bh*(1.-smoothstep(20.,80.,dm)),uFxRelief);"),zi(h,"vP",{emis:"if(k>6.5&&k<7.5)totalEmissiveRadiance+=vColor*vec3(1.,.66,.34)*uNuit*(.34+.3*smoothstep(4.5,.5,mod(hh,4.)));if(k>1.5&&k<2.5)totalEmissiveRadiance+=mix(vec3(1.,.62,.3),vec3(.8,.92,1.),step(.6,fract(al*7.)))*step(.6,al)*uNuit*.5;"})}}lt.solid=m0(n,!1),lt.gens=m0(n,!0),lt.ecrit=c=>{let u=new yi({map:c,transparent:!0,alphaTest:.3,side:Qt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});return u.onBeforeCompile=h=>zi(h,null,{emis:"totalEmissiveRadiance+=diffuseColor.rgb*uNuit*.3;"}),u},lt.gensOmbre=new na({depthPacking:pf}),lt.gensOmbre.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+x0).replace("#include <begin_vertex>","vec3 transformed=position;vec3 nul=vec3(0.,1.,0.);marcher(transformed,nul);")}}function m0(n,e){let t=n?new ua({vertexColors:!0,roughness:1,metalness:0,envMapIntensity:1}):new yi({vertexColors:!0});return t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vL0;`+(e?x0:"")).replace("#include <beginnormal_vertex>","vec3 objectNormal=normal;vK=uv;vL0=position;vec3 pM=position;"+(e?"marcher(pM,objectNormal);":"")).replace("#include <begin_vertex>","vec3 transformed=pM;").replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_INSTANCING_COLOR
if(min(color.r,min(color.g,color.b))<.95&&(uv.x>-3.5||uv.x<-4.5))vColor=color;
#endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vL0;`).replace("#include <color_fragment>",`float k=floor(vK.x+.5);float fR=.88,fM=0.;
if(k>-6.5&&k<-5.5){ // tissu a motifs : bandes, rosaces, points, dans la couleur du vetement
  vec2 q=vec2(atan(vL0.x,vL0.z)*1.59,vL0.y*5.5);vec2 g=fract(q)-.5;float r=length(g),a=atan(g.y,g.x);float mo=smoothstep(.05,.0,abs(r-.27-.07*cos(a*6.)))+smoothstep(.11,.07,r);float bd=smoothstep(.42,.46,abs(fract(vL0.y*1.4)-.5));
  vec3 cl=vColor;float lu=dot(cl,vec3(.33));vec3 op=mix(vec3(.93,.88,.74),cl.gbr*.5,step(.45,lu));diffuseColor.rgb*=mix(cl,op,clamp(mo*.8+bd,0.,1.));}
else{diffuseColor.rgb*=vColor;if(k<-3.5&&k>-4.5){fR=.28;fM=.12;diffuseColor.rgb*=mix(vec3(.72,.66,.58),vec3(1.),smoothstep(.25,.75,vL0.y+hash2(floor(vL0.zy*9.))*.12));}else if(k<-4.5&&k>-5.5){fR=.06;fM=.2;}else if(k<-2.5&&k>-3.5){fR=.3;fM=.85;}}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(1.,mix(fR,fR*.45,uMouille),uFxMat);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=fM*uFxMat;`),zi(i,null,{emis:"if(k<-6.5)totalEmissiveRadiance+=(k<-8.5?vec3(7.,6.,4.4):k<-7.5?vec3(3.2,.16,.08):vec3(8.,5.2,2.6))*uNuit;"})},t}function cn(n,e,t=40,i=2){let s=null,r=t;for(let o of br.near(n,e,t)){if(o.c>i)continue;let a=Ae(((n-o.ax)*o.dx+(e-o.az)*o.dz)/o.l2,0,1),c=o.ax+o.dx*a,u=o.az+o.dz*a,h=Math.hypot(c-n,u-e);h<r&&(r=h,s={x:c,z:u,d:h,s:o})}return s}function zM(n,e,t,i,s,r){let o=i.length/2,a=1e9,c=-1e9,u=0,h=0,l=0;for(let I=0;I<o;I++){let H=(I+1)%o,Y=De(i[I*2],i[I*2+1]);a=Math.min(a,Y),c=Math.max(c,Y),u+=i[I*2]*i[H*2+1]-i[H*2]*i[I*2+1],h+=i[I*2]/o,l+=i[I*2+1]/o}if(u=Math.abs(u)/2,kf(h,l))return;if(Ji.add(i,Math.min(...i.filter((I,H)=>!(H&1))),Math.min(...i.filter((I,H)=>H&1)),Math.max(...i.filter((I,H)=>!(H&1))),Math.max(...i.filter((I,H)=>H&1))),ol(i),e<20&&c-a>1.4&&(c=a+1.4+(c-a-1.4)*.35),e>=20){wo.push({k:e,p:i,g:c,cx:h,cz:l});return}let f=Math.hypot(h,l),d=f<330&&h<230,p=f<1500;t||(t=e===3?1+(u>140):e===7||e===5?1:e===6||e===4?2:e===2?1+(s()<.55)+(s()<.2):u<45||s()<(d?.3:p?.52:.72)?1:s()<.82?2:3);let x=e===2?1:e===3?2:e===4||e===6?3:e===5||e===7?4:d?5:s()<.09?6:0,m=[...UM.near(h,l,2)];x===0&&p&&s()<.13&&(x=1);let g=s()*250|0,_=x===2?[255,255,250]:d?Wt(s,[_r[0],_r[3],_r[9],_r[13],_r[15],_r[1]]):x===4?Wt(s,Pl):x===6?Wf[1]:Wt(s,_r),y=.9+s()*.13;_=_.map(I=>Math.min(255,I*y));let v=a-1.2,b=t*3,M=c+b,R=o===4&&e!==3&&e!==4&&u<330&&t<=2&&!d&&s()<(p?.56:.74),D=!R,T=D&&e!==7?x===6?0:.55:0,E=0;for(let I=0;I<o;I++){let H=(I+1)%o,Y=i[I*2],Z=i[I*2+1],z=i[H*2],U=i[H*2+1],X=z-Y,B=U-Z,O=Math.hypot(X,B);if(O<.05)continue;E+=O;let S=[B/O,0,-X/O],N=v-c,P=b+T,ee=n.v(Y,v,Z,S,_,O,N,O,v,x,g,t),k=n.v(z,v,U,S,_,0,N,O,v,x,g,t),Q=n.v(z,M+T,U,S,_,0,P,O,v,x,g,t),G=n.v(Y,M+T,Z,S,_,O,P,O,v,x,g,t);n.i.push(ee,Q,k,ee,G,Q)}if(R){let I=F=>[i[F%4*2],i[F%4*2+1]],H=Math.hypot(I(1)[0]-I(0)[0],I(1)[1]-I(0)[1]),Y=Math.hypot(I(2)[0]-I(1)[0],I(2)[1]-I(1)[1]),Z=H>=Y?0:1,z=I(Z),U=I(Z+1),X=I(Z+2),B=I(Z+3),O=Math.min(H,Y),S=O*(.17+s()*.1),N=Wt(s,Pl).map(F=>F*(.85+s()*.2)),P=.35,ee=(F,J,ce)=>{let fe=Math.hypot(F[0]-J[0],F[1]-J[1])||1;return[F[0]+(F[0]-J[0])/fe*ce,F[1]+(F[1]-J[1])/fe*ce]},k=ee(z,U,P),Q=ee(U,z,P),G=ee(X,B,P),$=ee(B,X,P),ae=[(k[0]+$[0])/2,(k[1]+$[1])/2],q=[(Q[0]+G[0])/2,(Q[1]+G[1])/2],se=P*S/(O/2),le=ee(k,$,P),ie=ee(Q,G,P),K=ee(G,Q,P),C=ee($,k,P),pe=Math.max(H,Y);for(let[F,J,ce,fe]of[[le,ie,q,ae],[K,C,ae,q]]){let oe=F[0]+J[0]-ce[0]-fe[0],A=F[1]+J[1]-ce[1]-fe[1],w=Math.hypot(oe,A)||1,te=2*S/O,re=1/Math.hypot(1,te),me=[oe/w*te*re,re,A/w*te*re],ne=n.v(F[0],M-se,F[1],me,N,0,0,1,v,11,0,0),xe=n.v(J[0],M-se,J[1],me,N,pe,0,1,v,11,0,0),_e=n.v(ce[0],M+S,ce[1],me,N,pe,O/2,1,v,11,0,0),Se=n.v(fe[0],M+S,fe[1],me,N,0,O/2,1,v,11,0,0);n.i.push(ne,_e,xe,ne,Se,_e,ne,xe,_e,ne,_e,Se)}for(let[F,J,ce]of[[U,X,q],[B,z,ae]]){let fe=Math.hypot(J[0]-F[0],J[1]-F[1])||1,oe=[(J[1]-F[1])/fe,0,-(J[0]-F[0])/fe],A=(F[0]+J[0])/2,w=(F[1]+J[1])/2,te=n.v(F[0],M,F[1],oe,_,fe,b,fe,v,0,1,0),re=n.v(J[0],M,J[1],oe,_,0,b,fe,v,0,1,0),me=n.v(A,M+S,w,oe,_,fe/2,b+S,fe,v,0,1,0);n.i.push(te,me,re)}}else{let I=[];for(let U=0;U<o;U++)I.push(new Re(i[U*2],i[U*2+1]));let H=x===2?[245,245,238]:Wt(s,Wf),Y=n.p.length/3,Z=[0,1,0],z=x===4||s()<.22&&x!==2?11:10;for(let U of I)n.v(U.x,M,U.y,Z,z===11?Wt(s,Pl):H,U.x,U.y,1,v,z,0,0);for(let U of gi.triangulateShape(I,[]))n.i.push(Y+U[0],Y+U[2],Y+U[1]);if(e!==3&&e!==5&&e!==7&&u>60){let U=Math.atan2(i[3]-i[1],i[2]-i[0]),X=s()*o|0,B=Ge(i[X*2],h,.35),O=Ge(i[X*2+1],l,.35);if(s()<.24&&n.box(B,M+1,O,.7,1,.7,s()<.7?[34,34,36]:[70,120,170],v,U),s()<.3)for(let S=0;S<o&&S<8;S++)n.box(Ge(i[S*2],h,.03),M+T+.5,Ge(i[S*2+1],l,.03),.13,.6,.13,[150,145,136],v,U);u>90&&t<4&&s()<.3&&n.box(Ge(i[0],h,.5),M+1.25,Ge(i[1],l,.5),1.6,1.25,1.5,_,v,U)}}if(e!==3&&e!==5&&e!==7&&u>38&&f<4200){let I=cn(h,l,34,3);if(I&&I.d<I.s.w/2+Math.sqrt(u)+7){let H=-1,Y=.35,Z=0;for(let z=0;z<o;z++){let U=(z+1)%o,X=i[U*2]-i[z*2],B=i[U*2+1]-i[z*2+1],O=Math.hypot(X,B);if(O<3.2)continue;let S=(i[z*2]+i[U*2])/2,N=(i[z*2+1]+i[U*2+1])/2,P=I.x-S,ee=I.z-N,k=(P*B-ee*X)/O/(Math.hypot(P,ee)||1);k>Y&&(Y=k,H=z,Z=O)}if(H>=0){let z=(H+1)%o,U=(i[z*2]-i[H*2])/Z,X=(i[z*2+1]-i[H*2+1])/Z,B=X,O=-U,S=(i[H*2]+i[z*2])/2,N=(i[H*2+1]+i[z*2+1])/2,P=Math.atan2(X,U),ee=(Q,G,$,ae,q,se,le)=>r.box(S+U*Q+B*$,G,N+X*Q+O*$,ae,q,se,le,v,P),k=s()<.5?_:Wt(s,[[70,72,74],[235,232,222],[120,84,54]]);if(t>=2&&s()<.62)for(let Q=1;Q<t;Q++){let G=c+Q*3,$=Z*(.3+s()*.18),ae=.5+s()*.18;ee(0,G-.07,ae,$,.09,ae,Wf[Q%4]),ee(0,G+.92,ae*2-.04,$,.035,.035,k);for(let q of[-1,1])ee(q*($-.03),G+.48,ae,.03,.46,ae,k);if(k===_)ee(0,G+.45,ae*2-.04,$,.45,.04,k);else for(let q=-$+.25;q<$;q+=.42)ee(q,G+.45,ae*2-.04,.014,.45,.014,k)}else if((x===1||s()<.2)&&t<3){let Q=Z*(.36+s()*.12),G=Wt(s,Pl);ee(0,c+2.72,.72,Q,.035,.74,G);for(let $ of[-1,1])ee($*(Q-.08),c+1.3,1.38,.035,1.42,.035,[120,112,100])}t>1&&s()<.3&&ee((s()-.5)*Z*.6,c+3*(t-1)+2.35,.2,.42,.27,.18,[232,232,226])}}}if(e===3){let I=0,H=1e9,Y=cn(h,l,60);for(let N=0;N<o;N++){let P=Y?Math.hypot(i[N*2]-Y.x,i[N*2+1]-Y.z):N;P<H&&(H=P,I=N)}let Z=Ae(Math.sqrt(u)*.07,.75,1.5),z=Ge(i[I*2],h,.1),U=Ge(i[I*2+1],l,.1),X=Math.atan2(i[3]-i[1],i[2]-i[0]),B=b+Ae(Math.sqrt(u)*.5,5,12),O=[250,250,244],S=Wt(s,[[60,130,90],[230,225,205],[90,150,160]]);n.box(z,c+B/2,U,Z,B/2,Z,O,v,X),n.box(z,c+B+.12,U,Z*1.35,.14,Z*1.35,S,v,X),n.box(z,c+B+1.1,U,Z*.66,1.05,Z*.66,O,v,X);for(let N=0;N<5;N++){let P=N/5*Math.PI/2;n.box(z,c+B+2.15+Math.sin(P)*Z*1.1,U,Z*.82*Math.cos(P)+.03,.13*Z+.06,Z*.82*Math.cos(P)+.03,S,v,X+N*.5)}n.box(z,c+B+2.6+Z*1.1,U,.05,.5,.05,[200,170,70],v)}}function FM(){let n=[];for(let[u,h,l,f]of de.pois){if(u==="q"||u==="w"||kf(l,f))continue;let d=null,p=26,x=cn(l,f,45);for(let m of Ji.near(l,f,22)){if(m.monu)continue;let g=m.length/2;for(let _=0;_<g;_++){let y=(_+1)%g,v=m[_*2],b=m[_*2+1],M=m[y*2],R=m[y*2+1],D=Math.hypot(M-v,R-b);if(D<2.4)continue;let T=(v+M)/2,E=(b+R)/2,I=(R-b)/D,H=-(M-v)/D;if(x&&(x.x-T)*I+(x.z-E)*H<.5)continue;let Y=Math.hypot(T-l,E-f)+(x?Math.hypot(x.x-T,x.z-E)*.6:0);Y<p&&(p=Y,d={ax:v,az:b,bx:M,bz:R,l:D,mx:T,mz:E,nx:I,nz:H})}}d&&n.push({k:u,t:h.length>26?h.slice(0,25)+"\u2026":h,...d,pr:Math.hypot(l,f)})}n.sort((u,h)=>u.pr-h.pr);let e=Bm(n),t=[],i=[],s=[],r=[],o={};for(let u of n){if(!u.uv)continue;let h=(u.mx|0)+","+(u.mz|0),l=o[h]=(o[h]||0)+1,f=Math.min(u.l*.94,u.a*.78),d=f/u.a,p=Math.max(De(u.ax,u.az),De(u.bx,u.bz))+2.72+(l-1)*.85,x=(u.bx-u.ax)/u.l,m=(u.bz-u.az)/u.l,g=.12,_=t.length/3;for(let[y,v,b,M]of[[1,-1,0,1],[-1,-1,2,1],[-1,1,2,3],[1,1,0,3]])t.push(u.mx+x*y*f/2+u.nx*g,p+v*d/2,u.mz+m*y*f/2+u.nz*g),i.push(u.uv[b],u.uv[M]),s.push(u.nx,.15,u.nz);r.push(_,_+1,_+2,_,_+2,_+3)}let a=new st;a.setAttribute("position",new Oe(t,3)),a.setAttribute("uv",new Oe(i,2)),a.setAttribute("normal",new Oe(s,3)),a.setIndex(r),NM.push(n.length);let c=new yi({map:e,side:Qt,polygonOffset:!0,polygonOffsetFactor:-1});return c.onBeforeCompile=u=>zi(u,null,{emis:"totalEmissiveRadiance+=diffuseColor.rgb*uNuit*.35;"}),new je(a,c)}function*v0(n){let e=new Map,t=de.b,i=[],s=0;for(;s<t.length;){let a=s,c=t[s+2],u=t[s+3]/10,h=t[s+4]/10;s+=3+c*2;let l=Math.floor(u/Ma),f=Math.floor(h/Ma),d=l+","+f,p=e.get(d);p||e.set(d,p={d:Math.hypot((l+.5)*Ma,(f+.5)*Ma),l:[]}),p.l.push(a)}for(let a of h0(n,lt,ba,Ji,wo))yield{p:.002,d:0};let r=[...e.values()].sort((a,c)=>a.d-c.d),o=0;for(let a=0;a<r.length;a++){let c=r[a],u=new Il,h=new Il,l=Zt(a*77+5);for(let f of c.l){let d=t[f+2],p=[],x=0,m=0;for(let g=0;g<d;g++)x+=t[f+3+g*2],m+=t[f+4+g*2],p.push(x/10,m/10);BM(p)||zM(u,t[f],t[f+1],p,l,h),++o%60===0&&(yield{p:o/de.nb,d:Math.max(0,c.d-Ma)})}for(let[f,d]of[[u,0],[h,1]])if(f.i.length){let p=f.mesh(lt.wall);p.userData.det=d,n.add(p),ba.push(p)}}n.add(FM()),yield{p:1,d:99999}}function y0(){let n=0,e=de.nx;for(let[,t,,i]of de.roads)for(let s=2;s<i.length;s+=2){let r=i[s-2]/10,o=i[s-1]/10,a=i[s]/10-r,c=i[s+1]/10-o,u=Math.hypot(a,c)||1,h=t/2+2;for(let l=0;l<=u;l+=5)for(let f of[-h,0,h]){let d=r+a*l/u+c/u*f,p=o+c*l/u-a/u*f,x=Math.floor((d-de.x0)/de.cell),m=Math.floor((p-de.z0)/de.cell);if(!(x<0||m<0||x>=e-1||m>=de.nz-1))for(let g of[m*e+x,m*e+x+1,(m+1)*e+x,(m+1)*e+x+1])de.H[g]<.95&&de.H[g]>-9&&(de.H[g]=.95,n++)}}return n}function BM(n){let e=0,t=0,i=0,s=n.length/2;for(let r=0;r<n.length;r+=2)e+=n[r]/s,t+=n[r+1]/s;for(let r=0;r<n.length;r+=2)i=Math.max(i,Math.hypot(n[r]-e,n[r+1]-t));for(let r of br.near(e,t,i)){if(r.c>2)continue;let o=Math.sqrt(r.l2);for(let a=0;a<=o;a+=1.5){let c=r.ax+r.dx*a/o,u=r.az+r.dz*a/o;if(Math.hypot(c-e,u-t)<i&&Yi(n,c,u))return!0}}return!1}function _0(){let n=0;for(let[e,t,i,s]of de.roads){let r=s.map(c=>c/10),o=[0];for(let c=2;c<r.length;c+=2)o.push(o[c/2-1]+Math.hypot(r[c]-r[c-2],r[c+1]-r[c-1]));let a={c:e,w:t,n:de.names[i],p:r,cum:o,len:o[o.length-1],id:n++};ji.push(a);for(let c=0;c<r.length;c+=2){let u=To(r[c],r[c+1]);if((Mr.get(u)||Mr.set(u,[]).get(u)).push([a,c/2]),c){let h=r[c-2],l=r[c-1],f=r[c]-h,d=r[c+1]-l,p=f*f+d*d;if(p<.01)continue;let x={ax:h,az:l,dx:f,dz:d,l2:p,c:e,w:t,n:a.n,r:a,i:c/2-1};br.add(x,Math.min(h,r[c]),Math.min(l,r[c+1]),Math.max(h,r[c]),Math.max(l,r[c+1]));let m=Math.sqrt(p);for(let g=0;g<=m;g+=2)rl(h+f*g/m,l+d*g/m,t/2+.4,2)}}}}function On(n,e,t={}){let i=0,s=n.cum.length-1;for(e=Ae(e,0,n.len);s-i>1;){let c=i+s>>1;n.cum[c]<=e?i=c:s=c}let r=n.cum[s]-n.cum[i]||1,o=(e-n.cum[i])/r,a=n.p;return t.dx=(a[s*2]-a[i*2])/r,t.dz=(a[s*2+1]-a[i*2+1])/r,t.x=a[i*2]+(a[s*2]-a[i*2])*o,t.z=a[i*2+1]+(a[s*2+1]-a[i*2+1])*o,t}function M0(n){let e=new Map,t=(h,l,f,d,p)=>{let x=h.p,m=x.length/2,g=[];for(let H=0;H<m;H++){if(H){let Y=h.cum[H]-h.cum[H-1],Z=Math.ceil(Y/5);for(let z=1;z<Z;z++)g.push([Ge(x[H*2-2],x[H*2],z/Z),Ge(x[H*2-1],x[H*2+1],z/Z)])}g.push([x[H*2],x[H*2+1]])}let _=g.length;if(_<2)return;let y=Math.floor(x[0]/900)+","+Math.floor(x[1]/900),v=e.get(y);v||e.set(y,v={p:[],c:[],l:[[],[],[],[],[],[],[]]});let b=v.l[p],M=l/2,R=g0(d),D=(H,Y,Z)=>(v.p.push(H,Z,Y),v.c.push(R[0],R[1],R[2]),v.p.length/3-1),T,E,I;for(let H=0;H<_;H++){let Y=g[Math.max(0,H-1)],Z=g[Math.min(_-1,H+1)],z=Z[0]-Y[0],U=Z[1]-Y[1],X=Math.hypot(z,U)||1;z/=X,U/=X;let[B,O]=g[H],S=B+U*M,N=O-z*M,P=B-U*M,ee=O+z*M,k=D(S,N,De(S,N)+f),Q=D(B,O,De(B,O)+f+.03),G=D(P,ee,De(P,ee)+f);if(H&&b.push(T,E,k,k,E,Q,E,I,Q,Q,I,G),T=k,E=Q,I=G,(H===0||H===_-1)&&l>2){let $=H?1:-1,ae=$>0?k:G;for(let q=1;q<=5;q++){let se=q/5*Math.PI,le=Math.cos(se),ie=Math.sin(se),K=$>0?U:-U,C=$>0?-z:z,pe=B+(K*le+z*$*ie)*M,F=O+(C*le+U*$*ie)*M,J=D(pe,F,De(pe,F)+f);b.push(ae,Q,J),ae=J}}}};for(let h of ji){let l=(h.id*37%17-8)*1.6,f=OM[h.c].map(d=>d+l);if(h.c===0&&h.w>5.6?t(h,h.w+2.8,.05,[170,160,140],2):h.c===1&&h.w>4.6&&t(h,h.w+2.2,.045,[166,154,134],2),t(h,h.w,[.18,.14,.11,.08,.06][h.c],f,[5,4,3,0,1][h.c]),h.c===0&&h.w>6.5){let d={},p={};for(let x=4;x<h.len-6;x+=9){On(h,x,d),On(h,x+3,p);let m=Math.floor(h.p[0]/900)+","+Math.floor(h.p[1]/900),g=e.get(m),_=g.p.length/3,y=d.dz*.07,v=-d.dx*.07;for(let[b,M]of[[d,1],[d,-1],[p,-1],[p,1]])g.p.push(b.x+y*M,De(b.x,b.z)+.235,b.z+v*M),g.c.push(225,220,205);g.l[6].push(_,_+1,_+2,_,_+2,_+3)}}}for(let h of e.values()){let l=new st,f=h.p.length;l.setAttribute("position",new Oe(h.p,3));let d=new Int8Array(f);for(let g=1;g<f;g+=3)d[g]=127;l.setAttribute("normal",new It(d,3,!0)),l.setAttribute("color",new It(new Uint8Array(h.c),3,!0));let p=h.l.flat(),x=h.p;for(let g=0;g<p.length;g+=3){let _=p[g]*3,y=p[g+1]*3,v=p[g+2]*3;if((x[y+2]-x[_+2])*(x[v]-x[_])-(x[y]-x[_])*(x[v+2]-x[_+2])<0){let b=p[g+1];p[g+1]=p[g+2],p[g+2]=b}}l.setIndex(p);let m=new je(l,lt.road);m.receiveShadow=!0,m.renderOrder=1,n.add(m)}let i=[],s=[],r=[],o=[[176,128,88],[98,122,66],[150,146,118],[146,138,124]].map(g0);for(let[h,l]of de.areas){let f=[];for(let p=0;p<l.length;p+=2)f.push(new Re(l[p]/10,l[p+1]/10));if(f.length<3)continue;let d=(p,x,m,g)=>{let _=Math.max(p.distanceTo(x),x.distanceTo(m),m.distanceTo(p));if(_>12&&g<7){if(_===p.distanceTo(x)){let v=p.clone().lerp(x,.5);d(p,v,m,g+1),d(v,x,m,g+1)}else if(_===x.distanceTo(m)){let v=x.clone().lerp(m,.5);d(p,x,v,g+1),d(p,v,m,g+1)}else{let v=p.clone().lerp(m,.5);d(p,x,v,g+1),d(v,x,m,g+1)}return}let y=i.length/3;for(let v of[p,x,m])i.push(v.x,De(v.x,v.y)+.05,v.y),s.push(...o[h]);(x.y-p.y)*(m.x-p.x)-(x.x-p.x)*(m.y-p.y)<0?r.push(y,y+2,y+1):r.push(y,y+1,y+2)};for(let p of gi.triangulateShape(f,[]))d(f[p[0]],f[p[1]],f[p[2]],0)}let a=new st;a.setAttribute("position",new Oe(i,3));let c=new Int8Array(i.length);for(let h=1;h<c.length;h+=3)c[h]=127;a.setAttribute("normal",new It(c,3,!0)),a.setAttribute("color",new It(new Uint8Array(s),3,!0)),a.setIndex(r);let u=new je(a,lt.road);u.receiveShadow=!0,n.add(u)}function b0(n){let t=de.H,i=de.nx,s=de.nz,r=[[150,142,112],[122,130,78],[84,102,56],[222,204,160],[66,62,60]],o=r.map(d=>d.map(p=>p/255)),a=new Ke;for(let d=0;d<s-1;d+=30)for(let p=0;p<i-1;p+=30){let x=Math.min(30,i-1-p),m=Math.min(30,s-1-d),g=[],_=[],y=[],v=[],b=!1;for(let T=0;T<=m;T++)for(let E=0;E<=x;E++){let I=p+E,H=d+T,Y=H*i+I,Z=t[Y];g.push(de.x0+I*de.cell,Z,de.z0+H*de.cell);let z=t[H*i+Math.min(i-1,I+1)]-t[H*i+Math.max(0,I-1)],U=t[Math.min(s-1,H+1)*i+I]-t[Math.max(0,H-1)*i+I],X=Math.hypot(z,32,U);_.push(-z/X,32/X,-U/X);let B=o[de.G[Y]];Z<0&&(B=[.42,.44,.36]),a.setRGB(B[0],B[1],B[2],_t),y.push(a.r,a.g,a.b)}let M=x+1;for(let T=0;T<m;T++)for(let E=0;E<x;E++){let I=(d+T)*i+p+E;if(t[I]<-1&&t[I+1]<-1&&t[I+i]<-1&&t[I+i+1]<-1)continue;b=!0;let H=T*M+E;v.push(H,H+M,H+1,H+1,H+M,H+M+1)}if(!b)continue;let R=new st;R.setAttribute("position",new Oe(g,3)),R.setAttribute("normal",new Oe(_,3)),R.setAttribute("color",new Oe(y,3)),R.setIndex(v);let D=new je(R,lt.ground);D.receiveShadow=!0,n.add(D)}let c=de.ile,u=[],h=[],l=[];for(let d=0;d<c.nz;d++)for(let p=0;p<c.nx;p++){let x=c.bx+p*c.c,m=c.bz+d*c.c,g=c.H[d*c.nx+p],_=Math.min(x-de.x0,de.x1-x,m-de.z0,de.z1-m);_>0&&(g=De(x,m)<0?-40:g-Math.min(70,6+_*.3)),u.push(x,g,m);let y=Ae((g-1500)/700,0,1),v=(p*7349+d*9151)%97/97;a.setRGB(Ge(.29,.36,y)+v*.035,Ge(.375,.33,y)+v*.035,Ge(.22,.28,y),_t),h.push(a.r,a.g,a.b)}for(let d=0;d<c.nz-1;d++)for(let p=0;p<c.nx-1;p++){let x=d*c.nx+p;u[x*3+1]<-30&&u[x*3+4]<-30&&u[(x+c.nx)*3+1]<-30&&u[(x+c.nx)*3+4]<-30||l.push(x,x+c.nx,x+1,x+1,x+c.nx,x+c.nx+1)}let f=new st;f.setAttribute("position",new Oe(u,3)),f.setAttribute("color",new Oe(h,3)),f.setIndex(l),f.computeVertexNormals(),n.add(new je(f,lt.solid))}var sn,Ma,Ji,br,lt,qf,d0,LM,p0,DM,x0,Il,_r,Pl,Wf,UM,NM,wo,ba,ji,Mr,To,g0,OM,ks=pn(()=>{qn();ei();ml();Ml();va();Gf();sn={wave:{value:0},time:{value:0},noise:{value:null}},Ma=300,Ji=new Qn(32),br=new Qn(48),lt={},qf=n=>{let e=new Ke(n);return[e.r*255,e.g*255,e.b*255]},d0=null,LM="if(uNuit>.05&&st<9.5&&vU.y>0.&&tx.a<.5&&L!=12.&&L!=3.&&L!=7.&&L!=14.&&L!=15.){float hf=h1(vec3(floor(q)+vec2(7.,3.),sd*3.1+floor(vWP.x*.02)));float gv=dot(tx.rgb,vec3(.33));float on=step(L==6.?.35:.64,hf)*smoothstep(.16,.03,gv);totalEmissiveRadiance+=mix(vec3(1.,.55,.22),vec3(.75,.9,1.),step(.9,hf))*on*uNuit*(.55+.9*fract(hf*17.));if(L==6.)totalEmissiveRadiance+=tx.rgb*vec3(1.,.72,.42)*step(.35,hf)*uNuit*.7;}",p0=n=>`if(uMouille>.02&&uRefOn>0.&&uRefY>.5){float dy=abs(vP.y-uRefY);vec4 mr=uRefM*vec4(vP.x,uRefY,vP.z,1.);vec2 ur=mr.xy/mr.w+(n1-.5)*vec2(.012,.03)+rv*.012;vec3 Vv=normalize(cameraPosition-vP);float fr=.06+.94*pow(1.-max(Vv.y,0.),4.);float kr=clamp((${n})*fr*1.15,0.,.85)*smoothstep(1.6,.3,dy)*smoothstep(130.,60.,length(vViewPosition));outgoingLight=mix(outgoingLight,min(texture2D(uRef,clamp(ur,.002,.998)).rgb,vec3(6.)),kr);}`;DM=`float k=floor(vK.x+.5),hh=vP.y-vK.y,fR=.92,fM=0.,bh=0.,al=0.;vec3 No=normalize(vNo);float plat=step(.7,abs(No.y));float u=mix(dot(vP.xz,vec2(No.z,-No.x)),vP.x,plat),v=mix(vP.y,vP.z,plat);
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
diffuseColor.rgb*=c;`,x0=`attribute vec2 iW;
void tourne(inout vec3 p,inout vec3 n,float y,float a){float c=cos(a),s=sin(a);p.y-=y;p.yz=vec2(p.y*c+p.z*s,p.z*c-p.y*s);n.yz=vec2(n.y*c+n.z*s,n.z*c-n.y*s);p.y+=y;}
void marcher(inout vec3 p,inout vec3 n){if(uv.y<9.)return;float m=floor(uv.y-9.5),s=sin(iW.x),a=iW.y;
 if(m>4.5&&m<6.5){float d=m<5.5?1.:-1.;tourne(p,n,.47,-max(0.,cos(iW.x)*d*-1.)*a*1.7);tourne(p,n,.88,s*d*a);}
 else if(m>.5&&m<2.5)tourne(p,n,.88,s*(m<1.5?1.:-1.)*a);
 else if(m>2.5&&m<4.5)tourne(p,n,1.38,-s*(m<3.5?1.:-1.)*a*.75);
 else if(m>6.5){float k=max(0.,.95-p.y);p.z+=s*sign(p.x+.001)*k*k*a*.42*smoothstep(0.,.12,abs(p.x));p.x+=cos(iW.x*2.)*k*.012;}}`;Il=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.s=[],this.i=[]}v(e,t,i,s,r,o,a,c,u,h,l,f){return this.p.push(e,t,i),this.n.push(s[0]*127,s[1]*127,s[2]*127),this.c.push(r[0],r[1],r[2]),this.u.push(o,a,c,u),this.s.push(h,l,f,0),this.p.length/3-1}quad(e,t,i,s){this.i.push(e,t,i,e,i,s)}mesh(e){let t=new st;t.setAttribute("position",new Oe(this.p,3)),t.setAttribute("normal",new It(new Int8Array(this.n),3,!0)),t.setAttribute("color",new It(new Uint8Array(this.c),3,!0)),t.setAttribute("aU",new Oe(this.u,4)),t.setAttribute("aS",new It(new Uint8Array(this.s),4)),t.setIndex(this.i),t.computeBoundingSphere();let i=new je(t,e);return i.castShadow=i.receiveShadow=!0,i.matrixAutoUpdate=!1,i}box(e,t,i,s,r,o,a,c,u=0){let h=Math.cos(u),l=Math.sin(u);for(let[f,d,p]of[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0]]){let x=d?[1,0,0]:[p,0,-f],m=d?[0,0,-1]:[0,1,0],g=[];for(let[_,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let v=(f+x[0]*_+m[0]*y)*s,b=(d+x[1]*_+m[1]*y)*r,M=(p+x[2]*_+m[2]*y)*o;g.push(this.v(e+v*h-M*l,t+b,i+v*l+M*h,[f*h-p*l,d,f*l+p*h],a,0,0,1,c,16,0,0))}this.quad(...g)}}},_r=["#f2ead8","#efe0bd","#e9cfa0","#f3f1ea","#dfe7df","#cfe0e4","#a9cfd2","#f0c9ae","#e8b394","#d9d3c5","#f4e3a4","#c9d9b6","#b9c9dc","#e7d6cf","#d8a98c","#ffffff"].map(qf),Pl=["#c4c6c4","#d6d7d2","#b98a6c","#a87457","#94604a","#c8c3b8","#a5b3b8","#6796ae","#b85a48","#79a083","#c9a88a","#d0d2ce"].map(qf),Wf=["#e2dccf","#d3cdc0","#efeae0","#c6c1b6"].map(qf),UM=new Qn(40),NM=[];wo=[],ba=[];ji=[],Mr=new Map,To=(n,e)=>Math.round(n*2)+","+Math.round(e*2);g0=n=>n.map(e=>255*Math.pow(Ae(e,0,255)/255,2.2)),OM=[[112,112,114],[138,130,118],[160,143,120],[165,133,98],[172,162,146]]});function w0(){let n=zm(),e=()=>({uC:Er(n),uT:sn.time,uS:{value:Vs},uZ:mt.Z,uM:mt.M,uH:mt.H,uSc:mt.S,uG:mt.G,uNt:Ve.nuit,uGr:mt.gris,uDi:mt.disque}),t=s=>{let r=new je(new zn(1,24,16),new mn({side:Nn,depthWrite:!1,fog:!1,uniforms:e(),vertexShader:VM,fragmentShader:kM(s)}));return r.frustumCulled=!1,r.renderOrder=-10,r},i=t(!1);return i.userData.env=t(!0),i}function T0(){let n=new Uint16Array(de.nx*de.nz);for(let s=0;s<n.length;s++)n[s]=om.toHalfFloat(de.H[s]);let e=new ai(n,de.nx,de.nz,gr,li);e.minFilter=e.magFilter=en,e.needsUpdate=!0;let t=new mn({uniforms:{uN:sn.noise,uT:sn.time,uD:Er(e),uS:{value:Vs},uH:mt.H,uM:mt.M,uSc:mt.S,uJ:mt.jour,uGr:mt.gris,uAir:Ve.air,uNt:Ve.nuit,uRef:Ve.ref,uRefM:Ve.refM,uRefY:Ve.refY,uRefOn:Ve.refOn,uB:{value:new Mt(de.x0-8,de.z0-8,de.nx*de.cell,de.nz*de.cell)}},vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 p;uniform sampler2D uN,uD,uRef;uniform float uT,uJ,uGr,uAir,uNt,uRefY,uRefOn;uniform mat4 uRefM;uniform vec3 uS,uH,uM,uSc;uniform vec4 uB;void main(){vec3 v=cameraPosition-p;float D=length(v);v/=D;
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
}`}),i=new je(new An(1,1).rotateX(-Math.PI/2),t);return i.scale.set(9e4,1,9e4),i.frustumCulled=!1,i}function S0({renderer:n,scene:e,camera:t,sun:i,hemi:s,ciel:r}){let o=9,a=0,c=0,u=150+Math.random()*200,h=0,l=9,f=!0,d=new co(n),p=new zs;p.add(r.userData.env);let x=(ne,xe,_e,Se)=>ne.set(Ge(xe[0],_e[0],Se),Ge(xe[1],_e[1],Se),Ge(xe[2],_e[2],Se)),m={sunI:3.5,hemiI:1.8,expo:1},g=new W,_=new W,y=new W;function v(ne){if(ne<5.6||ne>18.4)return Vs.set(.42,.72,.38).normalize();let _e=(Ae(ne,6,18.1)-6)/12*Math.PI;return Vs.set(Math.cos(_e),Math.max(.045,Math.sin(_e)*.95),.38).normalize()}function b(ne){let xe=0;for(;xe<Ll.length-2&&Ll[xe+1][0]<=ne;)xe++;let _e=Ll[xe],Se=Ll[xe+1],Be=Ae((ne-_e[0])/(Se[0]-_e[0]),0,1),be=ct=>Ge(_e[ct],Se[ct],Be),Ce=a;x(mt.Z.value,_e[1],Se[1],Be),x(mt.M.value,_e[2],Se[2],Be),x(mt.H.value,_e[3],Se[3],Be),x(mt.S.value,_e[4],Se[4],Be);let ze=be(5);x(g,_e[6],Se[6],Be),x(_,_e[7],Se[7],Be);let We=mt.M.value.dot(y.set(.25,.55,.2))*.55+mt.H.value.dot(y)*.35;y.set(We*.94,We,We*1.05),mt.Z.value.lerp(y,Ce*.85),mt.M.value.lerp(y,Ce*.8),mt.H.value.lerp(y,Ce*.75),m.sunI=ze*(1-Ce*.86),m.hemiI=be(8)*(1+Ce*.12),m.expo=be(9),Ve.nuit.value=Ae(be(10)+Ce*.18,0,1),Ve.air.value=be(11)+Ce*.0011,mt.gris.value=Ce,mt.jour.value=Ae(g.y*be(8)/1.12,.03,.8)*(1-.78*Ae(be(10),0,1)),i.color.setRGB(mt.S.value.x,mt.S.value.y,mt.S.value.z),i.intensity=m.sunI,s.color.setRGB(g.x,g.y,g.z),s.groundColor.setRGB(_.x,_.y,_.z),s.intensity=m.hemiI;let He=Ae(ze/3.9,0,1);mt.S.value.multiplyScalar(He*3*(1-Ce*.8)),Ve.sunC.value.copy(mt.S.value).multiplyScalar(.5),mt.G.value.set(_.x,_.y,_.z).multiplyScalar(m.hemiI*.2),e.fog.color.setRGB(mt.H.value.x,mt.H.value.y,mt.H.value.z),n.toneMappingExposure=m.expo}let M=[[0,0],[5.7,0],[6.5,0],[8.5,0],[13,0],[16.9,0],[17.8,0],[18.5,0],[13,1],[21,1]],R=[];function D(){let ne=o,xe=a;for(let[_e,Se]of M)a=Se,v(_e),b(_e),R.push(d.fromScene(p,0,.1,10).texture);a=xe,o=ne,v(ne),b(ne),d.dispose()}function T(){if(!rt.matiere||!R.length){e.environment=null;return}let ne=0,xe=1e9;M.forEach(([_e,Se],Be)=>{let be=Math.abs(_e-o);be=Math.min(be,24-be)+Math.abs(Se-(a>.5?1:0))*30,be<xe&&(xe=be,ne=Be)}),e.environment=R[ne]}let E=1400,I=new Float32Array(E*6),H=Zt(12);for(let ne=0;ne<E;ne++){let xe=H()*24,_e=H()*14,Se=H()*24;I.set([xe,_e,Se,xe,_e,Se],ne*6)}let Y=new Float32Array(E*2);for(let ne=0;ne<E;ne++)Y[ne*2+1]=1;let Z=new st;Z.setAttribute("position",new It(I,3)),Z.setAttribute("e",new It(Y,1));let z=new uo(Z,new mn({transparent:!0,depthWrite:!1,uniforms:{uT:sn.time,uP:Ve.pluie,uH:mt.H,uSc:mt.S},vertexShader:"attribute float e;uniform float uT,uP;varying float vA;void main(){vec3 b=vec3(24.,14.,24.);vec3 q=position;q.y-=uT*(11.+fract(position.x*7.)*4.);q.x+=uT*1.6;vec3 o=cameraPosition-b*.5;q=o+mod(q-o,b);vA=(1.-e)*uP*smoothstep(12.,6.,length(q.xz-cameraPosition.xz));q+=vec3(-.09,.62,0.)*e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:`uniform vec3 uH;varying float vA;void main(){gl_FragColor=vec4(uH*1.2+.06,vA*.5);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));z.frustumCulled=!1,z.visible=!1,z.renderOrder=6,e.add(z);let U=220,X=new Float32Array(U*3),B=new Float32Array(U*4),O=new Float32Array(U),S=[];for(let ne=0;ne<U;ne++)S.push({t:9,d:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,s:1,g:0,c:[1,1,1],a:0});let N=0,P=new st;P.setAttribute("position",new It(X,3)),P.setAttribute("c",new It(B,4)),P.setAttribute("s",new It(O,1));let ee=new sa(P,new mn({transparent:!0,depthWrite:!1,uniforms:{uH:mt.H,uS:mt.S,uE:Er(800),uJ:mt.jour},vertexShader:"attribute vec4 c;attribute float s;uniform float uE;varying vec4 vC;void main(){vC=c;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(uE*s/max(.4,-m.z),220.);vC.a*=smoothstep(.5,2.,-m.z);}",fragmentShader:`uniform vec3 uH,uS;uniform float uJ;varying vec4 vC;void main(){vec2 q=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(q));gl_FragColor=vec4(vC.rgb*(uH*.7+uS*.22+.02),vC.a*a*a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));ee.frustumCulled=!1,ee.renderOrder=5,e.add(ee);let k=(ne,xe,_e,Se,Be,be,Ce,ze,We,He,ct)=>{let it=S[N=(N+1)%U];Object.assign(it,{t:0,d:Ce,x:ne,y:xe,z:_e,vx:Se,vy:Be,vz:be,s:ze,g:We,c:He,a:ct})},Q=14,G=new fo;G.setAttribute("position",new Oe([0,0,.32,-.95,0,-.05,0,0,-.2,0,0,.32,0,0,-.2,.95,0,-.05,0,.03,.42,-.07,0,-.1,.07,0,-.1,0,.02,-.1,-.12,0,-.45,.12,0,-.45],3));let $=new Di(new Float32Array(Q*4),4),ae=new Di(new Float32Array(Q),1);G.setAttribute("b",$),G.setAttribute("ca",ae),G.instanceCount=Q;let q=new je(G,new mn({side:Qt,uniforms:{uT:sn.time,uH:mt.H,uJ:mt.jour,uAir:Ve.air},vertexShader:"attribute vec4 b;attribute float ca;uniform float uT;varying float vD,vB;void main(){vec3 q=position;float ph=uT*(6.+fract(ca*9.)*3.)+ca*20.;float bat=sin(ph)*.6*smoothstep(-.6,.5,sin(uT*.6+ca*9.))+.12;q.y+=abs(q.x)*bat;q.x*=1.-abs(bat)*.25;vB=abs(q.x);float C=cos(b.w),S=sin(b.w);q=vec3(q.x*C+q.z*S,q.y,-q.x*S+q.z*C)*.62;vec4 m=viewMatrix*vec4(b.xyz+q,1.);vD=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 uH;uniform float uJ,uAir;varying float vD,vB;void main(){gl_FragColor=vec4(mix(mix(vec3(.05,.045,.045),vec3(.11),vB)*max(uJ,.1),uH,1.-exp(-vD*uAir*3.)),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));q.frustumCulled=!1,e.add(q);let se=Array.from({length:Q},(ne,xe)=>({r:14+H()*45,h:13+H()*22,w:(.12+H()*.14)*(H()<.5?-1:1),p:H()*7,cx:(H()-.5)*70,cz:(H()-.5)*70})),le=null,ie=0,K=null,C=new Qn(64),pe=null;function F(ne){for(let _e of ne)C.add(_e,_e[0],_e[2],_e[0],_e[2]);let xe=new st;xe.setAttribute("position",new Oe(ne.flatMap(_e=>[_e[0],_e[1],_e[2]]),3)),K=new sa(xe,new mn({transparent:!0,depthWrite:!1,blending:lr,uniforms:{uNt:Ve.nuit,uE:Er(800),uAir:Ve.air},vertexShader:"uniform float uE,uAir;varying float vA;void main(){vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uE*1.5/max(1.,-m.z),2.2,90.);vA=exp(m.z*uAir*1.5)*mix(.75,1.,smoothstep(300.,30.,-m.z));}",fragmentShader:`uniform float uNt;varying float vA;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);gl_FragColor=vec4(vec3(1.,.62,.28)*(smoothstep(.5,0.,d)*smoothstep(.5,0.,d)*.55+smoothstep(.12,.03,d)*2.6)*uNt*vA,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),K.frustumCulled=!1,K.renderOrder=4,e.add(K)}function J(ne){let xe=document.createElement("canvas");xe.width=64,xe.height=128;let _e=xe.getContext("2d");for(let be of[20,44]){let Ce=_e.createRadialGradient(be,108,2,be,80,58);Ce.addColorStop(0,"rgba(255,240,205,.95)"),Ce.addColorStop(.5,"rgba(255,225,170,.28)"),Ce.addColorStop(1,"rgba(255,225,170,0)"),_e.fillStyle=Ce,_e.fillRect(0,0,64,128)}let Se=new ci(xe);Se.colorSpace=_t;let Be=new jn({map:Se,transparent:!0,depthWrite:!1,blending:lr,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-16});pe=new Rn(new An(4.6,11).rotateX(-Math.PI/2).rotateY(Math.PI).translate(0,.12,7),Be,ne),pe.frustumCulled=!1,pe.renderOrder=3,pe.count=0,e.add(pe)}let ce=0,fe=0,oe=[],A=[],w=0,te=new tt;function re(ne,{S:xe,traffic:_e,stalls:Se,h:Be,onSlope:be}){let Ce=xe.mode==="ride";if(rt.moment==="cycle")Ce&&(o=(o+ne*24/HM*(o>19||o<5?2:1))%24);else{let j=E0[rt.moment]-o;f?o=E0[rt.moment]:(j>12&&(j-=24),j<-12&&(j+=24),o=(o+Ae(j,-ne*3,ne*3)+24)%24)}rt.pluie&&Ce?(u-=ne,u<=0&&(c=c?0:1,u=c?55+Math.random()*50:260+Math.random()*260)):!rt.pluie&&!me&&(c=0),me&&(me-=ne,c=1,me<=0&&(me=0,c=0)),a+=Ae(c-a,-ne/14,ne/9),h+=Ae((a>.4?1:0)-h,-ne/70,ne/12),Ve.pluie.value=Fs(.35,.9,a),Ve.mouille.value=h,z.visible=Ce&&Ve.pluie.value>.01,(f||Math.abs(o-l)>.035)&&(l=o,v(o),re.pas=!0),b(o),xe.mode!=="load"&&T(),f=!1,Ve.temps.value=xe.t%1e3;let ze=xe.x,We=xe.z,He=n.getDrawingBufferSize(new Re).y/(2*Math.tan(t.fov*Math.PI/360));ee.material.uniforms.uE.value=He,K&&(K.material.uniforms.uE.value=He,K.visible=Ve.nuit.value>.03);let ct=Ve.nuit.value;if(ct>.02&&(ce-=ne)<=0&&K){ce=.2;let j=ze+Math.sin(xe.a)*10,Te=We+Math.cos(xe.a)*10,ge=[...C.near(j,Te,64)].map(Ie=>[Math.hypot(Ie[0]-j,Ie[2]-Te),Ie]).sort((Ie,Ue)=>Ie[0]-Ue[0]),Ee=ge[6]?ge[6][0]:64;for(let Ie=0;Ie<6;Ie++){let Ue=Ve.lampes.value[Ie];ge[Ie]?Ue.set(ge[Ie][1][0],ge[Ie][1][1]-.15,ge[Ie][1][2],5.5*Fs(Ee+.1,Ee-14,ge[Ie][0])||0):Ue.set(0,-999,0,0)}}if(Ce?(Ve.phare.value.set(ze+Math.sin(xe.a)*.75,xe.y+1,We+Math.cos(xe.a)*.75),Ve.phareD.value.set(Math.sin(xe.a-xe.st*.3),-.13+Math.sin(xe.pitch),Math.cos(xe.a-xe.st*.3)).normalize()):Ve.phare.value.y=-999,pe){let j=0;if(ct>.25&&Be<200)for(let Te of _e.cars)Te.R&&Math.hypot(Te.x-ze,Te.z-We)<130&&j<pe.instanceMatrix.count&&pe.setMatrixAt(j++,be(Te.x,Te.z,Te.a,.1));pe.count=j,pe.instanceMatrix.needsUpdate=!0,pe.material.color.setScalar(ct*1.3)}let it=rt.particules;if(ee.visible=it,q.visible=it&&Be<400&&a<.5,!it)return;if((fe-=ne)<=0&&(fe=1.2,oe=[],A=[],Ce)){for(let j=0;j<6.28;j+=.2)for(let Te of[8,18,30,44]){let ge=ze+Math.cos(j)*Te,Ee=We+Math.sin(j)*Te,Ie=De(ge,Ee);Ie<.35&&Ie>-.5&&oe.push([ge,Ee])}if(Se){let j=0;for(let Te of Se.h.near(ze,We,70))++j%9===0&&A.length<4&&A.push(Te)}}if(Ce){let j=Math.abs(xe.v);if((xe.off||xe.road&&xe.road.s.c>=3)&&j>2&&h<.3&&Math.random()<ne*j*3&&k(ze-Math.sin(xe.a)*.6+(Math.random()-.5)*.3,xe.y+.05,We-Math.cos(xe.a)*.6,(Math.random()-.5)*.7,.35+Math.random()*.4,(Math.random()-.5)*.7,1.6,.35,1.1,[.95,.78,.58],.28),h>.5&&j>3&&Math.random()<ne*j*4&&k(ze+Math.sin(xe.a)*.6,xe.y+.05,We+Math.cos(xe.a)*.6,(Math.random()-.5)*1.8,1+Math.random(),(Math.random()-.5)*1.8,.5,.1,.2,[1,1.05,1.1],.4),oe.length&&Math.random()<ne*7){let[ge,Ee]=oe[Math.random()*oe.length|0];for(let Ie=0;Ie<4;Ie++)k(ge+Math.random()*2-1,.15,Ee+Math.random()*2-1,Math.random()-.5,1.1+Math.random()*1.5,Math.random()-.5,1.3,.4,.9,[1.2,1.25,1.3],.35)}for(let ge of A)Math.random()<ne*3.2&&k(ge[0]+.5,ge[1]+1.1,ge[2]+.3,.25+Math.random()*.2,.75+Math.random()*.3,Math.random()*.2-.1,4.2,.28,.75,[.8,.8,.84],.17)}for(let j=0;j<U;j++){let Te=S[j];Te.t+=ne;let ge=Te.t/Te.d;if(ge>=1){B[j*4+3]=0,O[j]=0;continue}Te.x+=(Te.vx+.25)*ne,Te.z+=Te.vz*ne,Te.y+=Te.vy*ne,Te.d<1.5&&(Te.vy-=(Te.d<1?6:2.2)*ne),X[j*3]=Te.x,X[j*3+1]=Te.y,X[j*3+2]=Te.z,O[j]=Te.s+Te.g*ge,B[j*4]=Te.c[0],B[j*4+1]=Te.c[1],B[j*4+2]=Te.c[2],B[j*4+3]=Te.a*Math.min(1,ge*6)*(1-ge)}P.attributes.position.needsUpdate=P.attributes.c.needsUpdate=P.attributes.s.needsUpdate=!0,(le===null||Math.hypot(le-ze,ie-We)>170)&&(le=ze,ie=We),le=Ge(le,ze,ne*.05),ie=Ge(ie,We,ne*.05);let Ut=Math.max(0,De(le,ie));se.forEach((j,Te)=>{let ge=j.p+xe.t*j.w,Ee=le+j.cx+Math.cos(ge)*j.r,Ie=ie+j.cz+Math.sin(ge)*j.r;$.setXYZW(Te,Ee,Ut+j.h+Math.sin(xe.t*.3+Te)*2,Ie,Math.atan2(-Math.sin(ge)*j.w,Math.cos(ge)*j.w)),ae.setX(Te,j.p/7)}),$.needsUpdate=ae.needsUpdate=!0}let me=0;return{update:re,preparer:D,poserLampes:F,creerFaisceaux:J,pleuvoir:()=>{me=75},cacher:[z,ee,q],get heure(){return o},set heure(ne){o=ne},regler:(ne,xe,_e)=>{o=ne,xe!==void 0&&(a=xe,c=xe>.5?1:0,h=_e??xe,xe>.5?me=1e6:me=0)},get pluie(){return a}}}var Vs,Er,Ea,mt,Ll,E0,HM,kM,VM,A0=pn(()=>{qn();ei();ks();ml();va();Vs=new W(-.62,.6,.36).normalize(),Er=n=>({value:n}),Ea=(n=0,e=0,t=0)=>({value:new W(n,e,t)}),mt={Z:Ea(),M:Ea(),H:Ea(),S:Ea(),G:Ea(),jour:Er(1),gris:Er(0),disque:Er(1)},Ll=[[0,[.005,.009,.026],[.01,.018,.045],[.022,.032,.058],[.55,.68,1],.75,[.34,.44,.8],[.2,.21,.28],1,1.32,1,1e-4],[4.9,[.006,.012,.034],[.014,.022,.055],[.035,.04,.07],[.55,.68,1],.65,[.34,.44,.8],[.2,.21,.28],1,1.32,1,12e-5],[5.6,[.03,.06,.17],[.17,.18,.3],[.56,.33,.26],[1,.45,.25],0,[.5,.52,.78],[.26,.22,.22],.9,1.18,.7,16e-5],[6.4,[.06,.15,.4],[.33,.42,.56],[.9,.62,.42],[1,.56,.3],2.2,[.62,.7,.92],[.42,.34,.27],1.25,1.06,.08,17e-5],[8,[.08,.23,.53],[.3,.53,.77],[.64,.69,.7],[1,.8,.58],3.9,[.7,.82,.98],[.56,.48,.38],1.25,1.05,0,1e-4],[11,[.085,.25,.56],[.3,.56,.8],[.54,.65,.72],[1,.9,.75],4.3,[.7,.83,.98],[.6,.52,.4],1.35,1.02,0,7e-5],[15,[.085,.25,.56],[.3,.56,.8],[.55,.65,.715],[1,.84,.62],4.2,[.7,.83,.98],[.6,.52,.4],1.35,1.04,0,7e-5],[16.8,[.07,.2,.46],[.4,.5,.61],[.9,.7,.48],[1,.66,.36],3.9,[.7,.74,.9],[.56,.44,.32],1.2,1.08,0,11e-5],[17.7,[.05,.11,.3],[.5,.36,.37],[1.02,.5,.23],[1,.44,.18],2.5,[.68,.6,.76],[.46,.32,.25],1.15,1.1,.18,15e-5],[18.4,[.022,.045,.14],[.24,.15,.24],[.56,.24,.19],[1,.32,.14],0,[.48,.44,.74],[.24,.19,.21],.85,1.2,.72,15e-5],[19.3,[.006,.012,.034],[.014,.022,.055],[.04,.04,.075],[.55,.68,1],.65,[.34,.44,.8],[.2,.21,.28],1,1.32,1,11e-5],[24,[.005,.009,.026],[.01,.018,.045],[.022,.032,.058],[.55,.68,1],.75,[.34,.44,.8],[.2,.21,.28],1,1.32,1,1e-4]],E0={matin:7.2,jour:14.6,coucher:17.55,nuit:21},HM=1440,kM=n=>`varying vec3 d;uniform sampler2D uC;uniform float uT,uNt,uGr,uDi;uniform vec3 uS,uZ,uM,uH,uSc,uG;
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
}`,VM="varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}"});function C0(n){let e=Yf(n);if(!e)return[];let t=i=>{let s=Yf(i.nom);return s.startsWith(e)?0:s.includes(" "+e)?1:s.includes(e)?2:Yf(i.pays).startsWith(e)?3:9};return wr.map(i=>[t(i),i]).filter(i=>i[0]<9).sort((i,s)=>i[0]-s[0]).slice(0,9).map(i=>i[1])}function P0(){let n="";try{n=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}let e=wr.filter(s=>s.tz===n),t=e[0]&&e[0].pays,i=t==="Comores"?["moroni","mutsamudu","fomboni","mitsamiouli","domoni","foumbouni"]:t==="France"?["paris","marseille","lyon","toulouse","dunkerque","nantes"]:[...e.slice(0,4).map(s=>s.id),"moroni","paris","marseille"];return[...new Set(i)].slice(0,6).map(s=>wr.find(r=>r.id===s))}function L0(n){let e=wr.find(t=>t.id===n);e&&(fn={...fn,id:e.id,nom:e.nom.replace(" (La R\xE9union)",""),lat:e.lat,lon:e.lon,tz:e.tz,methode:fn.methodeChoisie?fn.methode:e.m,geo:!1,choisi:!0},Ul())}function D0(n,e){let t="UTC";try{t=Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}catch{}fn={...fn,id:"geo",nom:"ta position",lat:Math.round(n*100)/100,lon:Math.round(e*100)/100,tz:t,methode:fn.methodeChoisie?fn.methode:Math.abs(n)>35?"12":"18",geo:!0,choisi:!0},Ul()}function U0(n){Tr[n]&&(fn.methode=n,fn.methodeChoisie=!0,Ul())}function N0(n,e){n in fn.adj&&(fn.adj[n]=Math.max(-30,Math.min(30,fn.adj[n]+e)),Ul())}function YM(n){let e=n-2451545,t=wa(357.529+.98560028*e,360),i=wa(280.459+.98564736*e,360),s=wa(i+1.915*Math.sin(Bi(t))+.02*Math.sin(Bi(2*t)),360),r=23.439-36e-8*e,o=wa(Dl(Math.atan2(Math.cos(Bi(r))*Math.sin(Bi(s)),Math.cos(Bi(s))))/15,24);return{dec:Dl(Math.asin(Math.sin(Bi(r))*Math.sin(Bi(s)))),eqt:i/15-o}}function Zf(n,e){let t=R0[n]||(R0[n]=new Intl.DateTimeFormat("en-US",{timeZone:n,hourCycle:"h23",weekday:"short",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})),i={};for(let s of t.formatToParts(new Date(e)))i[s.type]=s.value;return i}function $M(n,e){let t=Zf(n,e);return Math.round((Date.UTC(+t.year,+t.month-1,+t.day,+t.hour%24,+t.minute,+t.second)-Math.floor(e/1e3)*1e3)/6e4)}function ZM(n,e,t,i,s){let r=Tr[i.methode]||Tr[18],o=i.lat,a=n,c=e;c<=2&&(a--,c+=12);let u=Math.floor(a/100),h=2-u+Math.floor(u/4),l=Math.floor(365.25*(a+4716))+Math.floor(30.6001*(c+1))+t+h-1524.5-i.lon/360,f=M=>YM(l+M/24),d=wa(12-f(12).eqt,24)+s-i.lon/15,p=(M,R)=>{let D=Bi(f(R).dec),T=Bi(o);return Dl(Math.acos((-Math.sin(Bi(M))-Math.sin(D)*Math.sin(T))/(Math.cos(D)*Math.cos(T))))/15},x=M=>{let R=f(M).dec,D=-Dl(Math.atan(1/(1+Math.tan(Bi(Math.abs(o-R))))));return p(D,M)},m=d-p(.833,6),g=d+p(.833,18),_=d-p(r.f,5),y=d+p(r.i,19.5),v=24-(g-m);(!isFinite(_)||m-_>r.f/60*v)&&(_=m-r.f/60*v),(!isFinite(y)||y-g>r.i/60*v)&&(y=g+r.i/60*v);let b=i.adj||{};return{fajr:_+(b.fajr||0)/60,dhuhr:d+(1+(b.dhuhr||0))/60,asr:d+x(15.5)+(b.asr||0)/60,maghrib:g+(1+(b.maghrib||0))/60,isha:y+(b.isha||0)/60,lever:m,coucher:g}}function z0(n=Date.now(),e=fn){let t=[];for(let i of[-1,0,1]){let s=Zf(e.tz,n+i*864e5),r=+s.year,o=+s.month,a=+s.day,c=s.weekday==="Fri",u=$M(e.tz,Date.UTC(r,o-1,a,12)),h=ZM(r,o,a,e,u/60),l=Date.UTC(r,o-1,a)-u*6e4;for(let f in So){let d=l+Math.round(h[f]*60)*6e4,p=f==="dhuhr"&&c?qM:WM[f];t.push({n:f,nom:f==="dhuhr"&&c?"Jumu\u2019a":So[f],debut:d,fin:d+p*6e4})}}return t.sort((i,s)=>i.debut-s.debut)}function F0(n=Date.now(),e=fn){if(!e.choisi)return null;for(let t of z0(n,e)){if(n>=t.debut&&n<t.fin)return{ferme:t};if(n>=t.debut-XM*6e4&&n<t.debut)return{bientot:t}}return null}var So,GM,wr,Yf,Tr,WM,qM,XM,I0,$f,fn,Ul,Sr,Ta,Bi,Dl,wa,R0,B0,Ao,Jf=pn(()=>{So={fajr:"Fajr",dhuhr:"Dhuhr",asr:"Asr",maghrib:"Maghrib",isha:"Isha"},GM=[["Comores","18","Indian/Comoro",[["moroni","Moroni",-11.7037,43.2516],["mutsamudu","Mutsamudu",-12.1675,44.3994],["fomboni","Fomboni",-12.28,43.7425],["mitsamiouli","Mitsamiouli",-11.3847,43.2844],["foumbouni","Foumbouni",-11.8658,43.4953],["mbeni","Mb\xE9ni",-11.49,43.37],["iconi","Iconi",-11.7486,43.2375],["itsandra","Itsandra",-11.675,43.255],["mitsoudje","Mitsoudj\xE9",-11.8,43.29],["domoni","Domoni",-12.2567,44.5317],["ouani","Ouani",-12.1322,44.4261],["sima","Sima",-12.1958,44.275],["nioumachoua","Nioumachoua",-12.3606,43.7153]]],["Mayotte","18","Indian/Mayotte",[["mamoudzou","Mamoudzou",-12.7806,45.2278],["dzaoudzi","Dzaoudzi",-12.788,45.2822],["chirongui","Chirongui",-12.928,45.148]]],["La R\xE9union","18","Indian/Reunion",[["reunion","Saint-Denis (La R\xE9union)",-20.8823,55.4504],["saint-pierre-la-reunion","Saint-Pierre (La R\xE9union)",-21.3393,55.4781],["saint-paul-la-reunion","Saint-Paul (La R\xE9union)",-21.0096,55.2707],["le-tampon","Le Tampon",-21.2777,55.5154]]],["France","12","Europe/Paris",[["paris","Paris",48.8566,2.3522],["marseille","Marseille",43.2965,5.3698],["lyon","Lyon",45.764,4.8357],["toulouse","Toulouse",43.6047,1.4442],["dunkerque","Dunkerque",51.0343,2.3768],["lille","Lille",50.6292,3.0573],["nantes","Nantes",47.2184,-1.5536],["nice","Nice",43.7102,7.262],["bordeaux","Bordeaux",44.8378,-.5792],["strasbourg","Strasbourg",48.5734,7.7521],["montpellier","Montpellier",43.6108,3.8767],["rennes","Rennes",48.1173,-1.6778],["reims","Reims",49.2583,4.0317],["le-havre","Le Havre",49.4944,.1079],["rouen","Rouen",49.4432,1.0999],["saint-etienne","Saint-\xC9tienne",45.4397,4.3872],["toulon","Toulon",43.1242,5.928],["grenoble","Grenoble",45.1885,5.7245],["dijon","Dijon",47.322,5.0415],["angers","Angers",47.4784,-.5632],["nimes","N\xEEmes",43.8367,4.3601],["avignon","Avignon",43.9493,4.8055],["clermont-ferrand","Clermont-Ferrand",45.7772,3.087],["le-mans","Le Mans",48.0061,.1996],["tours","Tours",47.3941,.6848],["orleans","Orl\xE9ans",47.903,1.9093],["amiens","Amiens",49.8941,2.2958],["limoges","Limoges",45.8336,1.2611],["metz","Metz",49.1193,6.1757],["nancy","Nancy",48.6921,6.1844],["mulhouse","Mulhouse",47.7508,7.3359],["besancon","Besan\xE7on",47.2378,6.0241],["caen","Caen",49.1829,-.3707],["brest","Brest",48.3904,-4.4861],["perpignan","Perpignan",42.6887,2.8948],["poitiers","Poitiers",46.5802,.3404],["la-rochelle","La Rochelle",46.1603,-1.1511],["pau","Pau",43.2951,-.3708],["valence","Valence",44.9334,4.8924],["evreux","\xC9vreux",49.0241,1.1508],["chartres","Chartres",48.4439,1.489],["troyes","Troyes",48.2973,4.0744]]],["Belgique","12","Europe/Brussels",[["bruxelles","Bruxelles",50.8503,4.3517],["liege","Li\xE8ge",50.6326,5.5797],["anvers","Anvers",51.2194,4.4025]]],["Suisse","18","Europe/Zurich",[["geneve","Gen\xE8ve",46.2044,6.1432],["lausanne","Lausanne",46.5197,6.6323],["zurich","Zurich",47.3769,8.5417]]],["Royaume-Uni","18","Europe/London",[["londres","Londres",51.5074,-.1278],["birmingham","Birmingham",52.4862,-1.8904],["manchester","Manchester",53.4808,-2.2426]]],["Allemagne","18","Europe/Berlin",[["berlin","Berlin",52.52,13.405],["francfort","Francfort",50.1109,8.6821],["cologne","Cologne",50.9375,6.9603]]],["Pays-Bas","18","Europe/Amsterdam",[["amsterdam","Amsterdam",52.3676,4.9041]]],["Espagne","18","Europe/Madrid",[["madrid","Madrid",40.4168,-3.7038],["barcelone","Barcelone",41.3874,2.1686]]],["Italie","18","Europe/Rome",[["rome","Rome",41.9028,12.4964],["milan","Milan",45.4642,9.19]]],["Madagascar","18","Indian/Antananarivo",[["antananarivo","Antananarivo",-18.8792,47.5079],["majunga","Majunga",-15.7167,46.3167],["diego-suarez","Diego-Suarez",-12.2787,49.2917],["nosy-be","Nosy Be",-13.4,48.27]]],["Tanzanie","18","Africa/Dar_es_Salaam",[["dar-es-salam","Dar es Salam",-6.7924,39.2083],["zanzibar","Zanzibar",-6.1659,39.2026]]],["Kenya","18","Africa/Nairobi",[["mombasa","Mombasa",-4.0435,39.6682],["nairobi","Nairobi",-1.2921,36.8219]]],["Maurice","18","Indian/Mauritius",[["port-louis","Port-Louis",-20.1609,57.5012]]],["S\xE9n\xE9gal","18","Africa/Dakar",[["dakar","Dakar",14.7167,-17.4677]]],["C\xF4te d\u2019Ivoire","18","Africa/Abidjan",[["abidjan","Abidjan",5.36,-4.0083]]],["Mali","18","Africa/Bamako",[["bamako","Bamako",12.6392,-8.0029]]],["Maroc","18","Africa/Casablanca",[["casablanca","Casablanca",33.5731,-7.5898],["rabat","Rabat",34.0209,-6.8416]]],["Alg\xE9rie","18","Africa/Algiers",[["alger","Alger",36.7538,3.0588],["oran","Oran",35.6971,-.6308]]],["Tunisie","18","Africa/Tunis",[["tunis","Tunis",36.8065,10.1815]]],["\xC9mirats","18","Asia/Dubai",[["dubai","Duba\xEF",25.2048,55.2708]]],["Turquie","18","Europe/Istanbul",[["istanbul","Istanbul",41.0082,28.9784]]],["Canada","15","America/Toronto",[["montreal","Montr\xE9al",45.5019,-73.5674],["ottawa","Ottawa",45.4215,-75.6972],["toronto","Toronto",43.6532,-79.3832]]],["\xC9tats-Unis","15","America/New_York",[["new-york","New York",40.7128,-74.006]]]],wr=GM.flatMap(([n,e,t,i])=>i.map(([s,r,o,a])=>({id:s,nom:r,lat:o,lon:a,tz:t,m:e,pays:n}))),Yf=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();Tr={18:{f:18,i:17,nom:"18\xB0 / 17\xB0",info:"Ligue islamique mondiale, courant aux Comores"},15:{f:15,i:15,nom:"15\xB0 / 15\xB0",info:"Interm\xE9diaire"},12:{f:12,i:12,nom:"12\xB0 / 12\xB0",info:"Courant dans les mosqu\xE9es de France"}},WM={fajr:30,dhuhr:30,asr:30,maghrib:25,isha:30},qM=75,XM=10,I0="mv_lieu",$f=()=>({...wr.find(n=>n.id==="moroni"),methode:"18",adj:{fajr:0,dhuhr:0,asr:0,maghrib:0,isha:0},choisi:!1}),fn=(()=>{try{let n=JSON.parse(localStorage.getItem(I0));if(n&&isFinite(n.lat)&&isFinite(n.lon)&&n.tz)return{...$f(),...n,adj:{...$f().adj,...n.adj}}}catch{}return $f()})(),Ul=()=>{try{localStorage.setItem(I0,JSON.stringify(fn))}catch{}},Sr=()=>fn;Ta=(n=fn)=>n.geo?"heure locale":`heure de ${n.nom}`,Bi=n=>n*Math.PI/180,Dl=n=>n*180/Math.PI,wa=(n,e)=>(n-=e*Math.floor(n/e),n<0?n+e:n);R0={};B0=(n=Date.now(),e=fn)=>z0(n,e).find(t=>t.debut>n),Ao=(n,e=fn)=>{let t=Zf(e.tz,n);return+t.hour%24+" h "+t.minute}});function Qf(n){Kf=n||null,Ar=!Sr().choisi,Nl(),Ro("#lieu").hidden=!1}function jf(){Ro("#lieu").hidden=!0,Kf&&Kf()}function Nl(){let n=Ro("#lieu");n.innerHTML="";let e=Sr(),t=kt("div",{className:"lieu-in"});t.append(kt("h2",{textContent:Ar?"Tu joues d\u2019o\xF9 ?":"Heures de pri\xE8re"}),kt("p",{textContent:Ar?"Touche ta ville. Le jeu fera une pause aux heures de pri\xE8re de chez toi.":"Le jeu fait une pause pendant chaque pri\xE8re, \xE0 l\u2019heure de ton lieu. Une bande jaune te pr\xE9vient 10 minutes avant."}));let i=()=>{if(Ar){Ar=!1,t.innerHTML="",t.append(kt("h2",{textContent:"C\u2019est not\xE9"}),kt("p",{className:"lieu-etat",textContent:O0()}),kt("small",{textContent:"Tu peux changer de ville ou r\xE9gler les minutes dans la carte (bouton rond en haut \xE0 droite)."}),kt("button",{className:"lieu-ok",textContent:"Jouer",onclick:()=>{clearTimeout(h),jf()}}));let h=setTimeout(()=>{!Ro("#lieu").hidden&&t.isConnected&&jf()},3500)}else Nl()},s=kt("p",{className:"lieu-msg"});Ar||t.append(kt("p",{className:"lieu-etat",textContent:O0()+` (${Ta()}).`}));let r=kt("div",{className:"lieu-villes"}),o=h=>{r.innerHTML="";for(let l of h){let f=kt("button",{textContent:l.nom});e.choisi&&e.id===l.id&&(f.className="on"),f.onclick=()=>{L0(l.id),i()},r.append(f)}h.length||r.append(kt("small",{textContent:"Ville pas trouv\xE9e. Prends la plus proche, ou utilise ta position."}))},a=()=>{let h=P0();if(e.choisi&&!e.geo&&!h.some(l=>l.id===e.id)){let l=wr.find(f=>f.id===e.id);l&&h.unshift(l)}o(h)};a();let c=kt("input",{type:"search",className:"lieu-q",placeholder:"Une autre ville\u2026",autocomplete:"off",ariaLabel:"Chercher une ville"});c.oninput=()=>c.value.trim()?o(C0(c.value)):a(),c.onkeydown=h=>{if(h.stopPropagation(),h.key==="Enter"){let l=r.querySelector("button");c.value.trim()&&l&&l.click()}};let u=kt("button",{className:"lieu-geo",textContent:"Utiliser ma position"});if(u.onclick=()=>{if(!navigator.geolocation){s.textContent="Ton appareil ne donne pas sa position. Choisis une ville.";return}s.textContent="Recherche de ta position\u2026",navigator.geolocation.getCurrentPosition(h=>{D0(h.coords.latitude,h.coords.longitude),i()},()=>{s.textContent="Position refus\xE9e ou introuvable. Touche une ville, m\xEAme juste proche de chez toi."},{timeout:12e3,maximumAge:36e5})},t.append(r,c,u,s,kt("small",{textContent:"Ta position reste sur ton appareil. Elle n\u2019est envoy\xE9e nulle part."})),!Ar){let h=kt("details");h.append(kt("summary",{textContent:"R\xE9gler les horaires sur ta mosqu\xE9e"}),kt("p",{textContent:"Les horaires changent un peu selon les mosqu\xE9es. Choisis la m\xE9thode, puis avance ou recule chaque pri\xE8re de quelques minutes."}));let l=kt("div",{className:"lieu-meth"});for(let d in Tr){let p=kt("button",{textContent:Tr[d].nom,title:Tr[d].info});e.methode===d&&(p.className="on"),p.onclick=()=>{U0(d),Nl(),Ro("#lieu details").open=!0},l.append(p)}h.append(l,kt("small",{textContent:"18\xB0/17\xB0 : Comores. 12\xB0/12\xB0 : beaucoup de mosqu\xE9es de France."}));let f=kt("div",{className:"lieu-adj"});for(let d in So){let p=e.adj[d]||0,x=(m,g)=>{let _=kt("button",{textContent:m,ariaLabel:`${m==="\u2212"?"Reculer":"Avancer"} ${So[d]} d\u2019une minute`});return _.onclick=()=>{N0(d,g),Nl(),Ro("#lieu details").open=!0},_};f.append(kt("span",{textContent:So[d]}),x("\u2212",-1),kt("b",{textContent:(p>0?"+":"")+p+" min"}),x("+",1))}h.append(f),t.append(h,kt("button",{className:"lieu-ok",textContent:"C\u2019est bon",onclick:jf}))}n.append(t)}var Ro,kt,Kf,Ar,H0,O0,k0=pn(()=>{Jf();Ro=n=>document.querySelector(n),kt=(n,e={},...t)=>{let i=Object.assign(document.createElement(n),e);return i.append(...t),i},Kf=null,Ar=!1;H0=()=>!Sr().choisi;O0=()=>{let n=Sr(),e=B0();return`${n.geo?"Ta position":n.nom} \xB7 prochaine pri\xE8re : ${e.nom} \xE0 ${Ao(e.debut)}`}});function V0(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},u={},h=[],l=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,y=a.length;_<y;_++){let v=a[_],b=n.attributes[v];c[v]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);let M=n.morphAttributes[v];M&&(u[v]||(u[v]=[]),M.forEach((R,D)=>{let T=new R.array.constructor(R.count*R.itemSize);u[v][D]=new R.constructor(T,R.itemSize,R.normalized)}))}let d=e*.5,p=Math.log10(1/e),x=Math.pow(10,p),m=d*x;for(let _=0;_<r;_++){let y=i?i.getX(_):_,v="";for(let b=0,M=a.length;b<M;b++){let R=a[b],D=n.getAttribute(R),T=D.itemSize;for(let E=0;E<T;E++)v+=`${~~(D[l[E]](y)*x+m)},`}if(v in t)h.push(t[v]);else{for(let b=0,M=a.length;b<M;b++){let R=a[b],D=n.getAttribute(R),T=n.morphAttributes[R],E=D.itemSize,I=c[R],H=u[R];for(let Y=0;Y<E;Y++){let Z=l[Y],z=f[Y];if(I[z](o,D[Z](y)),T)for(let U=0,X=T.length;U<X;U++)H[U][z](o,T[U][Z](y))}}t[v]=o,h.push(o),o++}}let g=n.clone();for(let _ in n.attributes){let y=c[_];if(g.setAttribute(_,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),_ in u)for(let v=0;v<u[_].length;v++){let b=u[_][v];g.morphAttributes[_][v]=new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)}}return g.setIndex(h),g}var G0=pn(()=>{});function Gs(n,{loin:e=!1}={}){let t=e?jM:JM,i=Po[n],s=new nt,r=i.L/2,o=i.w/2,a=i.r+.065,c="#ffffff",u=S=>{let N=r-Math.abs(S),P=S>0,ee=P?.42:.26,k=P?.66:.8;return o*(1-.045*(S/r)**2)*(N<ee?Ge(k,1,Math.sqrt(Math.max(0,1-(1-N/ee)**2))):1)},h=S=>{let N=r-Math.abs(S),P=.2;return N<P?Math.sqrt(Math.max(0,1-(1-N/P)**2)):1},l=S=>{let N=Oi(i.haut,S),P=Ge(i.yb,N,.5);return Ge(P+(N-P)*.7,N,h(S))},f=S=>{let N=Oi(i.haut,S),P=Ge(i.yb,N,.5);return Ge(P-(P-i.yb)*.72,i.yb,h(S))},d=(S,N)=>u(S)*Oi(t,Ae((N-f(S))/(l(S)-f(S)),0,1)),p=S=>{for(let N of i.ax){let P=Math.abs(S-N);if(P<=a+1e-6)return i.r+Math.sqrt(Math.max(0,a*a-P*P))-.01}return 0},x=[];for(let S of e?[0,.05,.22]:[0,.012,.04,.09,.15,.22,.32])x.push(-r+S,r-S);let m=e?4:10;for(let S of i.ax){for(let N=0;N<=m;N++)x.push(S+a*Math.cos(N*Math.PI/m));x.push(S-a-.004,S+a+.004)}if(!e){for(let S of i.haut)x.push(S[0]);for(let S=-r+.4;S<r-.35;S+=.26)x.push(S)}x=x.filter(S=>Math.abs(S)<=r+1e-9).sort((S,N)=>S-N).filter((S,N,P)=>!N||S-P[N-1]>.0035);let g=S=>{let N=f(S),P=l(S),ee=p(S),k=[],Q=t.map(([G])=>Math.max(N+(P-N)*G,ee));for(let G of Q)k.push([d(S,G),Math.min(G,P)]);return k.push([d(S,P)*.55,P+.014],[0,P+.02]),[[0,Q[0]],...k]},_=t.length+3,y=(S,N,P,ee,k=0,Q=9)=>{let G=[],$=[];x.forEach((le,ie)=>{let K=g(le);for(let C of[1,-1])for(let pe=S;pe<=N;pe++){let[F,J]=K[pe];G.push(C*(F+k),Math.min(J,Q),le)}});let ae=N-S+1;for(let le=0;le<x.length-1;le++)for(let ie=0;ie<2;ie++)for(let K=0;K<ae-1;K++){let C=(le*2+ie)*ae+K,pe=C+1,F=C+2*ae,J=F+1;ie?$.push(C,F,pe,pe,F,J):$.push(C,pe,F,pe,J,F)}let q=new st;q.setAttribute("position",new Oe(G,3)),q.setIndex($),q.computeVertexNormals();let se=q.attributes.normal;for(let le=0;le<se.count;le++)se.getX(le)**2+se.getY(le)**2+se.getZ(le)**2<.5&&se.setXYZ(le,Math.sign(G[le*3])||0,G[le*3]?0:1,0);s.piece(q,P,null,ee)};if(y(1,_-1,c,Pe.peinture),y(0,1,"#0d0d0e"),i.bas&&!e){let S=i.yb+i.bas,N=[],P=[],ee=x;ee.forEach(Q=>{let G=Math.max(f(Q),p(Q)),$=Math.max(G+.055,Math.min(S,l(Q)-.1));for(let ae of[1,-1])for(let q of[G,(G+$)/2,$])N.push(ae*(d(Q,q)+.014),q,Q)});for(let Q=0;Q<ee.length-1;Q++)for(let G=0;G<2;G++)for(let $=0;$<2;$++){let ae=Q*6+G*3+$,q=ae+1,se=ae+6,le=se+1;G?P.push(ae,se,q,q,se,le):P.push(ae,q,se,q,le,se)}let k=new st;k.setAttribute("position",new Oe(N,3)),k.setIndex(P),k.computeVertexNormals(),s.piece(k,Sa,null)}for(let S of[1,-1]){let N=S*r,P=g(N),ee=[],k=[],Q=(P[0][1]+P[P.length-1][1])/2;ee.push(0,Q,N);let G=[...P.map(ae=>[ae[0],ae[1]]),...P.slice(1,-1).reverse().map(ae=>[-ae[0],ae[1]])];for(let ae of G)ee.push(ae[0],ae[1],N);for(let ae=0;ae<G.length;ae++){let q=1+ae,se=1+(ae+1)%G.length;S>0?k.push(0,q,se):k.push(0,se,q)}let $=new st;$.setAttribute("position",new Oe(ee,3)),$.setIndex(k),$.computeVertexNormals(),s.piece($,c,null,Pe.peinture)}let v=i.cab,b=v[0][1],M=Math.max(...v.map(S=>S[1])),R=o*.93,D=o*i.kp,T=S=>Ge(R,D,Math.pow(Ae((S-b)/(M-b),0,1),1.25)),E=i.toit||c,I=(S,N,P,ee,k,Q,G)=>{let $=[],ae=[];S.forEach(([se,le],ie)=>{let K=S[Math.max(0,ie-1)],C=S[Math.min(S.length-1,ie+1)],pe=Math.hypot(C[0]-K[0],C[1]-K[1])||1,F=-(C[1]-K[1])/pe*-1,J=(C[0]-K[0])/pe,ce=-(C[1]-K[1])/pe,fe=T(le)-N;for(let[oe,A]of[[1,0],[.86,.02],[0,.034],[-.86,.02],[-1,0]]){let w=A+P;$.push(oe*fe,le+J*w,se+ce*w)}});for(let se=0;se<S.length-1;se++)for(let le=0;le<4;le++){let ie=se*5+le,K=ie+1,C=ie+5,pe=C+1;ae.push(ie,K,C,K,pe,C)}let q=new st;q.setAttribute("position",new Oe($,3)),q.setIndex(ae),q.computeVertexNormals(),s.piece(q,ee,null,k)};I(v,0,0,E,Pe.peinture);let H=(S,N,P,ee)=>{let k=S.map(G=>new Re(G[0],G[1])),Q=gi.triangulateShape(k,[]);for(let G of[1,-1]){let $=[],ae=[];for(let se of S)$.push(G*(T(se[1])+N),se[1],se[0]);for(let[se,le,ie]of Q){let K=S[se],C=S[le],pe=S[ie];((C[1]-K[1])*(pe[0]-K[0])-(C[0]-K[0])*(pe[1]-K[1]))*G>0?ae.push(se,le,ie):ae.push(se,ie,le)}let q=new st;q.setAttribute("position",new Oe($,3)),q.setIndex(ae),q.computeVertexNormals(),s.piece(q,P,null,ee)}};if(H(v,0,i.toit?c:E,Pe.peinture),i.toit&&H(v.filter(S=>S[1]>M-.17).concat([]),.004,i.toit,Pe.peinture),e)for(let S of i.vit)H(S,.012,Co,Pe.verre);else for(let S of i.vit){let N=S.reduce((ee,k)=>ee+k[0],0)/S.length,P=S.reduce((ee,k)=>ee+k[1],0)/S.length;H(S.map(ee=>[N+(ee[0]-N)*1.07,P+(ee[1]-P)*1.08]),.007,yn),H(S,.013,Co,Pe.verre)}let Y=(S,N,P)=>[Ge(S[0],N[0],P),Ge(S[1],N[1],P)],Z=v.length;I([Y(v[Z-2],v[Z-1],.02),Y(v[Z-2],v[Z-1],.5),Y(v[Z-2],v[Z-1],.94)],.075,.01,Co,Pe.verre);{let S=v[0],N=v[1],P=v[2];I(i.benne||i.galerie||i.secours?[Y(S,N,.18),Y(S,N,.9)]:[Y(S,N,.12),Y(S,N,.95),Y(N,P,.75)],.12,.012,Co,Pe.verre)}if(e){let S=Oi(i.haut,r)-.14,N=Oi(i.haut,-r)-.14;for(let P of[1,-1]){s.piece(Ye(.36,.13,.05),"#dfe5e4",V(P*(o*.62),S,r-.005,0,P*.25),Pe.phare),s.piece(Ye(.22,.2,.05),"#b3140e",V(P*(o*.68),N,-r+.005,0,P*-.25),Pe.feu);for(let ee of i.ax)s.piece(gt(i.r,i.r,.2,10),ys,V(P*(o-.115),i.r,ee,0,0,et)),s.piece(gt(i.r*.6,i.r*.6,.012,8),"#8d9194",V(P*(o-.008),i.r,ee,0,0,et));s.piece(Ye(.12,.1,.1),c,V(P*(o+.075),b+.1,v[v.length-1][0]-.2),Pe.peinture)}return s.piece(Ye(i.w*.6,.12,.03),yn,V(0,i.prise[2],r)),s.piece(Ye(.46,.1,.02),"#f0c93a",V(0,.55,-r-.012)),i.secours&&s.piece(gt(.33,.33,.2,10),ys,V(-.06,.98,-r-.08,et)),i.galerie&&s.piece(Ye(1.24,.02,2.3),Ct,V(0,M+.12,-.75),Pe.chrome),i.benne&&s.piece(Ye(i.w-.3,.03,1.56),"#17181a",V(0,1.082,-1.64)),s.geo()}let z=(S,N,P=0)=>d(S,N)+P,U=(S,N,P,ee,k,Q=Sa,G)=>{let $=Math.hypot(P-S,ee-N),ae=(S+P)/2,q=(N+ee)/2;for(let se of[1,-1])s.piece(Ye(.012,k,$),Q,V(se*(z(ae,q)-.001),q,ae,-Math.atan2(ee-N,P-S)),G)},X=[...new Set(i.vit.slice(0,2).flatMap(S=>[Math.min(...S.map(N=>N[0])),Math.max(...S.map(N=>N[0]))]).map(S=>+S.toFixed(2)))].sort((S,N)=>S-N),B=[X[0]-.03,(X[1]+X[2])/2,X[3]-.02];for(let S of B){let N=Oi(i.haut,S)-.05,P=Math.max(i.yb+(i.bas||.1)+.02,p(S)+.02);if(N-P>.12)for(let ee=0;ee<3;ee++){let k=Ge(P,N,ee/3),Q=Ge(P,N,(ee+1)/3);for(let G of[1,-1])s.piece(Ye(.008,Q-k,.011),"#2a2c2e",V(G*z(S,(k+Q)/2,.001),(k+Q)/2,S,0,0,G*Math.atan2(z(S,k)-z(S,Q),Q-k)))}}for(let S of[B[1]+.16,B[0]+.17])for(let N of[1,-1]){let P=Oi(i.haut,S)-.12;s.piece(Ye(.022,.028,.16),n==="puce"||n==="mina"?yn:c,V(N*z(S,P,.008),P,S),n==="puce"||n==="mina"?.99:Pe.peinture)}i.bande&&U(-1,.56,.95,.56,.05);{let S=v[Z-1][0]-.2,N=Oi(i.haut,S)+.1;for(let P of[1,-1])s.piece(new Ot(.058,.085,4,10),c,V(P*(o+.075),N,S,0,0,et,[1,1,.8]),Pe.peinture),s.piece(Ye(.15,.1,.012),Co,V(P*(o+.075),N,S-.055),Pe.verre),s.piece(Ye(.09,.03,.05),yn,V(P*(o-.02),N-.035,S))}let O=(S,[N,P,ee,k,Q],G,$,ae,q,se=0,le=1)=>{let ie=[];for(let F=0;F<=9;F++)ie.push([r-N+N*Math.sin(F/9*et),null]);for(let F=1;F<=4;F++)ie.push([r,F/4]);let pe=ie.length;for(let F of[1,-1]){let J=[],ce=[];ie.forEach(([oe,A],w)=>{let te=w/(pe-1),re=l(S*oe)-ee,me=Ge(k,Q,Math.sin(Math.min(1,te*1.25)*et)),ne=Math.min(1,Math.min(te,1-te)*9+.25),xe=re-me/2,_e=me/2*Math.sqrt(ne)-G;for(let Se=0;Se<=2;Se++){let Be=xe+_e*Ge(1-2*se,1-2*le,Se/2),be=A===null?d(S*oe,Be):Ge(d(S*r,Be),P,A);w===0&&(be=d(S*(oe+G),Be));let Ce=A===null?Ae((r-oe)/.25,0,1):0;J.push(F*(be+$*Ce),Be,S*(oe+$*(1-Ce)+0))}});for(let oe=0;oe<pe-1;oe++)for(let A=0;A<2;A++){let w=oe*3+A,te=w+1,re=w+3,me=re+1;F>0==S>0?ce.push(w,re,te,te,re,me):ce.push(w,te,re,te,me,re)}let fe=new st;fe.setAttribute("position",new Oe(J,3)),fe.setIndex(ce),fe.computeVertexNormals(),s.piece(fe,ae,null,q)}};O(1,i.phare,0,.007,"#23272a",Pe.verre),O(1,i.phare,.014,.013,"#a9b4ba",Pe.chrome);{let[S,N,P,ee,k]=i.phare,Q=l(r-.03)-P-k*.5,G=Ge(d(r,Q),N,.45);for(let $ of[1,-1])s.piece(gt(k*.36,k*.36,.012,16),"#4a5054",V($*G,Q,r+.012,et),Pe.chrome),s.piece(gt(k*.27,k*.27,.016,16),"#eef2ee",V($*G,Q,r+.013,et),Pe.phare)}if(i.jour)for(let S of[1,-1])s.piece(Ye(.05,.2,.03),"#fff6de",V(S*o*.66,.5,r-.02,0,S*.5),Pe.phare);O(-1,i.feu,0,.007,"#5c0b08",.99),O(-1,i.feu,.012,.013,"#b3140e",Pe.feu,0,.62),O(-1,i.feu,.012,.013,"#e6d9cf",Pe.chrome,.68,1);{let[S,N]=i.grille,P=l(r)-N/2-.025;s.piece(Ye(S,N,.03),yn,V(0,P,r));for(let ee=0;ee<3;ee++)s.piece(Ye(S*.97,.011,.036),Ct,V(0,P-N/2+N*(ee+.5)/3,r),Pe.chrome)}{let[S,N,P]=i.prise;s.piece(Ye(S,N,.05),"#101112",V(0,P,r-.012));for(let ee of[1,-1])s.piece(gt(.045,.045,.04,10),Ct,V(ee*(S/2+.12),P,r-.07,et,0,0),Pe.chrome)}s.piece(Ye(.46,.095,.018),"#f4f4ee",V(0,i.prise[2]+i.prise[1]/2+.045,r+.016)),s.piece(Ye(.5,.11,.018),"#f0c93a",V(i.secours?.45:0,i.benne?.62:Ge(i.yb,Oi(i.haut,-r),.5),-r-.012)),s.piece(Ye(i.w*.72,.09,.05),Sa,V(0,i.yb+.13,-r-.004)),s.piece(gt(.025,.025,.12,7),Ct,V(-.45,i.yb+.02,-r+.03,et),Pe.chrome);for(let S of[1,-1])s.piece(Ye(.018,.018,.52),yn,V(S*.28,v[Z-1][1]+.035,v[Z-1][0]-.02,0,et+S*.12));if(i.barres)for(let S of[1,-1]){s.piece(gt(.017,.017,1.5,6),Ct,V(S*(D-.07),M+.055,-.55,et),Pe.chrome);for(let N of[-1.25,-.55,.15])s.piece(Ye(.03,.07,.05),Sa,V(S*(D-.07),M+.02,N))}if(i.secours&&(s.piece(gt(.33,.33,.2,18),ys,V(-.06,.98,-r-.08,et)),s.piece(gt(.27,.27,.215,14),c,V(-.06,.98,-r-.08,et),Pe.peinture)),i.benne){s.piece(Ye(i.w-.3,.03,1.56),"#17181a",V(0,1.07+.012,-1.64));for(let N of[1,-1])s.piece(Ye(.09,.06,1.6),c,V(N*(o-.11),1.07+.02,-1.64),Pe.peinture),s.piece(gt(.028,.028,.62,7),Ct,V(N*(o-.2),1.07+.3,-1,.25),Pe.chrome);s.piece(Ye(i.w-.2,.06,.07),c,V(0,1.07+.02,-r+.06),Pe.peinture),s.piece(gt(.028,.028,i.w-.4,7),Ct,V(0,1.07+.6,-.92,0,0,et),Pe.chrome)}if(i.galerie){for(let S of[1,-1])s.piece(gt(.016,.016,2.5,6),Ct,V(S*.62,M+.13,-.75,et),Pe.chrome);for(let S=-1.9;S<.5;S+=.4){s.piece(Ye(1.26,.02,.03),Ct,V(0,M+.1,S),Pe.chrome);for(let N of[1,-1])s.piece(Ye(.02,.1,.02),Ct,V(N*.62,M+.07,S),Pe.chrome)}}for(let S of[1,-1])for(let N of i.ax)KM(s,S*(o-.115),N,i.r,.2,i.jante,S);return s.geo()}function KM(n,e,t,i,s,r,o){n.piece(gt(i,i,s,20),ys,V(e,i,t,0,0,et));let a=o*(s/2+.002);if(n.piece(gt(i*.66,i*.66,s+.006,18),"#3a3d40",V(e,i,t,0,0,et)),r)for(let c=0;c<5;c++)n.piece(Ye(.02,i*.62,i*.17),"#b4b7ba",V(e+a,i+Math.cos(c*1.2566)*i*.33,t+Math.sin(c*1.2566)*i*.33,c*1.2566),Pe.chrome);else{n.piece(gt(i*.6,i*.63,.014,16),"#a9adb0",V(e+a,i,t,0,0,et),Pe.chrome);for(let c=0;c<7;c++)n.piece(Ye(.006,i*.13,i*.09),"#2b2d2f",V(e+a+o*.007,i+Math.cos(c*.8976)*i*.44,t+Math.sin(c*.8976)*i*.44,c*.8976))}n.piece(gt(i*.14,i*.14,.022,10),Ct,V(e+a+o*.004,i,t,0,0,et),Pe.chrome)}function W0(n,e,t,i,s){Rr(n,e,[0,t[1]-.05,t[2]],.135,ed),Rr(n,[-.13,t[1],t[2]],[.13,t[1],t[2]],.075,ed);for(let a of[1,-1]){let c=[a*.19,t[1],t[2]],u=[a*i[0],i[1],i[2]],h=[a*(i[0]+.05),(c[1]+u[1])/2-.09,(c[2]+u[2])/2-.03];Rr(n,c,h,.052,ed),Rr(n,h,u,.036,zl),n.piece(Ki(.045,8,6),zl,V(...u))}let r=t[1]+.26,o=t[2]+.05;Et(n,[0,t[1],t[2]],[0,r-.05,o],.05,zl),n.piece(Ki(.102,14,11),zl,V(0,r,o,0,0,0,[.86,1.14,.98])),s?(n.piece(Ki(.145,16,12,0,7,0,1.95),"#1f7a4d",V(0,r+.02,o-.005,-.12),Pe.peinture),n.piece(Ki(.147,14,6,et-1,2,1.05,.6),Co,V(0,r+.02,o-.005),Pe.verre)):n.piece(Ki(.108,12,8,0,7,0,1.45),"#15100d",V(0,r+.015,o-.02,-.18,0,0,[.9,1.12,1.02]))}function Fl(n,e,t,i=16,s=Ct){let r=new nt;r.piece(new nn(n-e,e,8,30),t,V(0,0,0,0,et)),r.piece(new nn(n-e*2.1,e*.45,6,30),s,V(0,0,0,0,et),Pe.chrome);for(let o=0;o<i;o++)r.piece(Ye(.004,(n-e*2)*2,.004),Ct,V(0,0,0,o*Math.PI/i),Pe.chrome);return r.piece(gt(.03,.03,.09,8),Ct,V(0,0,0,0,0,et),Pe.chrome),r}function q0(n){let e=new Rt,t=y=>{let v=new je(y.geo(),n);return v.castShadow=!0,v},i=.335,s=-.52,r=.58,o="#1f7a4d",a=new nt,c=[0,.3,-.06],u=[0,.86,-.24],h=[0,.82,.36],l=[0,.68,.41];Et(a,c,u,.017,o,Pe.peinture),Et(a,[0,.78,-.21],h,.017,o,Pe.peinture),Et(a,c,l,.02,o,Pe.peinture);for(let y of[1,-1])Et(a,c,[y*.05,i,s],.01,o,Pe.peinture),Et(a,[0,.76,-.2],[y*.05,i,s],.009,o,Pe.peinture);a.piece(Ye(.15,.05,.25),yn,V(0,.9,-.26)),a.piece(Ye(.13,.015,.36),Ct,V(0,.74,-.55),Pe.chrome);for(let y of[1,-1])Et(a,[y*.06,.74,-.66],[y*.05,i,s],.007,Ct,Pe.chrome);a.piece(gt(.095,.095,.012,18),Ct,V(-.05,.3,-.06,0,0,et),Pe.chrome),a.piece(new nn(i+.03,.012,4,14,2.2),o,V(0,i,s,0,et,0).multiply(V(0,0,0,0,0,.6)),Pe.peinture),W0(a,[0,.98,-.24],[0,1.42,.02],[.3,1.02,.42],!1),e.add(t(a));let f=new Rt,d=new nt;f.position.set(0,0,.36);let p=(y,v,b)=>[y,v,b-.36];Et(d,p(0,.66,.415),p(0,1,.33),.016,Ct,Pe.chrome);for(let y of[1,-1])Et(d,p(y*.045,.67,.415),p(y*.05,i,r),.012,o,Pe.peinture),Et(d,p(0,1,.33),p(y*.22,1.03,.36),.012,Ct,Pe.chrome),Et(d,p(y*.22,1.03,.36),p(y*.32,1.01,.24),.014,yn);d.piece(Ye(.32,.2,.22),"#8a5a34",V(0,.86,.2)),d.piece(Ye(.29,.02,.19),"#5d3a20",V(0,.955,.2));for(let y=0;y<4;y++)d.piece(new an(.06,1),y%2?"#d98a2b":"#c9a63a",V(-.09+y*.06,.97,.17+y%2*.06));f.add(t(d));let x=t(Fl(i,.02,ys)),m=t(Fl(i,.02,ys));x.position.set(0,i,r-.36),f.add(x),m.position.set(0,i,s),e.add(f,m);let g=(y,v,b,M)=>{let R=new nt;return R.piece(new Ot(v,y-.04,4,9),b,V(0,-y/2,0)),M&&R.piece(Ye(.085,.06,.24),"#d9d6cf",V(0,-y-.01,.05)),t(R)},_=[];for(let y of[1,-1]){let v=g(.45,.075,Aa),b=g(.44,.055,Aa,1),M=new nt;M.piece(Ye(.09,.02,.08),yn,null);let R=t(M);e.add(v,b,R),_.push({s:y,c:v,m:b,p:R})}return e.userData={bar:f,wf:x,wr:m,pivot:s,pied(y){for(let v of _){let b=y+(v.s>0?0:Math.PI),M=.3+Math.cos(b)*.165,R=-.06+Math.sin(b)*.165,D=v.s*.1,T=.97,E=-.24,I=M+.09,H=R-.03,Y=I-T,Z=H-E,z=Math.min(.885,Math.hypot(Y,Z)),U=Math.atan2(Z,-Y),X=Math.acos(Ae((.45*.45+z*z-.44*.44)/(2*.45*z),-1,1)),B=U+X;v.c.position.set(D,T,E),v.c.rotation.set(-B,0,0);let O=T-Math.cos(B)*.45,S=E+Math.sin(B)*.45;v.m.position.set(D,O,S),v.m.rotation.set(-Math.atan2(H-S,O-I),0,0),v.p.position.set(v.s*.1,M,R)}}},e}function Bl(n,e=!0){let t=new Rt,i=p=>{let x=new je(p.geo(),n);return x.castShadow=!0,x},s=.3,r=-.6,o=.68,a="#b3221d",c=new nt;Et(c,[0,.42,-.1],[0,.82,.4],.03,yn),Et(c,[0,.42,-.1],[0,.74,-.35],.026,yn),Et(c,[0,.72,-.7],[0,.76,.2],.024,yn);for(let p of[1,-1])Et(c,[p*.09,.38,-.1],[p*.09,s,r],.022,Sa),Et(c,[p*.12,.72,-.52],[p*.11,s+.03,r],.02,Ct,Pe.chrome),Et(c,[p*.12,.62,-.54],[p*.115,.4,-.585],.035,yn);c.piece(Ye(.24,.24,.3),"#5d6064",V(0,.42,.05),Pe.chrome),c.piece(gt(.085,.085,.24,12),"#6d7074",V(0,.62,.12,.35),Pe.chrome);for(let p=0;p<5;p++)c.piece(gt(.1,.1,.012,12),"#3b3d40",V(0,.55+p*.034,.1+p*.012,.35));c.piece(gt(.1,.1,.28,14),"#4b4e52",V(0,.38,-.04,0,0,et),Pe.chrome),Et(c,[-.1,.52,.22],[-.13,.3,.18],.022,Ct,Pe.chrome),Et(c,[-.13,.3,.18],[-.15,.32,-.35],.024,Ct,Pe.chrome),Et(c,[-.15,.32,-.35],[-.17,.42,-.95],.042,Ct,Pe.chrome,.05),c.piece(Ki(1,16,12),a,V(0,.86,.2,.12,0,0,[.155,.14,.29]),Pe.peinture),c.piece(Ye(.02,.05,.3),"#f3ead2",V(.15,.86,.2,.12)),c.piece(Ye(.02,.05,.3),"#f3ead2",V(-.15,.86,.2,.12)),c.piece(gt(.03,.03,.02,10),Ct,V(0,1,.2),Pe.chrome),c.piece(new Ot(.12,.52,5,12),yn,V(0,.8,-.42,et-.05,0,0,[1,1,.55]));for(let p of[1,-1])c.piece(Ye(.03,.17,.26),a,V(p*.12,.66,-.28,0,0,p*.1),Pe.peinture);if(c.piece(new nn(s+.05,.05,5,14,1.9),a,V(0,s,r,0,et,0).multiply(V(0,0,0,0,0,.75)),Pe.peinture),c.piece(Ye(.12,.07,.05),"#c1170f",V(0,.72,-.83),Pe.feu),c.piece(Ye(.18,.13,.012),"#f0c93a",V(0,.56,-.9,.3)),e){W0(c,[0,.95,-.3],[0,1.42,-.08],[.33,1.06,.3],!0);for(let p of[1,-1])Rr(c,[p*.1,.9,-.28],[p*.19,.74,.12],.075,Aa),Rr(c,[p*.19,.74,.12],[p*.17,.4,-.06],.056,Aa),c.piece(Ye(.09,.07,.26),"#3a2a1e",V(p*.17,.34,-.02))}t.add(i(c));let u=new Rt,h=new nt;u.position.set(0,0,.44);let l=(p,x,m)=>[p,x,m-.44];for(let p of[1,-1])Et(h,l(p*.085,.98,.4),l(p*.085,s,o),.022,Ct,Pe.chrome),Et(h,l(0,1,.38),l(p*.2,1.06,.36),.013,Ct,Pe.chrome),Et(h,l(p*.2,1.06,.36),l(p*.38,1.04,.28),.017,yn),Et(h,l(p*.2,1.06,.36),l(p*.27,1.24,.36),.006,yn),h.piece(Ki(.06,10,7),yn,V(p*.29,1.27,-.08,0,0,0,[1.1,.75,.4])),h.piece(gt(.03,.03,.04,8),"#e08a1e",V(p*.17,.9,0,et));h.piece(gt(.095,.075,.12,16),yn,V(0,.92,.05,et)),h.piece(gt(.085,.085,.02,16),"#fff4d6",V(0,.92,.115,et),Pe.phare),h.piece(new nn(s+.05,.045,5,12,1.5),a,V(0,s,o-.44,0,et,0).multiply(V(0,0,0,0,0,1)),Pe.peinture),u.add(i(h));let f=i(Fl(s,.042,ys,5)),d=i(Fl(s,.052,ys,5));return f.position.set(0,s,o-.44),u.add(f),d.position.set(0,s,r),t.add(u,d),t.userData={bar:u,wf:f,wr:d,pivot:r},t}function Y0(n){let e=new Rt,t=new Rt,i=new nt,s="#17181a",r="#f1ede2",o="#8d6247";for(let f of[-1,1]){Et(i,[0,-.03,.05],[f*.2,.03,.03],.013,Ct,Pe.chrome),Et(i,[f*.2,.03,.03],[f*.4,.01,-.1],.013,Ct,Pe.chrome);let d=V(f*.36,.018,-.075,0,f*-.55,0);i.add(gt(.02,.02,.14,10),s,d.clone().multiply(V(0,0,-.02,et))),X0(i,d,f),i.add(Ye(.012,.012,.15),Ct,d.clone().multiply(V(-f*.012,-.012,.07,.1,-f*.25))),i.add(gt(.036,.075,.95,14),r,V(f*.43,-.06,-.6,et-.1,-f*.1,0)),i.add(gt(.03,.034,.06,10),o,V(f*.38,.012,-.14,et-.12,-f*.2,0)),Et(i,[f*.24,.03,0],[f*.3,.21,.02],.006,s),i.piece(new Ot(.042,.055,4,12),s,V(f*.33,.25,.012,0,0,et,[1,1,.4])),i.piece(new Ot(.036,.05,2,12),"#9fb4c0",V(f*.33,.25,0,0,0,et,[1,1,.2]),Pe.verre),i.add(gt(.018,.018,.05,8),"#2a2c2f",d.clone().multiply(V(-f*.03,0,.07,et)))}i.piece(gt(.062,.055,.07,18),s,V(-.075,.05,.11,-.95)),i.piece(gt(.055,.055,.074,18),"#e9e4d6",V(-.075,.051,.109,-.95)),i.piece(gt(.062,.055,.07,18),s,V(.075,.05,.11,-.95)),i.piece(gt(.055,.055,.074,18),"#e9e4d6",V(.075,.051,.109,-.95));let a=new Rt;{let f=new nt;f.add(Ye(.004,.002,.045),"#c1170f",V(0,0,.018)),f.add(gt(.008,.008,.006,8),s,null),a.add(new je(f.geo(),n)),a.position.set(.075,.076,.09),a.rotation.x=-.95+et-et}i.piece(Ki(.11,16,10),s,V(0,-.03,.2,0,0,0,[1,.95,.7])),t.add(new je(i.geo(),n),a),t.position.set(0,1.1,.62);let c=new Rt,u=new nt;u.piece(new nn(.26,.045,8,30),ys,V(0,0,0,0,et));let h=new je(u.geo(),n);c.add(h),c.position.set(0,-.8,.42),t.add(c);{let f=new nt;f.piece(new nn(.34,.05,6,14,1.5),"#b3221d",V(0,-.8,.42,0,et,0).multiply(V(0,0,0,0,0,.95)),Pe.peinture),t.add(new je(f.geo(),n))}let l=new nt;l.piece(Ki(1,20,14),"#b3221d",V(0,.86,.2,.12,0,0,[.17,.15,.32]),Pe.peinture),l.piece(gt(.032,.032,.02,14),Ct,V(0,1.012,.2,.12),Pe.chrome);for(let f of[1,-1])Rr(l,[f*.12,.86,-.25],[f*.21,.74,.16],.08,Aa);return e.add(new je(l.geo(),n),t),e.userData={bar:t,w:c,aig:a},e}function $0(n,e,t){let i=Po[e],s=new Rt,r=new nt,o=i.haut[Math.floor(i.haut.length/2)][1]-.94,a=.36,c="#24272a",u="#34383c",h=i.w/2,l=i.cab,f=l[l.length-1],d=l[l.length-2],p=Math.max(...l.map(M=>M[1])),x=f[0]-.32;r.add(new Ot(.1,i.w-.52,5,14),c,V(0,.86+o,x,0,0,et,[1,1,1.5])),r.add(Ye(i.w-.26,.02,.42),c,V(0,.94+o,x+.2,.08)),r.add(Ye(i.w-.3,.3,.12),u,V(0,.68+o,x+.02,.25)),r.add(new Ot(.075,.24,5,12),c,V(a,.965+o,x+.03,0,0,et,[.8,1,1.3])),r.piece(Ye(.27,.075,.01),"#0d1114",V(a,.955+o,x-.075,-.35),Pe.verre);for(let M of[-.09,.09])r.add(gt(.045,.045,.006,18),"#e9e4d6",V(a+M,.957+o,x-.083,et-.35));r.piece(Ye(.2,.11,.012),"#0b0f12",V(0,.86+o,x-.155,-.15),Pe.verre);for(let M of[-.14,.14,-.62,.62])r.add(Ye(.09,.05,.012),"#0f1011",V(M,.88+o,x-.152,-.15));for(let M=0;M<3;M++)r.add(gt(.018,.018,.02,10),"#0f1011",V(-.06+M*.06,.76+o,x-.13,et-.15));let m=h*.93,g=h*i.kp;for(let M of[1,-1]){Et(r,[M*(m-.05),f[1]+0,f[0]-.04],[M*(g-.05),d[1]-0,d[0]-.03],.034,u),Et(r,[M*(g-.05),d[1],d[0]-.03],[M*(g-.04),p-.03,-.5],.04,u),r.add(Ye(.07,.1,1.5),c,V(M*(h-.09),i.haut[Math.floor(i.haut.length/2)][1]+0,.1)),r.add(Ye(.05,.5,1.5),u,V(M*(h-.08),.68+o,.1)),Et(r,[M*(m-.04),1+o,-.16],[M*(g-.05),p-.05,-.12],.04,u);let R=Oi(i.haut,f[0]-.2)+.1;r.piece(new Ot(.062,.085,4,12),t,V(M*(h+.09),R,f[0]-.18,0,0,et,[1,1,.75]),Pe.peinture),r.piece(new Ot(.052,.08,2,12),"#9fb4c0",V(M*(h+.09),R,f[0]-.212,0,0,et,[1,1,.35]),Pe.verre),r.piece(Ye(.02,.02,.52),yn,V(M*.28,f[1]+.05,f[0]+0,0,et+M*.1))}Et(r,[-(g-.05),d[1]+.01,d[0]-.03],[g-.05,d[1]+.01,d[0]-.03],.034,u),r.add(Ye(g*2,.03,1.1),"#cfcabd",V(0,p-.02,d[0]-.6));for(let M of[a,-a])r.add(Ye(.34,.012,.14),"#bdb8ab",V(M,p-.055,d[0]-.12,-.15));r.add(Ye(.02,.09,.02),c,V(0,d[1]-.03,d[0]+0)),r.add(Ye(.25,.065,.03),c,V(0,d[1]-.09,d[0]-.02,.1)),r.piece(Ye(.235,.052,.006),"#8fa2ad",V(0,d[1]-.09,d[0]-.038,.1),Pe.verre);{let M=[],R=[],D=[];for(let E=0;E<=8;E++)D.push(Ge(f[0]-.02,i.L/2-.08,E/8));for(let E of D)for(let I=-4;I<=4;I++){let H=h*(1-.045*(E/(i.L/2))**2)*(E>i.L/2-.42?Ge(.7,1,Math.sqrt(1-(1-(i.L/2-E)/.42)**2)):1)*.9;M.push(I/4*H,Oi(i.haut,E)+.03-Math.abs(I/4)**4*.05,E)}for(let E=0;E<8;E++)for(let I=0;I<8;I++){let H=E*9+I,Y=H+1,Z=H+9,z=Z+1;R.push(H,Z,Y,Y,Z,z)}let T=new st;T.setAttribute("position",new Oe(M,3)),T.setIndex(R),T.computeVertexNormals(),r.piece(T,t,null,Pe.peinture)}s.add(new je(r.geo(),n));let _=new Rt,y=new nt;y.add(new nn(.185,.016,9,34),"#141516",null);for(let M of[0,Math.PI,-et])y.add(Ye(.17,.035,.014),"#1b1c1e",V(Math.cos(M)*.09,Math.sin(M)*.09,0,0,0,M));y.add(new Ot(.05,.05,4,12),"#1b1c1e",V(0,0,-.004,0,0,et,[1,1,.5]));for(let M of[1,-1]){let R=V(M*.18,.045,0,0,0,M*-.25).multiply(V(0,0,-.012,-et,0,0));X0(y,R,M),Et(y,[M*.185,.03,-.05],[M*.27,-.16,-.42],.04,"#f1ede2",.99,.07)}let v=new je(y.geo(),n);_.add(v),_.position.set(a,.88+o,x-.22),_.rotation.x=.42,s.add(_);let b=new Rt;{let M=new nt;M.add(Ye(.003,.04,.003),"#c1170f",V(0,.016,0)),b.add(new je(M.geo(),n)),b.position.set(a-.09,.957+o,x-.09),b.rotation.x=-.35}return s.add(b),s.userData={volant:_,aig:b,oeil:[a,Math.min(p-.2,1.2+o),Ge(-.05,x-.5,.55)]},s}var Ye,gt,Ki,et,yn,Sa,Ct,Co,ys,Oi,JM,jM,Po,Et,Rr,zl,ed,Aa,X0,Ol=pn(()=>{qn();ei();El();Ye=(n,e,t)=>new vt(n,e,t),gt=(n,e,t,i=8,s=!1)=>new Yt(n,e,t,i,1,s),Ki=(n,e=12,t=8,...i)=>new zn(n,e,t,...i),et=Math.PI/2,yn="#1c1e20",Sa="#2c2f32",Ct="#c4c8cb",Co="#12161a",ys="#17181a",Oi=(n,e)=>{if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++)if(e<=n[t][0]){let i=(e-n[t-1][0])/(n[t][0]-n[t-1][0]);return Ge(n[t-1][1],n[t][1],i)}return n[n.length-1][1]},JM=[[0,.86],[.08,.955],[.4,1],[.7,.99],[.9,.955],[1,.88]],jM=[[0,.87],[.4,1],[.85,.97],[1,.88]],Po={puce:{L:3.75,w:1.69,r:.29,ax:[-1.22,1.24],yb:.2,haut:[[-1.875,.86],[-1.72,.97],[-.6,.97],[.7,.94],[1.2,.87],[1.6,.74],[1.875,.73]],cab:[[-1.79,.95],[-1.66,1.24],[-1.46,1.42],[-1.1,1.5],[-.5,1.53],[0,1.52],[.33,1.45],[1.14,.9]],kp:.8,vit:[[[-.12,1],[.86,.95],[.36,1.35],[.18,1.42],[-.08,1.44]],[[-1.02,1.03],[-.2,1],[-.16,1.44],[-.7,1.44],[-1.02,1.34]],[[-1.36,1.08],[-1.1,1.05],[-1.1,1.3],[-1.28,1.26]]],phare:[.62,.42,.02,.09,.2],feu:[.3,.5,0,.33,.3],grille:[.5,.05,.56],prise:[.95,.13,.33],jante:0},mina:{L:3.77,w:1.64,r:.285,ax:[-1.24,1.23],yb:.2,haut:[[-1.885,.8],[-1.76,.92],[-.6,.93],[.7,.9],[1.25,.82],[1.66,.67],[1.885,.66]],cab:[[-1.76,.9],[-1.5,1.16],[-1.28,1.33],[-.95,1.4],[-.45,1.42],[0,1.41],[.28,1.34],[1.04,.86]],kp:.79,vit:[[[-.15,.96],[.78,.92],[.3,1.26],[.12,1.33],[-.11,1.34]],[[-.98,.98],[-.23,.96],[-.19,1.34],[-.75,1.34],[-1,1.26]]],phare:[.5,.34,.02,.1,.17],feu:[.28,.5,.02,.2,.2],grille:[.34,.05,.53],prise:[1,.11,.31],bande:1,jante:0},kapu:{L:4.12,w:1.78,r:.335,ax:[-1.29,1.31],yb:.25,haut:[[-2.06,.98],[-1.9,1.08],[-.7,1.03],[.8,1],[1.4,.94],[1.82,.82],[2.06,.79]],cab:[[-1.97,1.06],[-1.76,1.35],[-1.5,1.49],[-1.05,1.56],[-.5,1.58],[0,1.57],[.36,1.5],[1.22,.97]],kp:.8,toit:"#151719",vit:[[[-.12,1.09],[.9,1.02],[.4,1.4],[.2,1.48],[-.08,1.5]],[[-1,1.14],[-.2,1.09],[-.16,1.5],[-.75,1.49],[-1.02,1.4]],[[-1.42,1.24],[-1.09,1.16],[-1.1,1.37],[-1.32,1.33]]],phare:[.55,.38,.03,.07,.15],feu:[.42,.42,.03,.1,.13],grille:[1,.07,.76],prise:[.8,.17,.42],bas:.17,jante:1,jour:1},ravi:{L:4.15,w:1.735,r:.355,ax:[-1.22,1.25],yb:.32,haut:[[-2.075,1],[-1.95,1.07],[.8,1.05],[1.45,1],[1.85,.9],[2.075,.89]],cab:[[-1.98,1.05],[-1.92,1.42],[-1.8,1.6],[-1.4,1.67],[-.5,1.69],[.08,1.67],[.36,1.6],[1.06,1.03]],kp:.84,vit:[[[-.1,1.12],[.8,1.09],[.38,1.5],[.2,1.58],[-.06,1.59]],[[-.98,1.13],[-.18,1.12],[-.14,1.59],[-.94,1.59]],[[-1.72,1.15],[-1.08,1.13],[-1.05,1.58],[-1.66,1.55]]],phare:[.4,.46,.04,.15,.18],feu:[.16,.6,0,.42,.42],grille:[.62,.11,.82],prise:[.9,.13,.48],bas:.2,secours:1,barres:1,jante:1},tigri:{L:4.4,w:1.85,r:.36,ax:[-1.3,1.33],yb:.27,haut:[[-2.2,1],[-2.02,1.11],[-.6,1.08],[.8,1.02],[1.5,.97],[1.95,.87],[2.2,.86]],cab:[[-2.09,1.09],[-1.82,1.38],[-1.55,1.53],[-1.1,1.61],[-.4,1.64],[.05,1.62],[.42,1.54],[1.28,.99]],kp:.78,vit:[[[-.12,1.15],[.95,1.07],[.44,1.46],[.24,1.54],[-.08,1.56]],[[-1.05,1.2],[-.2,1.15],[-.16,1.56],[-.8,1.55],[-1.08,1.45]],[[-1.55,1.29],[-1.15,1.22],[-1.16,1.43],[-1.4,1.4]]],phare:[.65,.42,.03,.07,.14],feu:[.45,.4,.06,.1,.15],grille:[.92,.13,.81],prise:[1.05,.16,.43],bas:.13,barres:1,jante:1},mbeba:{L:5,w:1.76,r:.385,ax:[-1.46,1.52],yb:.42,haut:[[-2.5,1.06],[-.84,1.07],[-.8,1.07],[1.2,1.08],[1.75,1.02],[2.25,.94],[2.5,.93]],cab:[[-.82,1.06],[-.76,1.5],[-.62,1.68],[-.3,1.75],[.2,1.76],[.5,1.72],[.68,1.66],[1.32,1.06]],kp:.82,vit:[[[.12,1.14],[1.06,1.11],[.66,1.56],[.5,1.64],[.16,1.66]],[[-.66,1.15],[.04,1.14],[.08,1.66],[-.55,1.65]]],phare:[.4,.46,.04,.16,.2],feu:[.12,.66,.03,.42,.42],grille:[.8,.13,.86],prise:[1,.12,.55],bas:.12,benne:1,jante:1},safari:{L:4.7,w:1.7,r:.32,ax:[-1.28,1.42],yb:.27,haut:[[-2.35,1.04],[-2.25,1.08],[1.45,1.06],[1.92,1],[2.2,.84],[2.35,.82]],cab:[[-2.31,1.05],[-2.27,1.6],[-2.18,1.86],[-1.9,1.95],[0,1.98],[.95,1.96],[1.22,1.86],[1.96,1.02]],kp:.86,vit:[[[.42,1.16],[1.5,1.12],[1.14,1.66],[1,1.76],[.46,1.77]],[[-.58,1.17],[.3,1.17],[.3,1.77],[-.58,1.77]],[[-1.5,1.17],[-.68,1.17],[-.68,1.77],[-1.5,1.77]],[[-2.14,1.17],[-1.6,1.17],[-1.6,1.77],[-2.1,1.74]]],phare:[.3,.48,.06,.16,.19],feu:[.14,.64,.06,.4,.4],grille:[.7,.09,.76],prise:[.9,.1,.4],galerie:1,jante:0},doyen:{L:4.35,w:1.69,r:.3,ax:[-1.27,1.31],yb:.22,haut:[[-2.175,.84],[-2.05,.95],[-1.3,.97],[.7,.93],[1.4,.85],[1.9,.74],[2.175,.7]],cab:[[-1.62,.95],[-1.2,1.24],[-.98,1.37],[-.6,1.43],[-.2,1.45],[.1,1.42],[.28,1.37],[1.05,.9]],kp:.78,vit:[[[-.12,1],[.8,.97],[.28,1.31],[.12,1.37],[-.08,1.38]],[[-.95,1],[-.2,1],[-.16,1.38],[-.62,1.36],[-.98,1.2]]],phare:[.4,.36,.03,.1,.13],feu:[.35,.42,.03,.12,.13],grille:[.55,.08,.69],prise:[1,.1,.38],bande:1,jante:0}};Et=(n,e,t,i,s,r=.99,o=i,a=8)=>{let c=new W(...e),u=new W(...t),h=u.clone().sub(c),l=h.length(),f=new tt().compose(c.add(u).multiplyScalar(.5),new tn().setFromUnitVectors(new W(0,1,0),h.normalize()),new W(1,1,1));return n.piece(gt(o,i,l,a),s,f,r)},Rr=(n,e,t,i,s)=>{let r=new W(...e),o=new W(...t),a=o.clone().sub(r),c=a.length();return n.piece(new Ot(i,c,4,9),s,new tt().compose(r.add(o).multiplyScalar(.5),new tn().setFromUnitVectors(new W(0,1,0),a.normalize()),new W(1,1,1)))},zl="#7a5038",ed="#f1ede2",Aa="#2b3a55";X0=(n,e,t,i="#8d6247")=>{let s=(r,o,a)=>n.add(r,o,e.clone().multiply(a));s(Ki(.045,12,9),i,V(0,.014,-.028,0,0,0,[.92,.62,1.12]));for(let r=0;r<4;r++)s(new Ot(.0115,.034,3,7),i,V(t*.02,.004,-.062+r*.023,0,0,t*.55));s(new Ot(.0125,.036,3,7),i,V(-t*.022,.004,.012,et,-t*.4,0))}});function QM(n,e,t,i,s,r,o,a){for(let c=0;c<s;c++){let u=c/s,h=(c+1)/s,l=t*u*u,f=t*h*h,d=e/s;n.add(Qi(Ge(r,o,h),Ge(r,o,u),d*1.04,i).toNonIndexed(),a,V((l+f)/2,e*(u+h)/2,0,0,0,-Math.atan2(f-l,d)))}n.u.fill(-1)}function eg(n,e,t,i,s,r,o,a,c,u){let h=[],l=0,f=0,d=o;for(let g=0;g<=s;g++)h.push([l,f,d]),l+=Math.cos(d)*i/s,f+=Math.sin(d)*i/s,d-=a/s;let p=Math.cos(r),x=Math.sin(r),m=(g,_)=>{let[y,v]=h[g],b=v-Math.abs(_)*c*.32;return[t+y*p-_*c*x,e+b,y*x+_*c*p]};for(let g=0;g<s;g++)for(let _ of[-1,1]){let y=[[m(g,0),g/s,.5],[m(g+1,0),(g+1)/s,.5],[m(g+1,_),(g+1)/s,.5+_*.5],[m(g,_),g/s,.5+_*.5]];for(let v of[0,1,2,0,2,3]){let[b,M,R]=y[v];n.p.push(...b),n.n.push(p*.25,.95,x*.25);let D=u?.75+.3*M:.6;n.c.push(D,D,D*.95),n.u.push(u?M*.5:-2,R)}}}function eb(n){let e=new nt;QM(e,8.5,1.1,n?6:3,n?6:2,.24,.13,"#8b7a64");let t=n?13:6;for(let i=0;i<t;i++)eg(e,8.5,1.1,3.7+i%3*.4,n?5:2,i*2.399,.75-i/t*1.05,1.35,n?.95:.7,n);if(n)for(let i=0;i<5;i++)e.add(new an(.16,0),"#7a8a2c",V(1.1+Math.cos(i*1.3)*.25,8.25,Math.sin(i*1.3)*.25));if(n)for(let i=e.u.length-300*2;i<e.u.length;i++)e.u[i]=-1;return e.geo()}function tb(n){let e=new nt;if(e.add(Qi(.16,.3,3.2,n?6:3).toNonIndexed(),"#6b5844",V(0,1.6,0)),n)for(let s=0;s<3;s++)e.add(Qi(.07,.14,2.4,4).toNonIndexed(),"#6b5844",V(Math.cos(s*2.1)*.7,3.6,Math.sin(s*2.1)*.7,Math.sin(s*2.1)*.6,0,-Math.cos(s*2.1)*.6));e.u.fill(-1);let t=Zt(3),i=[[0,5.7,0,2.3],[1.5,4.9,.6,1.7],[-1.4,5,.8,1.75],[.2,4.7,-1.6,1.7],[-.5,6.8,.2,1.4]];if(n)for(let[s,r,o,a]of i)for(let c=0;c<7;c++){let u=t()*7,h=(t()-.3)*1.5,l=Math.cos(u)*Math.cos(h),f=Math.sin(h),d=Math.sin(u)*Math.cos(h),p=new An(a*1.75,a*1.75),x=e.p.length/3;e.add(p,"#fff",V(s+l*a*.45,r+f*a*.45,o+d*a*.45,-h*.7+t()*.5,Math.atan2(l,d),t()*6));for(let m=x;m<e.p.length/3;m++){let g=e.p[m*3]-0,_=e.p[m*3+1]-4.6,y=e.p[m*3+2],v=Math.hypot(g,_,y);e.n[m*3]=g/v,e.n[m*3+1]=_/v,e.n[m*3+2]=y/v;let b=Ae(.42+(e.p[m*3+1]-3)*.13,.4,1);e.c[m*3]=e.c[m*3+1]=e.c[m*3+2]=b,e.u[m*2]=.5+e.u[m*2]*.5}}else for(let[s,r,o,a]of[[0,5.5,0,2.9]]){let c=e.p.length/3;e.add(new an(a,0),"#fff",V(s,r,o,0,0,0,[1,.75,1]),.45);for(let u=c;u<e.p.length/3;u++)e.u[u*2]=-2}return e.geo()}function nb(n){let e=new nt;e.add(Qi(.1,.17,2,n?5:3).toNonIndexed(),"#8b9a52",V(0,1,0)),e.u.fill(-1);let t=n?8:4;for(let i=0;i<t;i++){let s=e.u.length;eg(e,1.9,0,2.3,n?4:2,i*2.4,1.15-i%4*.28,1.9,.36,n);for(let r=s;r<e.u.length;r+=2)e.u[r]=-3}return e.geo()}function ib(n){let e=new nt,t=Zt(8);if(n)for(let i=0;i<7;i++){let s=i*2.4,r=e.p.length/3;e.add(new An(1.7,1.5),"#fff",V(Math.cos(s)*.35,.62,Math.sin(s)*.35,-.35,s,t()));for(let o=r;o<e.p.length/3;o++){e.n[o*3]=0,e.n[o*3+1]=1,e.n[o*3+2]=0;let a=Ae(.5+e.p[o*3+1]*.4,.45,1);e.c[o*3]=e.c[o*3+1]=e.c[o*3+2]=a,e.u[o*2]=.5+e.u[o*2]*.5}}else e.add(new an(.9,0),"#fff",V(0,.55,0,0,0,0,[1,.7,1]),.5),e.u.fill(-2);return e.geo()}function tg(n,e){let t=Zt(n*92821^e*68917),i=n*rn,s=e*rn,r=_f(i+rn/2,s+rn/2),o=[],a=[150,150,210,60,30][r]*1.5;for(let c=0;c<a;c++){let u=i+t()*rn,h=s+t()*rn,l=t(),f=.75+t()*.55,d=t()*6.28,p=t(),x=_f(u,h);if(x===4&&p>.12||x===3&&p>.25||Ht(u,h)||Ht(u+2,h)||Ht(u-2,h)||Ht(u,h+2)||Ht(u,h-2))continue;let m=De(u,h);if(m<1.2)continue;let g=Gm(u,h);if(g>=0&&p*.9+.1>(g-.015)/.09)continue;let _=x===1||x===2,y=_?l<.42?0:l<.68?1:l<.82?2:3:l<.24?0:l<.5?1:l<.7?2:3;o.push([y,u,m-.1,h,f*(y===1&&_?1.25:1),d,.8+p*.4])}return o}function hb(n,e){let i=new Wn(768,1024,{type:li,generateMipmaps:!0,minFilter:Jn,magFilter:en});i.texture.anisotropy=4;let s=new jn({map:e,vertexColors:!0,side:Qt,alphaTest:.4});s.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",ig)};let r=new zs,o=new je(Hl[0],s),a=new Ns(-Ca,Ca,Ca,-Ca,.1,60);r.add(o);let c=new Ke,u=n.getClearAlpha(),h=n.autoClear;n.getClearColor(c),n.setClearColor(0,0),n.setRenderTarget(i),n.clear(),n.autoClear=!1;for(let l=0;l<3;l++)for(let f=0;f<4;f++){o.geometry=Hl[l];let d=[0,30,60,88][f]*Math.PI/180;a.position.set(0,ad+Math.sin(d)*25,Math.cos(d)*25),a.lookAt(0,ad,0),i.viewport.set(l*256,f*256,256,256),i.scissor.set(l*256,f*256,256,256),i.scissorTest=!0,n.setRenderTarget(i),n.render(r,a)}return i.scissorTest=!1,i.viewport.set(0,0,256*3,256*4),n.setRenderTarget(null),n.autoClear=h,n.setClearColor(c,u),s.dispose(),i.texture}function*sg(n,e){od=n;let t=Fm();id=new yi({map:t,vertexColors:!0,side:Qt,alphaTest:.45}),id.onBeforeCompile=l=>{l.uniforms.uTime=sn.time,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`vec3 transformed=position;
#ifdef USE_INSTANCING
float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.11;float am=max(0.,position.y-1.)*.012;transformed.x+=sin(uTime*1.3+ph)*am;transformed.z+=sin(uTime*1.7+ph*1.7+position.x)*am;
#endif`),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",ig).replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection=1.;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;"),zi(l,null,{emis:Z0})},Hl=[eb(1),tb(1),nb(1),ib(1)].map(l=>V0(l)),td=new yi({map:hb(e,t),alphaTest:.42}),td.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA;attribute vec2 iB;varying float vTe;`).replace("#include <beginnormal_vertex>",`vec3 cI=iA.xyz+vec3(0.,iA.w*${ad.toFixed(1)},0.);vec3 toC=normalize(cameraPosition-cI);vec3 rtB=normalize(vec3(toC.z,0.,-toC.x)+vec3(1e-5,0.,0.));vec3 upB=cross(toC,rtB);
vec3 objectNormal=normalize(rtB*position.x*.9+upB*position.y*.8+toC*.5+vec3(0.,.65,0.));`).replace("#include <begin_vertex>",`vec3 transformed=cI+(rtB*position.x+upB*position.y)*${Ca.toFixed(1)}*iA.w;vTe=iB.y;float lg=floor(clamp(asin(clamp(toC.y,-1.,1.))*1.90986+.5,0.,3.));float mi=fract(iB.y*37.)>.5?1.:-1.;vMapUv=vec2((iB.x+.5+position.x*mi*.49)/3.,(lg+.5+position.y*.49)/4.);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying float vTe;`).replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv);tx.rgb/=max(tx.a,.04);tx.a*=1.+.4*max(0.,log2(max(1e-5,length(fwidth(vMapUv)*vec2(768.,1024.)))));diffuseColor*=tx;diffuseColor.rgb*=vTe*.92;"),zi(l,null,{emis:Z0})};let i=new An(2,2),s=5,r=Math.floor(de.x0/rn),o=Math.floor(de.x1/rn),a=Math.floor(de.z0/rn),c=Math.floor(de.z1/rn),u=Math.ceil((o-r+1)/s)*Math.ceil((c-a+1)/s),h=0;for(let l=a;l<=c;l+=s)for(let f=r;f<=o;f+=s){let d=[],p=[],x=[];for(let m=l;m<l+s&&m<=c;m++)for(let g=f;g<f+s&&g<=o;g++){if(De((g+.5)*rn,(m+.5)*rn)<-6)continue;let _=tg(g,m),y={o:d.length/4},v=Math.ceil(_.length*ub);for(let b=0;b<v;b++){let M=_[b];M[0]>2||(d.push(M[1],M[2],M[3],M[4]),p.push(M[0],M[6]))}y.n=d.length/4-y.o,x.push([g+","+m,y])}if(d.length){let m=new fo;m.index=i.index,m.setAttribute("position",i.attributes.position),m.setAttribute("normal",i.attributes.normal),m.setAttribute("uv",i.attributes.uv);let g=new Di(new Float32Array(d),4);m.setAttribute("iA",g),m.setAttribute("iB",new Di(new Float32Array(p),2)),m.instanceCount=d.length/4;let _=new Ii;for(let v=0;v<d.length;v+=4)_.expandByPoint(ng.set(d[v],d[v+1]+4,d[v+2]));m.boundingSphere=_.getBoundingSphere(new Li),m.boundingSphere.radius+=9;let y=new je(m,td);y.boundingSphere=m.boundingSphere,y.matrixAutoUpdate=!1,n.add(y),Ia.push(y);for(let[v,b]of x)b.a=g,sd.set(v,b)}yield++h/u}}function rg(n,e,t,i){let s=new Set;if(i)for(let o=Math.floor((n-t)/rn);o<=Math.floor((n+t)/rn);o++)for(let a=Math.floor((e-t)/rn);a<=Math.floor((e+t)/rn);a++){let c=Math.max(o*rn-n,0,n-(o+1)*rn),u=Math.max(a*rn-e,0,e-(a+1)*rn);Math.hypot(c,u)<t&&s.add(o+","+a)}for(let[o,a]of Ra)if(!s.has(o)){for(let u of a)od.remove(u),u.dispose();Ra.delete(o),rd.delete(o);let c=sd.get(o);c&&J0(c,!1)}let r=0;for(let o of s)if(!Ra.has(o)){let a=sd.get(o);if(!a){Ra.set(o,[]);continue}if(r++>1)break;let[c,u]=o.split(",").map(Number),h=[[],[],[],[]],l=[];for(let f of tg(c,u))h[f[0]].push(f),f[0]<3&&l.push({x:f[1],z:f[3],r:f[0]===2?.2:.24*f[4]});rd.set(o,l),Ra.set(o,h.map((f,d)=>{if(!f.length)return null;let p=new Rn(Hl[d],id,f.length);return f.forEach((x,m)=>{p.setMatrixAt(m,lb(x)),p.setColorAt(m,Pa.setRGB(x[6],x[6]*(d===3&&x[6]>1.1?.75:1),x[6]*.95))}),p.castShadow=d<3,p.receiveShadow=!0,p.computeBoundingSphere(),od.add(p),p}).filter(Boolean)),J0(a,!0)}}function fb(){let n=new nt,e=new vt(1.5,.75,6.6,1,1,6).toNonIndexed(),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getZ(i)/3.3,r=s>0?1-s*s*.93:1-s*s*.12;t.setX(i,t.getX(i)*r*(t.getY(i)<0?.62:1)),t.getY(i)>0&&t.setY(i,t.getY(i)+Math.max(0,s)**2*.45)}e.computeVertexNormals(),n.add(e,"#ffffff",V(0,.2,0)),n.add(Hi(1.15,.05,4),"#8b7a5e",V(0,.585,-.6));for(let i of[-1.8,-.3,1.1])n.add(Hi(1.3,.07,.3),"#6b4f33",V(0,.68,i));return n.add(Hi(.35,.8,.35),"#2a2d31",V(0,.8,-3.35)),n.geo()}function qs(n){let e=n.r||Math.hypot(n.hx,n.hz);og.add(n,n.x-e,n.z-e,n.x+e,n.z+e)}function La(n,e,t){let i=[...og.near(n,e,t)].filter(r=>Math.abs(r.x-n)<t+3&&Math.abs(r.z-e)<t+3),s=rd.get(Math.floor(n/rn)+","+Math.floor(e/rn));if(s)for(let r of s)Math.abs(r.x-n)<t&&Math.abs(r.z-e)<t&&i.push(r);return i}function Io(n,e,t){for(let i of Ji.near(n,e,t)){if(Yi(i,n,e))return!1;for(let s=0,r=i.length-2;s<i.length;r=s,s+=2){let o=i[s]-i[r],a=i[s+1]-i[r+1],c=Ae(((n-i[r])*o+(e-i[r+1])*a)/(o*o+a*a||1),0,1);if((i[r]+o*c-n)**2+(i[r+1]+a*c-e)**2<t*t)return!1}}return!0}function cg(n){let e=Zt(99),t={};kl=new ld(n);let i=new nt;i.add(Qi(.09,.14,7.6,6),"#6f6355",V(0,3.8,0)),i.add(Hi(1.5,.1,.1),"#5d5246",V(0,7.2,0));for(let v of[-.65,0,.65])i.add(Qi(.04,.05,.18,5),"#d9ded8",V(v,7.33,0));let s=new Ws(n,i.geo(),70,210),r=[];for(let v of ji){if(v.c<2&&v.len>30){let b=null;for(let M=6+e()*8;M<v.len-4;M+=36){On(v,M,t);let R=v.w/2+(v.c===0?1.9:.7),D=t.x+t.dz*R,T=t.z-t.dx*R;if(Ht(D,T)&1||!nd(v,D,T,.3)){b=null;continue}let I=De(D,T);s.put(D,I-.1,T,Math.atan2(t.dx,t.dz),1,"#fff"),qs({x:D,z:T,r:.14});let H=[D,I,T,t.dz,-t.dx];if(b)for(let Y of[-.65,0,.65]){let Z=null;for(let z=0;z<=4;z++){let U=z/4,X=[Ge(b[0]+b[3]*Y,D+H[3]*Y,U),Ge(b[1],I,U)+7.3-Math.sin(U*Math.PI)*.75,Ge(b[2]+b[4]*Y,T+H[4]*Y,U)];Z&&r.push(...Z,...X),Z=X}}b=H}}if(v.c<3&&v.w>3.4)for(let b=8+e()*40;b<v.len-6;b+=14+e()*(v.c===0?60:120)){On(v,b,t);let M=e()<.5?1:-1,R=v.w/2+1,D=t.x+t.dz*R*M,T=t.z-t.dx*R*M,E=D*D+T*T>9025&&Io(D+t.dx*1.4,T+t.dz*1.4,1)&&Io(D-t.dx*1.4,T-t.dz*1.4,1)&&nd(v,D,T);for(let I of[-2,0,2])Ht(D+t.dx*I+t.dz*M*.8,T+t.dz*I-t.dx*M*.8)&1&&(E=!1);E&&(M<0||e()<.6)&&kl.garer(xb(e),D,T,Math.atan2(t.dx,t.dz)+(M>0?Math.PI:0),ag(e))}}let o=[],a=new Ws(n,Qm(),26,200);for(let v of ji){if(v.c>1||v.len<40)continue;let b=v.c===0?38:62;for(let M=b*.6;M<v.len-6;M+=b){On(v,M,t);let R=v.c===0&&(M/b|0)%2?1:-1,D=v.w/2+(v.c===0?1.3:.55),T=t.x+t.dz*D*R,E=t.z-t.dx*D*R;if(Ht(T,E)&1||!nd(v,T,E,.3))continue;let I=De(T,E),H=Math.atan2(-t.dz*R,t.dx*R);a.put(T,I-.1,E,H,1,"#fff"),qs({x:T,z:E,r:.12}),o.push([T+Math.sin(H)*1.5,I+6.5,E+Math.cos(H)*1.5])}}let c=new st;c.setAttribute("position",new Oe(r,3));let u=new ia({color:"#1c1c1e",transparent:!0,depthWrite:!1});u.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("void main() {","varying float vD;void main(){").replace("#include <fog_vertex>",`#include <fog_vertex>
vD=-mvPosition.z;`),v.fragmentShader=v.fragmentShader.replace("void main() {","varying float vD;void main(){if(vD>170.)discard;").replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a*=.75*smoothstep(170.,20.,vD);`)};let h=new uo(c,u);h.frustumCulled=!1,h.visible=!1,n.add(h);let l=new nt;l.add(Hi(2.1,.08,1.1),"#8a6a48",V(0,.78,0));for(let v of[-.95,.95])for(let b of[-.45,.45])l.add(Hi(.06,.78,.06),"#6b5036",V(v,.39,b));let f=Zt(4),d=["#d8432f","#e79a2b","#f0cf3a","#6da23a","#8a4a2a","#c7b98a","#3f7d3a"];for(let v=0;v<15;v++)l.add(new an(.13+f()*.07,0),Wt(f,d),V(-.88+v%5*.44,.92,-.32+(v/5|0)*.32));for(let v of[-1.1,1.1])l.add(Qi(.025,.025,2.3,4),"#77706a",V(v,1.15,-.55));for(let v of[-1.1,1.1])l.add(Qi(.025,.025,2,4),"#77706a",V(v,1,.75));l.add(Hi(2.7,.04,1.9),"#ffffff",V(0,2.17,.1,.21));let p=new Ws(n,l.geo(),90,150),x=new nt;x.add(Hi(1.7,.08,1.1),"#8a6a48",V(0,.62,0));for(let v of[-.75,.75])for(let b of[-.45,.45])x.add(Hi(.06,.62,.06),"#6b5036",V(v,.31,b));for(let v=0;v<12;v++)x.add(new an(.12+f()*.07,0),Wt(f,d),V(-.66+v%4*.44,.76,-.32+(v/4|0)*.32));x.add(Qi(.03,.03,2.3,5),"#77706a",V(.2,1.15,-.75)),x.add(new fr(1.55,.52,8,1,!0),"#ffffff",V(.2,2.35,-.35,.1)),x.add(new fr(1.54,.5,8,1,!0).scale(-1,1,1),"#b9b9b9",V(.2,2.33,-.35,.1));for(let v=0;v<8;v++){let b=(v+.5)*Math.PI/4;x.add(Hi(1.17,.2,.02),v%2?"#ffffff":"#d8d4c8",V(.2+Math.sin(b)*1.43,2.02-Math.cos(b)*.1,-.35+Math.cos(b)*1.43,0,b))}let m=new Ws(n,x.geo(),80,150);for(let[v,b,M,R]of de.pois){if(v!=="m")continue;let D=/volo/i.test(b)?240:/march/i.test(b)?50:16,T=D>100?105:55;for(let E=0,I=0;E<D*14&&I<D;E++){let H=e()*6.28,Y=8+Math.sqrt(e())*T,Z=M+Math.cos(H)*Y,z=R+Math.sin(H)*Y;if(Ht(Z,z)&3)continue;let U=cn(Z,z,26,2);if(!U||U.d<U.s.w/2+1.5)continue;let X=e()<.45,B=Math.atan2(U.x-Z,U.z-z);qs({x:Z,z,a:B,hx:X?.85:1.05,hz:.55}),(X?m:p).put(Z,De(Z,z),z,B,1,Wt(e,["#3f7fc0","#e06a3a","#f1ead6","#3f9a6a","#e2c43e","#c9405a","#e8e4da"])),I++}}let g=new Ws(n,fb(),60,700,!1);g.boat=!0;for(let v=0,b=0;v<9e3&&b<150;v++){let M=e()*6.28,R=Math.sqrt(e())*(v<2500?330:3800),D=(v<2500?-150:-300)+Math.cos(M)*R,T=(v<2500?-60:0)+Math.sin(M)*R,E=De(D,T);E>-.9||E<-(v<2500?6:3)||(g.put(D,0,T,e()*6.28,.8+e()*.5,Wt(e,["#f3f1ea","#3d86b8","#e8c94a","#c9493a","#4ba08a","#f3f1ea"])),b++)}let _=new nt;for(let[v,b,M]of de.tanks)_.add(Qi(M,M,8,20),"#e4e4de",V(v,De(v,b)+3.6,b));for(let v of de.piers)for(let b=2;b<v.length;b+=2){let M=Math.hypot(v[b]-v[b-2],v[b+1]-v[b-1]);M>1&&_.add(Hi(3.4,3.2,M+2),"#a29d92",V((v[b]+v[b-2])/2,.35,(v[b+1]+v[b-1])/2,0,Math.atan2(v[b]-v[b-2],v[b+1]-v[b-1])))}if(_.p.length){let v=new je(_.geo(),lt.solid);v.castShadow=v.receiveShadow=!0,n.add(v)}let y=new Ws(n,Km(),7,900,!1);for(let v=0,b=0;v<4e3&&b<6;v++){let M=e()*6.28,R=60+e()*260,D=-120+Math.cos(M)*R,T=-40+Math.sin(M)*R,E=De(D,T);if(E>-1.2||E<-9)continue;let I=!0;for(let H of y.h.near(D,T,40))Math.hypot(H[0]-D,H[2]-T)<32&&(I=!1);I&&(y.put(D,0,T,e()*6.28,.85+e()*.35,Wt(e,["#ffffff","#e9d9c4","#d8c4a8"])),b++)}return cd.push(s,p,g,a,y,m),{pools:cd,wires:h,boats:g.m,dhows:y.m,stalls:p,lampes:o}}function lg(n,e,t){if(!(!t&&Math.hypot(n-K0,e-Q0)<14)){K0=n,Q0=e,kl.proches(n,e);for(let i of cd)i.update(n,e)}}function Vl(n,e,t,i,s=1.25,r=.74){let o=Math.sin(t),a=Math.cos(t),c=De(n+o*s,e+a*s),u=De(n-o*s,e-a*s),h=De(n+a*r,e-o*r),l=De(n-a*r,e+o*r);return V(n,(c+u+h+l)/4+i,e,-Math.atan2(c-u,2*s),t,Math.atan2(h-l,2*r))}var Hi,Qi,id,td,rn,sd,Ra,rd,od,Hl,sb,rb,ob,ng,ab,Pa,cb,lb,ub,Ca,ad,ig,Z0,Ia,J0,Ws,cd,db,pb,og,mb,nd,j0,gb,xb,vb,ag,kl,ld,K0,Q0,yb,Gl,qt,Da=pn(()=>{qn();ei();ml();ks();Ml();G0();va();Ol();El();Hi=(n,e,t)=>new vt(n,e,t),Qi=(n,e,t,i=6)=>new Yt(n,e,t,i,1);rn=128,sd=new Map,Ra=new Map,rd=new Map;sb=new tt,rb=new tn,ob=new on,ng=new W,ab=new W,Pa=new Ke,cb=new tt().makeScale(0,0,0),lb=n=>sb.compose(ng.set(n[1],n[2],n[3]),rb.setFromEuler(ob.set(0,n[5],0)),ab.set(n[4],n[4]*(.85+n[6]*.2),n[4])),ub=.5,Ca=6,ad=5.2,ig="if(vMapUv.x>-.05){vec4 tx=texture2D(map,vMapUv);tx.a*=1.+.35*max(0.,log2(max(1e-5,length(fwidth(vMapUv)*512.))));diffuseColor*=tx;}else if(vMapUv.x<-2.5)diffuseColor.rgb*=vec3(.3,.45,.12);else if(vMapUv.x<-1.5)diffuseColor.rgb*=vec3(.17,.255,.085);",Z0="totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.15,1.3,.35)*uSunC*(pow(max(dot(normalize(-vViewPosition),uSunV),0.),3.)*.5+.05)*uFxSss;";Ia=[],J0=(n,e)=>{if(!n.a||!n.n)return;let t=n.a.array;if(e){n.b=new Float32Array(n.n);for(let i=0;i<n.n;i++)n.b[i]=t[(n.o+i)*4+3],t[(n.o+i)*4+3]=0}else if(n.b){for(let i=0;i<n.n;i++)t[(n.o+i)*4+3]=n.b[i];n.b=null}n.a.addUpdateRange(n.o*4,n.n*4),n.a.needsUpdate=!0};Ws=class{constructor(e,t,i,s,r=!0){this.h=new Qn(64),this.R=s,this.max=i,this.m=new Rn(t,lt.solid,i),this.m.frustumCulled=!1,this.m.castShadow=r,this.m.receiveShadow=!0;for(let o=0;o<i;o++)this.m.setColorAt(o,Pa.set("#fff"));this.m.count=0,e.add(this.m),this.n=0,this.fresh=!1}put(e,t,i,s,r,o){this.h.add([e,t,i,s,r,o],e,i,e,i),this.n++,this.fresh=!0}update(e,t){let i=[];for(let r of this.h.near(e,t,this.R)){let o=(r[0]-e)**2+(r[2]-t)**2;o<this.R*this.R&&i.push([o,r])}i.sort((r,o)=>r[0]-o[0]);let s=Math.min(this.max,i.length);for(let r=0;r<s;r++){let o=i[r][1];this.m.setMatrixAt(r,V(o[0],o[1],o[2],0,o[3],0,o[4])),this.m.setColorAt(r,Pa.set(o[5]||"#fff"))}this.m.count=s,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}},cd=[];db=["#b8283a","#e08a1e","#2f7fb5","#2f8a5b","#8a3f86","#e6c33a","#d65a86","#1f4f8a","#f0ece0","#7a2f2a","#35a3a0"],pb=["#f2efe8","#c23a30","#2f6aa8","#e2b53c","#3c8a5a","#2c2c30","#f2efe8","#9ac0d8"],og=new Qn(16);mb=(n,e,t)=>{for(let i of La(n,e,t+.3)){let s=n-i.x,r=e-i.z;if(i.r){if(s*s+r*r<(t+i.r)**2)return!1}else{let o=Math.cos(i.a),a=Math.sin(i.a);if(Math.abs(s*o-r*a)<i.hx+t&&Math.abs(s*a+r*o)<i.hz+t)return!1}}return!0},nd=(n,e,t,i=2)=>{for(let s of br.near(e,t,8)){if(s.r===n&&i>1||s.c>2)continue;let r=Ae(((e-s.ax)*s.dx+(t-s.az)*s.dz)/s.l2,0,1);if(Math.hypot(s.ax+s.dx*r-e,s.az+s.dz*r-t)<s.w/2+i)return!1}return!0},j0=(n,e)=>{for(let t of br.near(n,e,1)){if(t.c>1)continue;let i=Ae(((n-t.ax)*t.dx+(e-t.az)*t.dz)/t.l2,0,1),s=t.ax+t.dx*i-n,r=t.az+t.dz*i-e,o=t.w/2+.05;if(s*s+r*r<o*o)return!1}return!0},gb=[["puce",26],["mina",13],["doyen",14],["ravi",13],["safari",10],["mbeba",10],["kapu",8],["tigri",6]],xb=n=>{let e=n()*100;for(let[t,i]of gb)if((e-=i)<=0)return t;return"puce"},vb=["#f2f2ee","#f2f2ee","#eceae2","#d8d8d4","#c2c6c8","#b9bec2","#9a9fa3","#3a3d40","#1f2224","#8f2f2a","#a83a2c","#2d4b73","#4f7d86","#c9b48a","#2f5a3c"],ag=n=>new Ke(Wt(n,vb)),ld=class{constructor(e){this.h=new Qn(64),this.p=[],this.m={};for(let t in Po){let i=(s,r)=>{let o=new Rn(s,lt.solid,r);return o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,o.setColorAt(0,Pa.set("#fff")),o.count=0,e.add(o),o};this.m[t]=[i(Gs(t),9),i(Gs(t,{loin:!0}),44)]}}garer(e,t,i,s,r){let o=Po[e],a={n:e,x:t,z:i,a:s,col:r,hx:o.w/2,hz:o.L/2,L:o.L/2-.75,w:o.w/2-.12};this.h.add(a,t,i,t,i),qs(a)}proches(e,t){let i=[];for(let s of this.h.near(e,t,190)){let r=(s.x-e)**2+(s.z-t)**2;r<36100&&i.push([r,s])}i.sort((s,r)=>s[0]-r[0]),this.p=i.slice(0,80).map(s=>{let r=s[1];return r.mt||(r.mt=Vl(r.x,r.z,r.a,.1,r.L,r.w).clone()),r})}trace(e,t,i){let s=this.m;for(let o in s)s[o][0].count=s[o][1].count=0;let r=(o,a,c,u)=>{let[h,l]=s[o];u<1156&&h.count<h.instanceMatrix.count&&(l=h),!(l.count>=l.instanceMatrix.count)&&(l.setMatrixAt(l.count,a),l.setColorAt(l.count++,c))};for(let o of i)o.R&&r(o.n,Vl(o.x,o.z,o.a,.14,o.L,o.w),o.col,(o.x-e)**2+(o.z-t)**2);for(let o of this.p)r(o.n,o.mt,o.col,(o.x-e)**2+(o.z-t)**2);for(let o in s)for(let a of s[o])a.count&&(a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0)}};K0=1e9,Q0=1e9;yb=["puce","safari","puce","mina","doyen","ravi","safari","puce","mbeba","kapu","puce","safari","mina","doyen","ravi","puce","safari","tigri","mbeba","puce","mina","safari","doyen","kapu","ravi"],Gl=class{constructor(e){this.r=Zt(17),this.cars=[],this.ppl=[];let t=(i,s)=>{let r=new Rn(i,lt.gens,s);return r.frustumCulled=!1,r.castShadow=r.receiveShadow=!0,r.customDepthMaterial=lt.gensOmbre,i.setAttribute("iW",r.pas=new Di(new Float32Array(s*2),2)),e.add(r),r};this.mp=[t($m(),14),t(Ym(),18),t(Jm(),18),t(jm(),6)],yb.forEach((i,s)=>{let r=Po[i];this.cars.push({car:!0,n:i,i:s,col:ag(this.r),hx:r.w/2,hz:r.L/2,L:r.L/2-.75,w:r.w/2-.12,x:1e6,z:1e6})}),this.mp.forEach((i,s)=>{for(let r=0;r<i.count;r++)this.ppl.push({m:i,i:r,t:s,k:this.r()*.4,x:1e6,z:1e6}),i.setColorAt(r,Pa.set(s===0?Wt(this.r,["#f6f3ea","#f6f3ea","#e2dccb","#cdd6d8"]):Wt(this.r,s===1?pb:db)))})}spawn(e,t,i,s,r){let o=this.cand(t,i,s);if(e.R=null,!!o.length)for(let a=0;a<10;a++){let c=o[this.r()*o.length|0];if(e.car?c.c>1:c.c>1&&this.r()<.55)continue;let u=Math.hypot(c.ax-t,c.az-i);if(u>s||u<(r?e.car?26:5:e.car?90:55))continue;let h=c.r,l=this.r()<.5?1:-1;if(!e.car){e.off=this.r(),e.stand=this.r()<.2,e.R=h,e.s=Ae(h.cum[c.i]+this.r()*8,0,h.len),e.dir=this.r()<.5?1:-1,e.side=l;let f=this.voie(e);if(f===null&&(e.side=-l,f=this.voie(e)),f===null){if(h.c<2){e.R=null;continue}f=Math.max(.3,h.w/2-.3)}e.d=f,e.lat=e.side*f,e.top=.85+this.r()*.6,e.ph=this.r()*7,e.pas=e.ph,e.tr=0,e.fu=null,On(h,e.s,qt),e.x=qt.x+qt.dz*e.lat,e.z=qt.z-qt.dx*e.lat,e.a=Math.atan2(qt.dx*e.dir,qt.dz*e.dir),e.vit=0;return}e.R=h,e.s=h.cum[c.i],e.dir=l,e.v=0,e.top=5.5+this.r()*4,e.x=1e6,e.att=e.ev=0;return}}cand(e,t,i){this.ccs=this.ccs||{};let s=this.ccs[i];if(s&&Math.hypot(e-s.x,t-s.z)<30)return s.l;let r=[...br.near(e,t,i)];return this.ccs[i]={x:e,z:t,l:r},r}voie(e){let t=e.R,i=t.w/2,s=i+(t.c===0||t.c===1?.5:.35)+e.off*.55+(e.stand?.35:0);for(let r of[s,s+.7,i+.4,s+1.5,i+2.3,i+.15,i+3.4,i+4.8]){let o=!0;for(let a of[0,1.3]){On(t,Ae(e.s+a*e.dir,0,t.len),qt);let c=qt.x+qt.dz*e.side*r,u=qt.z-qt.dx*e.side*r;if(!j0(c,u)||!Io(c,u,.3)||!mb(c,u,.3)){o=!1;break}}if(o)return r}return null}passant(e,t,i,s,r,o){if((!e.R||Math.hypot(e.x-i,e.z-s)>130)&&(e.R||o||this.r()<.05)&&this.spawn(e,i,s,120,o),!e.R){e.m.setMatrixAt(e.i,cb),e.x=1e6,e.z=1e6;return}let a=e.R.w/2;if((e.k-=t)<=0){e.k=.35+this.r()*.1;let g=this.voie(e);if(g!==null)e.d=g;else if(e.R.c<2&&!e.tr&&!e.stand){e.side*=-1;let _=this.voie(e);_!==null?(e.d=_,e.tr=1):(e.side*=-1,e.d=j0(e.x,e.z)?e.d:a+.1)}else e.R.c<2?e.d=Math.max(e.d,a+.1):e.d=Math.max(.3,a-.25);if(!e.tr&&!e.stand&&e.R.c<2&&this.r()<.004){let _=Math.hypot(e.x-r.x,e.z-r.z)>11||Math.abs(r.v)<1;for(let y of this.cars)y.R&&Math.abs(y.x-e.x)<20&&Math.abs(y.z-e.z)<20&&(_=!1);if(_){e.side*=-1;let y=this.voie(e);y!==null?(e.d=y,e.tr=1):e.side*=-1}}}let c=e.side*e.d,u=c-e.lat;if(e.tr&&Math.abs(e.lat)>a&&e.lat*e.side>0&&(e.tr=0),e.lat+=Ae(u,-(e.tr?1.45:.85)*t,(e.tr?1.45:.85)*t),(!e.stand||e.tr)&&(e.s+=e.top*e.dir*t*(e.tr?.12:Math.abs(u)>.4?.6:1)),e.s<=0||e.s>=e.R.len){let g=e.s<=0?0:e.R.p.length/2-1,_=(Mr.get(To(e.R.p[g*2],e.R.p[g*2+1]))||[]).filter(([y])=>y!==e.R&&y.len>4);if(_.length){let[y,v]=Wt(this.r,_);e.R=y,e.s=Ae(y.cum[v],.02,y.len-.02),e.dir=v===0?1:v===y.p.length/2-1?-1:this.r()<.5?1:-1,On(y,e.s,qt);let b=(e.x-qt.x)*qt.dz-(e.z-qt.z)*qt.dx;e.side=b<0?-1:1,e.d=y.w/2+.5,e.lat=Ae(b,-e.d-2,e.d+2),e.tr=0,e.k=0}else e.dir*=-1,e.s=Ae(e.s,.02,e.R.len-.02)}On(e.R,e.s,qt);let h=qt.x+qt.dz*e.lat-e.x,l=qt.z-qt.dx*e.lat-e.z;e.fuite>0&&(e.fuite-=t,e.fu&&Io(e.x+e.fu[0]*.5,e.z+e.fu[1]*.5,.3)&&(h=e.fu[0]*9,l=e.fu[1]*9));let f=Math.hypot(h,l),d=Math.min(f,(e.fuite>0?2.3:e.top*1.9)*t),p=f>1e-5?d/f:0;e.x+=h*p,e.z+=l*p;let x=d/t;e.vit+=(x-e.vit)*Math.min(1,t*6);let m=e.vit>.25&&f>1e-4?Math.atan2(h,l):e.stand?Math.atan2(-qt.dz*e.side,qt.dx*e.side):e.a;e.a+=Math.atan2(Math.sin(m-e.a),Math.cos(m-e.a))*Math.min(1,t*5),e.pas+=d*4.4,e.m.pas.setXY(e.i,e.pas%6.2832,e.vit<.15?0:Ae(e.vit*.42,.18,.62)),e.m.setMatrixAt(e.i,V(e.x,De(e.x,e.z)+(Math.abs(e.lat)<a?.16:.08)-(e.vit>.15?Math.abs(Math.sin(e.pas))*.018:0),e.z,0,e.a,0,(e.t===0?1.03:e.t===1?1:.97)*(.94+e.ph%1*.1)))}update(e,t,i,s,r,o){let a=qt;for(let c of this.cars){if((!c.R||Math.hypot(c.x-t,c.z-i)>260&&c.x<1e5)&&(c.R||o||this.r()<.03)&&this.spawn(c,t,i,240,o),!c.R){c.x=1e6,c.z=1e6;continue}let u=c.top*(c.R.c===0?1.25:.8);On(c.R,c.s,a);let h=a.dx*c.dir,l=a.dz*c.dir,f=(_,y,v,b=1.7)=>{let M=_-c.x,R=y-c.z,D=M*h+R*l,T=Math.abs(M*l-R*h);D>0&&D<v&&T<b&&(u=Math.min(u,Math.max(0,(D-c.hz-2.1)*1.1)))};if(c.x<1e5){let _=u;f(r.x,r.z,14),c.att=u<_&&c.v<.6?(c.att||0)+e:Math.max(0,(c.att||0)-e*.35),c.ev=(c.ev||0)+Ae((c.att>2?2.3:0)-(c.ev||0),-e*.9,e*1.1),c.ev>.6&&u<1&&(u=1);for(let y of this.cars)y!==c&&y.R&&Math.abs(y.x-c.x)<14&&Math.abs(y.z-c.z)<14&&(Math.cos(y.a-c.a)>.2||y.i<c.i&&Math.cos(y.a-c.a)>-.7)&&f(y.x,y.z,12);for(let y of this.ppl)y.R&&(y.tr||Math.abs(y.lat)<y.R.w/2-.35)&&Math.abs(y.x-c.x)<13&&Math.abs(y.z-c.z)<13&&f(y.x,y.z,12,y.tr?2.1:1.15)}if(c.v+=Ae(u-c.v,-9*e,2.6*e),c.s+=c.v*c.dir*e,c.s<=0||c.s>=c.R.len){let _=c.s<=0?0:c.R.p.length/2-1,y=(Mr.get(To(c.R.p[_*2],c.R.p[_*2+1]))||[]).filter(([v,b])=>v!==c.R&&v.c<2);if(y.length){let[v,b]=Wt(this.r,y);c.R=v,c.s=v.cum[b],c.dir=b===0?1:b===v.p.length/2-1?-1:this.r()<.5?1:-1}else c.dir*=-1,c.s=Ae(c.s,.01,c.R.len-.01)}On(c.R,c.s,a);let d=Ae(c.R.w*.25,1.05,1.9)+(c.ev||0);c.ev>0&&Ht(a.x-a.dz*c.dir*(d+1),a.z+a.dx*c.dir*(d+1))&1&&(d-=c.ev);let p=a.x-a.dz*c.dir*d,x=a.z+a.dx*c.dir*d,m=Math.atan2(a.dx*c.dir,a.dz*c.dir);(c.x>1e5||Math.hypot(p-c.x,x-c.z)>14)&&(c.x=p,c.z=x,c.a=m);let g=1-Math.exp(-5*e);c.x+=(p-c.x)*g,c.z+=(x-c.z)*g,c.a+=Math.atan2(Math.sin(m-c.a),Math.cos(m-c.a))*g}kl.trace(t,i,this.cars);for(let c of this.ppl)this.passant(c,e,t,i,r,o);for(let c of this.mp)c.instanceMatrix.needsUpdate=!0,c.pas.needsUpdate=!0}},qt={}});function _b(){try{let n=JSON.parse(localStorage.getItem(fg));if(n&&n.v===hg&&Array.isArray(n.panier)){let e={...Na(),...n,stats:{...Na().stats,...n.stats},permis:{...Na().permis,...n.permis}};(!Array.isArray(e.vehicules)||!e.vehicules.includes("velo"))&&(e.vehicules=["velo"]),e.argent=Ys(e.argent);for(let t of e.entreprises)if(t.caisse!==void 0&&(t.caisse=Ys(t.caisse)),t.prix)for(let i in t.prix)t.prix[i]=Math.max(Cr,Ys(t.prix[i]));return e}}catch{}return Na()}function Ua(){if(No){No=!1;try{localStorage.setItem(fg,JSON.stringify(Fe))}catch{}}}function Mb(){let n=new Date;return n.getFullYear()*1e3+Math.floor((n-new Date(n.getFullYear(),0,1))/864e5)}function Wl(n){let e=Pn[n];if(!e||e.perdu)return 0;let t=Mb()*31+[...n].reduce((s,r)=>s*33+r.charCodeAt(0)|0,7),i=Zt(t)();return Math.max(Cr,Ys(e.p*(.85+i*.3)))}function bb(){let n={},e=()=>new nt,t=(o,a,c,u=8)=>new Yt(o,a,c,u),i=(o,a,c)=>new vt(o,a,c),s=(o,a=8,c=6)=>new zn(o,a,c),r=e();r.add(t(.045,.045,.24),"#a9d8ea",V(0,.045,0,0,0,Math.PI/2)),r.add(t(.018,.018,.04),"#1e5fd0",V(.14,.045,0,0,0,Math.PI/2)),n.bouteille=r,r=e(),r.add(t(.033,.033,.12,10),"#c8302c",V(0,.033,0,0,0,Math.PI/2)),r.add(t(.034,.034,.012,10),"#d9d9d9",V(.06,.033,0,0,0,Math.PI/2)),n.canette=r,r=e(),r.add(i(.5,.06,.62),"#b98b55",V(0,.03,0)),r.add(i(.48,.01,.02),"#8d6637",V(0,.062,0)),n.carton=r,r=e(),r.add(t(.04,.04,.22),"#2f6b3a",V(0,.04,0,0,0,Math.PI/2)),r.add(t(.016,.022,.07),"#2f6b3a",V(.14,.04,0,0,0,Math.PI/2)),n.verre=r,r=e(),r.add(i(.55,.04,.8),"#ece4cc",V(0,.02,0,0,.3,0)),r.add(i(.3,.005,.2),"#c0392b",V(0,.043,0,0,.3,0)),n.sac=r,r=e(),r.add(i(.62,.05,.34),"#7a4a2a",V(0,.08,0,.1,0,.08)),r.add(t(.02,.02,.9,5),"#5d3a22",V(.05,.04,.1,0,.6,Math.PI/2)),r.add(i(.25,.2,.03),"#8a5532",V(-.2,.1,-.1,.2,.4,0)),n.ferraille=r,r=e(),r.add(new nn(.3,.1,8,18),"#1f1f1f",V(0,.1,0,Math.PI/2)),n.pneu=r,r=e();for(let o=0;o<4;o++)r.add(t(.025,.03,.9,5),"#7a5a3a",V(0,.03+o%2*.04,-.1+o*.07,0,.2*o,Math.PI/2));n.bois=r,r=e(),r.add(s(.06),"#e3a22c",V(0,.06,0,0,0,0,[1,.85,1.3])),r.add(s(.03),"#6e9a2c",V(0,.09,.05)),n.mangue=r,r=e(),r.add(s(.11,10,8),"#6e5232",V(0,.1,0,0,0,0,[1,.9,1.1])),n.coco=r,r=e(),r.add(i(.11,.025,.09),"#4a2e1a",V(0,.013,0)),n.portefeuille=r,r=e(),r.add(i(.075,.012,.15),"#151515",V(0,.006,0)),r.add(i(.065,.002,.13),"#27445a",V(0,.013,0)),n.telephone=r;for(let o in n)n[o]=n[o].geo();return n}function dg(n){let{scene:e,S:t,keys:i,toast:s,places:r}=n,o=null,a=()=>o?o.sac():12,c=bb(),u={},h=[],l=0,f=null,d=null,p=null,x=!1,m=0;for(let F in Pn){let J=new Rn(c[F],lt.solid,24);J.count=0,J.castShadow=!1,J.receiveShadow=!0,J.frustumCulled=!1,e.add(J),u[F]=J}let g=new Rn(new Yc(.11,0),new jn({color:"#f3c659"}),40);g.count=0,g.frustumCulled=!1,e.add(g);let _=r.find(F=>/Volo/.test(F.n)),y=de.pois.filter(F=>F[0]==="q"&&F[1]!=="Moroni"),v=Object.keys(Pn),b=v.reduce((F,J)=>F+Pn[J].w,0),M=Math.random,R=()=>{let F=M()*b;for(let J of v)if(F-=Pn[J].w,F<=0)return J;return"bouteille"};function D(F){for(let J=0;J<6;J++){let ce=M()*6.283,fe=F?18+M()*150:90+M()*90,oe=t.x+Math.cos(ce)*fe,A=t.z+Math.sin(ce)*fe,w=cn(oe,A,30,2);if(!w)continue;let te=M()<.5?1:-1,re=Math.hypot(w.s.dx,w.s.dz)||1,me=w.s.dz/re,ne=-w.s.dx/re,xe=w.s.w/2+.4+M()*.9,_e=w.x+me*xe*te,Se=w.z+ne*xe*te;if(Ht(_e,Se)&1||Ht(_e+.6,Se)&1||Ht(_e,Se+.6)&1)continue;let Be=De(_e,Se);if(Be<.8||h.some(ze=>Math.abs(ze.x-_e)<4&&Math.abs(ze.z-Se)<4))continue;let be=R(),Ce={t:be,x:_e,y:Be,z:Se,ry:M()*6.28};if(Pn[be].perdu){let ze=y.length?y[M()*y.length|0]:null;Ce.owner={nom:ug[M()*ug.length|0],q:ze?ze[1]:"Moroni",x:ze?ze[2]:_.x,z:ze?ze[3]:_.z}}h.push(Ce);return}}let T=new tt,E=new tn,I=new W,H=new W(1,1,1),Y=new on;function Z(F){let J={};for(let fe in u)J[fe]=0;let ce=0;for(let fe of h){let oe=Math.hypot(fe.x-t.x,fe.z-t.z);if(oe>120)continue;let A=u[fe.t];J[fe.t]>=24||(T.compose(I.set(fe.x,fe.y,fe.z),E.setFromEuler(Y.set(0,fe.ry,0)),H.set(1,1,1)),A.setMatrixAt(J[fe.t]++,T),oe<45&&ce<40&&(T.compose(I.set(fe.x,fe.y+.85+Math.sin(F*2.4+fe.x)*.08,fe.z),E.setFromEuler(Y.set(0,F*1.6,0)),H.set(1,1.4,1)),g.setMatrixAt(ce++,T)))}for(let fe in u)u[fe].count=J[fe],u[fe].instanceMatrix.needsUpdate=!0;g.count=ce,g.instanceMatrix.needsUpdate=!0}let z=Uo("#eco"),U=Uo("#act"),X=Uo("#guide");function B(){z.innerHTML="",z.append(wt("span",{className:"eco-a",textContent:kn(Fe.argent)}),wt("span",{className:"eco-b",textContent:"Bien "+Fe.bien}),ln(`Panier ${Fe.panier.length}/${a()}`,()=>G("panier"),"eco-p")),z.classList.toggle("neuf",!Fe.stats.ramasses&&!Fe.argent&&!Fe.courses),o&&z.append(ln("Travail",()=>o.courses(),"eco-t"));let F=["Ramasse des objets au bord des rues : ralentis pr\xE8s d\u2019un rep\xE8re dor\xE9, puis "+(matchMedia("(pointer:coarse)").matches?"touche le bouton jaune.":"touche E."),"Va au march\xE9 Volo-Volo (il est sur la carte).","Vends ton panier au march\xE9.",`Ouvre ton \xE9tal au march\xE9 : il faut ${kn(Xs.argent)} et ${Xs.bien} de Bien.`,"Fais une livraison : bouton \xAB Travail \xBB, en haut.","Passe le permis et ach\xE8te une moto au garage (voir la carte).","Ach\xE8te une voiture : il faut le permis voiture et un bon budget."];Fe.guide<F.length&&!Fe.guideOff&&z.append(ln(`\xC9tape ${Fe.guide+1}/${F.length}`,()=>{O=X.hidden?1e9:0,N()},"eco-e")),X.innerHTML="",Fe.guide<F.length&&X.append(wt("b",{textContent:`\xC9tape ${Fe.guide+1} sur ${F.length}`})," ",F[Fe.guide]," ",ln("Fermer",()=>{O=0,N()}),ln("Ne plus afficher",()=>{Fe.guideOff=!0,O=0,Hn(),B(),s("\xC9tapes masqu\xE9es","Tu peux les remettre depuis ton panier.")})),N()}let O=0,S=0,N=()=>{X.hidden=!(O>0)||Fe.guideOff||Fe.guide>6},P=F=>{let J=Fe.guide;if(J!==F)return;let ce=Fe;do J++;while(J<7&&[()=>ce.stats.ramasses,()=>0,()=>ce.stats.vendus,()=>Do(),()=>ce.courses,()=>ce.vehicules.includes("moto"),()=>ce.vehicules.includes("puce")][J]());Fe.guide=J,Hn(),F===3&&s("Bravo !","Ton \xE9tal est ouvert. Reviens encaisser tes ventes."),O=J<7?7:0,B()};function ee(F){if(Fe.panier.length>=a()){s("Panier plein","Va vendre au march\xE9 Volo-Volo.");return}h.splice(h.indexOf(F),1);let J=Pn[F.t];Fe.panier.push(F.owner?{t:F.t,owner:F.owner}:{t:F.t}),Fe.stats.ramasses++,J.d&&Fe.bien++,Hn(),B(),P(0),F.owner?s(`${J.nom} de ${F.owner.nom}`,`Il ne se vend pas. ${F.owner.nom} habite \xE0 ${F.owner.q} : va le lui rendre (voir la carte).`):s(J.nom+(J.d?" \xB7 +1 Bien":""),J.d?"Dans ton panier. La rue est plus propre.":`Dans ton panier. Prix au march\xE9 : environ ${kn(Wl(F.t))}.`)}function k(F){let J=Fe.panier[F];Fe.panier.splice(F,1),Fe.bien+=8,Fe.stats.rendus++,Hn(),B(),s(`${J.owner.nom} te remercie !`,`Tu as rendu son ${Pn[J.t].nom.toLowerCase()}. +8 Bien.`)}function Q(F,J){let ce=0,fe=0;for(let oe=Fe.panier.length-1;oe>=0&&fe<J;oe--)Fe.panier[oe].t===F&&!Fe.panier[oe].owner&&(Fe.panier.splice(oe,1),ce+=Wl(F),fe++);fe&&(Fe.argent+=ce,Fe.stats.vendus+=fe,Fe.stats.gagne+=ce,Hn(),B(),P(2),q())}function G(F){p=F,x=!0;for(let J in i)i[J]=0;Uo("#ecop").hidden=!1,q()}function $(){p=null,x=!1,Uo("#ecop").hidden=!0,Ua()}let ae=!1;function q(){let F=Uo("#ecop");F.innerHTML="";let J=wt("div",{className:"ecop-in"});F.append(J);let ce=(oe,A)=>{J.append(wt("div",{className:"ecop-h"},wt("h2",{textContent:oe}),ln("Fermer",$,"ecop-x"))),A&&J.append(wt("p",{textContent:A}))},fe=()=>{let oe={};for(let A of Fe.panier)A.owner||(oe[A.t]=(oe[A.t]||0)+1);return oe};if(typeof p=="object"&&p){ce(p.titre),p.f(J,{el:wt,btn:ln,refaire:q});return}if(p==="panier"){ce(`Ton panier (${Fe.panier.length}/${a()})`),Fe.panier.length||J.append(wt("p",{textContent:"Il est vide. Ramasse des objets au bord des rues."}));let oe=fe();for(let A in oe)J.append(wt("div",{className:"ecop-l"},wt("span",{textContent:`${oe[A]} \xD7 ${oe[A]>1?Pn[A].pl:Pn[A].nom}`}),wt("small",{textContent:`environ ${kn(Wl(A))} pi\xE8ce`})));Fe.panier.forEach(A=>{A.owner&&J.append(wt("div",{className:"ecop-l perdu"},wt("span",{textContent:`${Pn[A.t].nom} de ${A.owner.nom}`}),wt("small",{textContent:`\xC0 rendre \xE0 ${A.owner.q}`})))}),J.append(wt("p",{className:"ecop-s",textContent:`Argent : ${kn(Fe.argent)} \xB7 Bien : ${Fe.bien} \xB7 Objets ramass\xE9s : ${Fe.stats.ramasses} \xB7 Objets rendus : ${Fe.stats.rendus}`})),Fe.guideOff&&J.append(ln("R\xE9afficher les \xE9tapes",()=>{Fe.guideOff=!1,Hn(),B(),q()})),ae?J.append(wt("div",{className:"ecop-conf"},wt("p",{textContent:"Tout effacer et recommencer de z\xE9ro ? Ton argent, ton Bien, ton panier, ton \xE9tal et tes v\xE9hicules seront perdus."}),ln("Oui, tout effacer",()=>{Fe=Na(),No=!0,Ua(),ae=!1,$(),le(),B(),n.recommence&&n.recommence(),s("Nouvelle partie","Bonne route !")},"ecop-danger"),ln("Non, je garde ma partie",()=>{ae=!1,q()}))):J.append(ln("Recommencer",()=>{ae=!0,q()},"ecop-reset"));return}if(p==="marche"){ce("March\xE9 Volo-Volo","Les prix changent un peu chaque jour.");let oe=fe(),A=0;Object.keys(oe).length||J.append(wt("p",{textContent:"Tu n\u2019as rien \xE0 vendre. Ramasse des objets au bord des rues."}));for(let te in oe){let re=Wl(te);A+=re*oe[te],J.append(wt("div",{className:"ecop-l"},wt("span",{textContent:`${oe[te]} \xD7 ${oe[te]>1?Pn[te].pl:Pn[te].nom}`}),wt("small",{textContent:`${kn(re)} pi\xE8ce`}),ln("Vendre 1",()=>Q(te,1)),ln("Tout",()=>Q(te,99))))}A&&J.append(ln(`Tout vendre : ${kn(A)}`,()=>{for(let te in oe)Q(te,99)},"ecop-go")),Fe.panier.some(te=>te.owner)&&J.append(wt("p",{className:"ecop-s",textContent:"Les objets perdus ne se vendent pas : rends-les \xE0 leur propri\xE9taire."}));let w=Do();if(w)J.append(ln(`G\xE9rer ton \xE9tal \xAB ${w.nom} \xBB`,()=>{p="etal",q()},"ecop-go"));else{let te=Fe.argent>=Xs.argent&&Fe.bien>=Xs.bien;if(J.append(wt("h3",{textContent:"Ouvrir ton \xE9tal"}),wt("p",{textContent:`Il faut ${kn(Xs.argent)} et ${Xs.bien} de Bien. Tu as ${kn(Fe.argent)} et ${Fe.bien} de Bien.`})),te){let re=wt("input",{type:"text",maxLength:24,placeholder:"Invente un nom pour ton \xE9tal",className:"ecop-in-nom"});J.append(re,wt("small",{textContent:"Invente un nom : pas celui d\u2019un vrai commerce."}),ln(`Acheter l\u2019\xE9tal : ${kn(Xs.argent)}`,()=>{let me=re.value.trim().replace(/\s+/g," ");if(me.length<2){re.focus(),re.placeholder="\xC9cris un nom d\u2019au moins 2 lettres";return}Fe.argent-=Xs.argent,Fe.entreprises.push({type:"etal",nom:me,stock:{},prix:Object.fromEntries(Object.entries(Lo).map(([ne,xe])=>[ne,xe.r])),caisse:0,ventes:0,acc:{}}),Hn(),le(),B(),P(3),p="etal",q()},"ecop-go"))}}return}if(p==="etal"){let oe=Do();ce(`Ton \xE9tal \xAB ${oe.nom} \xBB`,"Ach\xE8te du stock chez le grossiste, fixe tes prix. Un prix juste attire les clients et te donne du Bien ; trop cher, ils partent.");for(let A in Lo){let w=Lo[A],te=oe.stock[A]||0,re=oe.prix[A],me=re/w.r,ne=me<=1.15?["Prix juste","ok"]:me<=1.45?["Un peu cher","moy"]:["Trop cher","ko"];J.append(wt("div",{className:"ecop-l etal"},wt("span",{textContent:`${w.nom} \xB7 stock ${te}`}),wt("small",{className:ne[1],textContent:`${kn(re)} \xB7 ${ne[0]}`}),ln("\u221225",()=>{oe.prix[A]=Math.max(Cr,re-Cr),Hn(),q()}),ln("+25",()=>{oe.prix[A]=re+Cr,Hn(),q()}),ln(`+10 (${kn(w.a*10)})`,()=>{if(Fe.argent<w.a*10){s("Pas assez d\u2019argent",`Il faut ${kn(w.a*10)}.`);return}Fe.argent-=w.a*10,oe.stock[A]=te+10,Hn(),B(),q()})))}J.append(wt("p",{className:"ecop-s",textContent:`Ventes : ${oe.ventes} \xB7 Dans la caisse : ${kn(oe.caisse)}`})),oe.caisse>0&&J.append(ln(`Encaisser ${kn(oe.caisse)}`,()=>{Fe.argent+=oe.caisse,Fe.stats.gagne+=oe.caisse,oe.caisse=0,Hn(),B(),q()},"ecop-go")),J.append(ln("Retour au march\xE9",()=>{p="marche",q()}))}}let se=null;function le(){se&&(e.remove(se),se=null);let F=Do();if(!F||!_||!_.pose)return;let[J,ce,fe]=_.pose,oe=J+Math.cos(fe)*3.4,A=ce-Math.sin(fe)*3.4;Ht(oe,A)&1&&(oe=J-Math.cos(fe)*3.4,A=ce+Math.sin(fe)*3.4);let w=new nt;w.add(new vt(2.4,.08,1.1),"#8a6a48",V(0,.8,0));for(let Be of[-1.1,1.1])for(let be of[-.45,.45])w.add(new vt(.07,.8,.07),"#6b5036",V(Be,.4,be));for(let Be of[-1.2,1.2])w.add(new Yt(.03,.03,2.4,5),"#77706a",V(Be,1.2,-.5));w.add(new vt(2.8,.05,1.9),"#1f7a4d",V(0,2.4,0,.2));let te=["#e3a22c","#f0cf3a","#6e5232","#c7a46a","#e06a3a"];for(let Be=0;Be<12;Be++)w.add(new an(.12,0),te[Be%5],V(-.9+Be%6*.36,.92,-.2+(Be/6|0)*.36));let re=new Rt,me=new je(w.geo(),lt.solid);me.castShadow=!0,re.add(me);let ne=document.createElement("canvas");ne.width=512,ne.height=96;let xe=ne.getContext("2d");xe.fillStyle="#f3c659",xe.fillRect(0,0,512,96),xe.fillStyle="#1c2a30",xe.font='800 46px Figtree,"Segoe UI",sans-serif',xe.textAlign="center",xe.textBaseline="middle",xe.fillText(F.nom,256,50,480);let _e=new ci(ne);_e.colorSpace=_t;let Se=new je(new An(2.4,.45),new jn({map:_e,side:Qt}));Se.position.set(0,2.05,.56),re.add(Se),re.position.set(oe,De(oe,A),A),re.rotation.y=fe+Math.PI,e.add(re),se=re,F.x=oe,F.z=A}le(),document.addEventListener("keydown",F=>{if(!document.querySelector("#priere:not([hidden]),#lieu:not([hidden])")){if(x){F.code==="Escape"&&($(),F.preventDefault()),F.stopPropagation();return}F.code==="KeyE"&&!F.repeat&&t.mode==="ride"&&(F.preventDefault(),F.stopPropagation(),ie())}},!0),U.onclick=()=>ie();function ie(){f&&(f.k==="item"?ee(f.it):f.k==="rendre"?k(f.i):f.k==="plus"?f.faire():G(f.k))}function K(F,J){if(t.mode!=="ride"){U.hidden=!0;return}if(l-=F,l<=0){l=.4;for(let re=h.length-1;re>=0;re--)Math.hypot(h[re].x-t.x,h[re].z-t.z)>240&&h.splice(re,1);for(let re=0;re<3&&h.length<34;re++)D(h.length<12)}Z(J);let ce=Do();if(ce)for(let re in Lo){if(!(ce.stock[re]||0))continue;let ne=ce.prix[re]/Lo[re].r,xe=ne<=1?1+(1-ne)*1.5:Math.exp(-3.4*(ne-1));for(ce.acc[re]=(ce.acc[re]||0)+F/60*1.3*xe;ce.acc[re]>=1&&ce.stock[re]>0;)ce.acc[re]-=1,ce.stock[re]--,ce.caisse+=ce.prix[re],ce.ventes++,ne<=1.15&&(Fe.bienFrac+=.2,Fe.bienFrac>=1&&(Fe.bienFrac-=1,Fe.bien++,B())),Hn();ne>1.6&&Math.random()<F/90&&s("Les clients repartent",`Ton prix est trop \xE9lev\xE9 pour : ${Lo[re].nom.toLowerCase()}.`)}S+=F,!Fe.guide&&!Fe.guideOff&&S>120&&S-F<=120&&(O=8,N()),O>0&&O<1e8&&(O-=F)<=0&&N();let fe=Math.abs(t.v);f=null;let oe="",A=null,w=2.7;for(let re of h){let me=Math.hypot(re.x-t.x,re.z-t.z);me<w&&(w=me,A=re)}let te=o&&o.action(fe);if(te)oe=te.txt,te.faire&&(f={k:"plus",faire:te.faire});else if(A)fe>2.8?oe=`Ralentis pour ramasser : ${Pn[A.t].nom.toLowerCase()}`:(f={k:"item",it:A},oe=`Ramasser : ${Pn[A.t].nom.toLowerCase()}`);else{let re=Fe.panier.findIndex(me=>me.owner&&Math.hypot(me.owner.x-t.x,me.owner.z-t.z)<45);if(re>=0){let me=Fe.panier[re];fe<2.8?(f={k:"rendre",i:re},oe=`Rendre le ${Pn[me.t].nom.toLowerCase()} \xE0 ${me.owner.nom}`):oe=`Ralentis : ${me.owner.nom} est par ici`}else _&&Math.hypot(_.x-t.x,_.z-t.z)<120&&(P(1),fe<2.8?(f={k:"marche"},oe="March\xE9 Volo-Volo : vendre"):oe="Ralentis pour entrer au march\xE9")}U.hidden=!oe,oe&&(U.textContent=oe+(f?" (E)":""),U.classList.toggle("off",!f)),m+=F,m>5&&(m=0,Ua())}return addEventListener("pagehide",()=>{No=!0,Ua()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(No=!0,Ua())}),B(),{...{etat:()=>Fe,kmf:kn,sauver:Hn,majHud:B,etape:P,gagner(F){F=Ys(F),Fe.argent+=F,Fe.stats.gagne+=F,Hn(),B()},bien(F){Fe.bien+=F,Hn(),B()},payer(F){return Fe.argent<F?!1:(Fe.argent-=F,Hn(),B(),!0)},page(F,J){G({titre:F,f:J})},brancher(F){o=F,B()}},update:K,bloque:()=>x,marques:()=>{let F=[];for(let ce of Fe.panier)ce.owner&&F.push({x:ce.owner.x,z:ce.owner.z,n:`${ce.owner.nom} (${Pn[ce.t].nom.toLowerCase()})`,c:"#f3c659"});let J=Do();return J&&J.x!==void 0&&F.push({x:J.x,z:J.z,n:`Ton \xE9tal \xAB ${J.nom} \xBB`,c:"#1f7a4d"}),o?[...F,...o.marques()]:F},fermer:$,items:h,agir:ie,ouvrir:G}}var Pn,Lo,Xs,ug,Cr,Ys,hg,fg,Na,Fe,No,Hn,Do,kn,Uo,wt,ln,ud=pn(()=>{qn();ei();ks();Da();Pn={bouteille:{nom:"Bouteille en plastique",pl:"Bouteilles en plastique",p:25,w:20,d:1},canette:{nom:"Canette",pl:"Canettes",p:25,w:16,d:1},carton:{nom:"Carton",pl:"Cartons",p:50,w:12,d:1},verre:{nom:"Bouteille en verre",pl:"Bouteilles en verre",p:25,w:8,d:1},sac:{nom:"Sac de riz vide",pl:"Sacs de riz vides",p:50,w:6,d:1},ferraille:{nom:"Ferraille",pl:"Ferraille",p:150,w:6,d:1},pneu:{nom:"Vieux pneu",pl:"Vieux pneus",p:200,w:2,d:1},bois:{nom:"Bois sec",pl:"Bois sec",p:50,w:8,d:0},mangue:{nom:"Mangue tomb\xE9e",pl:"Mangues tomb\xE9es",p:75,w:8,d:0},coco:{nom:"Noix de coco",pl:"Noix de coco",p:125,w:6,d:0},portefeuille:{nom:"Portefeuille",pl:"Portefeuilles",p:0,w:.8,perdu:1},telephone:{nom:"T\xE9l\xE9phone",pl:"T\xE9l\xE9phones",p:0,w:.7,perdu:1}},Lo={mangues:{nom:"Mangues",a:50,r:75},bananes:{nom:"Bananes",a:25,r:50},cocos:{nom:"Noix de coco",a:100,r:150},mkatra:{nom:"Mkatra (galettes)",a:50,r:100},jus:{nom:"Jus de fruits",a:100,r:175}},Xs={argent:5e3,bien:25},ug=["Said","Ali","Fatima","Mariama","Ahmed","Zaharia","Mohamed","Anrifa","Ibrahim","Nassur","Echata","Youssouf","Halima","Abdou","Rachida","Moussa","Faouzia","Hamada"],Cr=25,Ys=n=>Math.max(0,Math.round(n/Cr)*Cr),hg=1,fg="mv_eco",Na=()=>({v:hg,argent:0,bien:0,bienFrac:0,panier:[],entreprises:[],guide:0,guideOff:!1,vehicules:["velo"],veh:"velo",permis:{moto:!1,auto:!1},courses:0,stats:{ramasses:0,rendus:0,vendus:0,gagne:0}}),Fe=_b();No=!1,Hn=()=>{No=!0};Do=()=>Fe.entreprises.find(n=>n.type==="etal");kn=n=>Math.round(n).toLocaleString("fr-FR")+" KMF";Uo=n=>document.querySelector(n),wt=(n,e={},...t)=>{let i=Object.assign(document.createElement(n),e);return i.append(...t),i},ln=(n,e,t="")=>{let i=wt("button",{textContent:n,className:t});return i.onclick=e,i}});function pg({S:n,keys:e,entree:t,toast:i,scene:s,traffic:r,makeBike:o,son:a}){let c=(z,U)=>{let X=new Rn(z,lt.solid,1);X.setColorAt(0,new Ke(U)),X.setMatrixAt(0,new tt),X.castShadow=X.receiveShadow=!0,X.frustumCulled=!1;let B=new Rt;return B.add(X),B},u={},h=!1,l=0;try{l=+localStorage.getItem("mv_cabre")||0,h=localStorage.getItem("mv_vue")==="1"}catch{}Object.assign(n,{veh:"velo",wh:0,whv:0,whd:0,chute:0,chocs:0,moteur:0,camA:null});function f(z){if(u[z])return u[z];let U=In[z],X,B;return z==="velo"?(X=o(),B=q0(lt.solid)):z==="moto"?(X=Y0(lt.solid),B=Bl(lt.solid)):(X=$0(lt.solid,z,U.teinte),B=c(Gs(z),U.teinte)),U.type!=="velo"&&X.traverse(O=>{O.isMesh&&(O.receiveShadow=!0)}),X.visible=B.visible=!1,s.add(X,B),u[z]={p:X,e:B}}let d=f("velo");function p(z){In[z]&&(d.p.visible=d.e.visible=!1,n.veh=z,n.v=n.st=n.wh=n.whv=n.roll=0,d=f(z),document.body.dataset.veh=In[z].type)}function x(){h=!h,n.camA=null;try{localStorage.setItem("mv_vue",+h)}catch{}}let m=()=>{d.p.visible=d.e.visible=!1},g=-9,_=(z,U)=>{z<1.6||n.t-g<.7||(g=n.t,n.chocs++,a&&a.choc(Math.min(1,z/9),U))};function y(z,U){let X=0,B=0,O=Math.sin(n.a),S=Math.cos(n.a),N=(P,ee,k,Q)=>{n.x+=P*k,n.z+=ee*k;let G=-(O*P+S*ee)*Math.sign(n.v||1);if(X=Math.max(X,G),B=Math.max(B,G*Math.abs(n.v)),z){let $=P*S-ee*O;n.a+=Ae($*k/Math.abs(z)*Math.sign(z)*.7,-.05,.05)}else if(Q){let $=-ee,ae=P,q=Math.sign($*O+ae*S)||1,se=Math.atan2($*q,ae*q);n.a+=Math.atan2(Math.sin(se-n.a),Math.cos(se-n.a))*.09}};for(let P=0;P<3;P++){let ee=!1,k=()=>n.x+Math.sin(n.a)*z,Q=()=>n.z+Math.cos(n.a)*z;for(let G of Ji.near(k(),Q(),U+2)){let $=k(),ae=Q(),q=G.length,se=1e9,le=0,ie=0;for(let F=0;F<q;F+=2){let J=(F+2)%q,ce=G[J]-G[F],fe=G[J+1]-G[F+1],oe=Ae((($-G[F])*ce+(ae-G[F+1])*fe)/(ce*ce+fe*fe||1),0,1),A=G[F]+ce*oe,w=G[F+1]+fe*oe,te=Math.hypot($-A,ae-w);te<se&&(se=te,le=A,ie=w)}let K=Yi(G,$,ae);if(!K&&se>=U)continue;let C=($-le)/(se||1),pe=(ae-ie)/(se||1);K&&(C=-C,pe=-pe),N(C,pe,K?se+U:U-se,!0),ee=!0}if(!ee)break}for(let P of La(n.x+O*z,n.z+S*z,U+3)){let ee=n.x+O*z-P.x,k=n.z+S*z-P.z;if(P.r){let Q=Math.hypot(ee,k),G=U+P.r-Q;G>0&&N(ee/(Q||1),k/(Q||1),Math.min(G,.14))}else{let Q=Math.cos(P.a),G=Math.sin(P.a),$=ee*Q-k*G,ae=ee*G+k*Q,q=P.hx+U-Math.abs($),se=P.hz+U-Math.abs(ae);if(q>0&&se>0)if(q<se){let le=Math.sign($||1);N(le*Q,-le*G,Math.min(q,.14))}else{let le=Math.sign(ae||1);N(le*G,le*Q,Math.min(se,.14))}}}X>.15&&(_(B,"mur"),n.v*=1-Ae(X,0,.9)*.5)}function v(z,U){let X=Math.sin(n.a),B=Math.cos(n.a),O=In[n.veh].av||0;for(let S of r.cars){if(!S.R)continue;let N=n.x-S.x,P=n.z-S.z;if(N*N+P*P>36)continue;let ee=Math.cos(S.a),k=Math.sin(S.a);for(let Q of O?[O,-O]:[0]){let G=N+X*Q,$=P+B*Q,ae=G*ee-$*k,q=G*k+$*ee,se=S.hx+U-Math.abs(ae),le=S.hz+U-Math.abs(q);if(se<=0||le<=0)continue;let ie,K,C;if(se<le){let J=Math.sign(ae||1);ie=J*ee,K=-J*k,C=se}else{let J=Math.sign(q||1);ie=J*k,K=J*ee,C=le}let pe=Math.min(C,(1.2+Math.abs(n.v)+(S.v||0)*1.4)*z+.004);n.x+=ie*pe,n.z+=K*pe;let F=-(X*ie+B*K)*Math.sign(n.v||1);F>.1&&(_(F*Math.abs(n.v),"auto"),n.v*=1-F*Math.min(1,z*14))}}for(let S of r.ppl){if(!S.R)continue;let N=S.x-n.x,P=S.z-n.z;if(Math.hypot(N,P)>9)continue;let k=N*X+P*B,Q=N*B-P*X;if(k>0&&Math.abs(Q)<U+.55&&k<(O?O+1:0)+.9+Math.abs(n.v)*.25&&n.v>0){{let G=Math.sign(Q||1);S.fuite=.9,S.fu=[B*G,-X*G]}k<O+U+.75&&(n.v*=1-Math.min(1,z*9))}}}function b(z,U,X){let B=(e.KeyC||t.cabre)&&!n.chute&&Math.abs(n.v)>1.6&&n.v>0;if(n.chute>0&&(n.chute=Math.max(0,n.chute-z)),!B&&n.wh<=0){n.wh=n.whv=0;return}let S=-6.4*Math.sin(.92-n.wh);if(B&&(S+=7.6+U*.8),X&&(S-=11),n.whv+=(S-n.whv*3.4)*z,n.wh+=n.whv*z,n.wh>.12&&(n.whd+=n.v*z),n.v-=n.v*.05*z,n.wh>1.3&&!n.chute&&(n.chute=1.1,n.whv=-3.2,n.v*=.35,n.wh=1.28,i("Trop haut !","Appuie par petits coups pour garder l\u2019\xE9quilibre."),n.whd=0,a&&a.choc(.4,"roue")),n.wh<=0){let N=-n.whv;if(n.wh=n.whv=0,a&&N>1&&a.choc(Math.min(.5,N*.1),"roue"),n.whd>5){let P=Math.round(n.whd);if(P>l){l=P;try{localStorage.setItem("mv_cabre",P)}catch{}i(`Cabrage : ${P} m`,"Ton nouveau record !")}else i(`Cabrage : ${P} m`,`Ton record : ${l} m`)}n.whd=0}}function M(z){let U=In[n.veh],X=U.type==="velo",B=e.ArrowUp||e.KeyW?1:0,O=e.ArrowDown||e.KeyS?1:0,S=(e.ArrowRight||e.KeyD?1:0)-(e.ArrowLeft||e.KeyA?1:0),N=t.joy;N&&(B=Ae(-N.dy*1.3+.15,0,1),O=N.dy>.55?1:0,S=Math.sign(N.dx)*Math.max(0,Math.abs(N.dx)-.12)/.88);let P=e.Space||t.frein,ee=e.ShiftLeft||e.ShiftRight,k=Math.abs(n.v);n.st+=(S-n.st)*(1-Math.exp(-z*(S?X?4.5:3.6:8)));let Q=n.road=cn(n.x,n.z,14,4);n.off=!Q||Q.d>Q.s.w/2+1.6;let G=Math.sin(n.a),$=Math.cos(n.a),ae=X||U.type==="moto"?.55:1.2,q=(De(n.x+G*1.4,n.z+$*1.4)-De(n.x-G*1.4,n.z-$*1.4))/2.8,se;if(X){let A=(ee?U.sprint:U.top)*(n.off?.6:1)*Ae(1-q*2.2,.42,1.5);B&&(n.v+=(n.v<A?3.4*B*(1-Math.max(0,n.v)/A)+1*B:0)*z),n.v-=Ae(q,-.25,.25)*3.2*z*(n.v>.4?1:0),n.v-=n.v*(B?.02:.16)*z+(n.off?Math.sign(n.v)*.35*z:0),P||O&&n.v>.2?n.v-=Math.sign(n.v)*Math.min(Math.abs(n.v),9*z):O&&(n.v=Math.max(-1.6,n.v-2.4*z)),!B&&!O&&Math.abs(n.v)<.12&&(n.v=0),n.v=Math.min(n.v,19),b(z,B,P);let w=Math.abs(n.v);se=-n.st*Math.sign(n.v||1)*1.75*Math.min(1,w/2.2+(S&&w<.6?.42:0))/(1+w*.115)*(1-Ae(n.wh,0,1)*.55)}else{let A=U.top*(n.off?U.hors:1)*Ae(1-q*.9,.6,1.12);B&&n.v>-.3&&(n.v+=(n.v<A?U.acc*B*(1-Math.max(0,n.v)/A*.92):-1.5)*z),n.v-=Ae(q,-.3,.3)*2.4*z*(k>.3?1:0),n.v-=n.v*(B?.015:.24)*z,n.off&&n.v>A&&(n.v-=(n.v-A)*1.6*z),P||O&&n.v>.25||B&&n.v<-.3?n.v-=Math.sign(n.v)*Math.min(Math.abs(n.v),U.frein*(R()>.5?.72:1)*z):O&&(n.v=Math.max(-4.5,n.v-3*z)),!B&&!O&&Math.abs(n.v)<.15&&(n.v=0);let w=Math.abs(n.v);se=-n.st*Math.sign(n.v||1)*Math.min(w*Math.tan(U.braq)/U.emp,U.lat/Math.max(w,1)),U.type==="moto"&&S&&w<.6&&(se=-n.st*.7),n.moteur=Ge(n.moteur,Ae(.12+.88*(w%7.5/7.5*.6+w/A*.4)+(B?.08:0),0,1),1-Math.exp(-z*7))}n.a+=se*z;let le=Math.abs(n.v),ie=n.x,K=n.z;n.x+=Math.sin(n.a)*n.v*z,n.z+=Math.cos(n.a)*n.v*z,v(z,U.R),U.av?(y(U.av,U.R),y(-U.av,U.R)):y(0,U.R);let C=26;if((n.x<de.x0+C||n.x>de.x1-C||n.z<de.z0+C||n.z>de.z1-C)&&(n.x=Ae(n.x,de.x0+C,de.x1-C),n.z=Ae(n.z,de.z0+C,de.z1-C),n.v*=.8,i("Fin de la zone","Le reste de Ngazidja viendra plus tard. Fais demi-tour.")),De(n.x,n.z)<.25){let w=De(ie+1.2,K)-De(ie-1.2,K),te=De(ie,K+1.2)-De(ie,K-1.2),re=Math.hypot(w,te)||1;n.x=ie+w/re*.05,n.z=K+te/re*.05,n.v*=1-Math.min(1,z*6),le>1&&i("C\u2019est la mer !",X?"Le v\xE9lo ne flotte pas.":U.type==="moto"?"La moto ne flotte pas.":"La voiture ne flotte pas.")}{let A=Math.hypot(n.x-ie,n.z-K)/z;n.coince=(B||O)&&A<.5?(n.coince||0)+z:0}n.dist+=le*z,n.wheel+=n.v*z/(X?.335:.3),B&&X&&(n.ped+=z*(3+le*.55));let pe=De(n.x+G*ae,n.z+$*ae),F=De(n.x-G*ae,n.z-$*ae),J=n.off?.05:Ae(.17-Math.max(0,Q.d-Q.s.w/2)*.075,.05,.17),ce=(pe+F)/2+J;n.y=Math.abs(n.y-ce)>3?ce:Ge(n.y,ce,1-Math.exp(-z*14)),n.pitch=Ge(n.pitch,Math.atan2(pe-F,ae*2)+(X?0:Ae((le-k)/z*.004,-.035,.03)*Math.sign(n.v||1)),1-Math.exp(-z*7));let fe=U.type==="auto"?Math.atan2(De(n.x+$*.7,n.z-G*.7)-De(n.x-$*.7,n.z+G*.7),1.4):0,oe=X?n.st*Math.min(.24,le*.026):U.type==="moto"?Ae(-se*n.v/9.8,-.62,.62):Ae(se*n.v*.006,-.05,.05)+fe;n.roll=Ge(n.roll,oe,1-Math.exp(-z*6)),!t.regard&&le>1&&(n.lx*=Math.exp(-z*1.5),n.ly*=Math.exp(-z*1.5))}let R=()=>0,D=new on(0,0,0,"YXZ"),T=new W,E=new W,I=new tt,H=new W(0,1,0);function Y(){let z=In[n.veh],U=h?d.e:d.p,X=U.userData,B=Math.sin(n.a),O=Math.cos(n.a);d.p.visible=!h,d.e.visible=h;let S=n.y,N=0;n.wh>0&&(S+=.52*Math.sin(n.wh),N=-.52*(1-Math.cos(n.wh))),U.position.set(n.x+B*N,S-(h?.02:0),n.z+O*N);let P=z.type;U.rotation.set(-n.pitch-n.wh,n.a,n.roll*(P==="velo"?.8:P==="moto"?1:-1),"YXZ"),P==="velo"&&!h?(X.bar.rotation.y=-n.st*.38,X.w.children[0].rotation.set(0,Math.PI/2,0),X.w.rotation.x=n.wheel):h&&P!=="auto"?(X.bar.rotation.y=-n.st*(P==="velo"?.42:.3),X.wf.rotation.x=X.wr.rotation.x=n.wheel,X.pied&&X.pied(n.ped)):P==="moto"?(X.bar.rotation.y=-n.st*.22,X.w.children[0].rotation.set(0,0,0),X.w.rotation.x=n.wheel,X.aig.rotation.set(-.95,0,0),X.aig.rotateY(2.2-Math.abs(n.v)/z.top*4.4)):P==="auto"&&!h&&(X.volant.rotation.z=n.st*1.5,X.aig.rotation.set(-.35,0,2.1-Math.abs(n.v)/z.top*4.2))}function Z(z,U,X){let B=In[n.veh],O=Math.sin(n.a),S=Math.cos(n.a),N=Math.abs(n.v);if(h&&!X){let[$,ae]=B.cam||[3.5,1.7];(n.camA===null||n.camA===void 0)&&(n.camA=n.a),n.camA+=Math.atan2(Math.sin(n.a-n.camA),Math.cos(n.a-n.camA))*.09;let q=n.camA+n.lx,se=n.x,le=n.z,ie=n.y+(B.type==="auto"?1.1:1.25),K=$*(1+N*.012),C=ae-1.2-n.ly*$*.8;for(let J=.6;J<=K;J+=.35){let ce=se-Math.sin(q)*J,fe=le-Math.cos(q)*J,oe=!1;for(let A of Ji.near(ce,fe,1))if(Yi(A,ce,fe)){oe=!0;break}if(oe){K=Math.max(.9,J-.5);break}}n.camD=n.camD===void 0||K<n.camD?K:Ge(n.camD,K,.06),K=n.camD;let pe=Ae(1-K/$,0,1);z.set(se-Math.sin(q)*K,ie+C*K/$+.25+pe*$*.75,le-Math.cos(q)*K);let F=De(z.x,z.z)+.45;z.y<F&&(z.y=F),T.set(se+Math.sin(q)*1.5,ie-.05,le+Math.cos(q)*1.5),I.lookAt(z,T,H),U.setFromRotationMatrix(I);return}if(B.type==="auto"){let $=d.p.userData.oeil||[.36,1.2,.1],ae=n.off?Math.sin(n.dist*4)*.008*Math.min(1,N/5):0;z.set(n.x+S*$[0]+O*$[2],n.y+$[1]+ae+$[0]*Math.sin(-n.roll)*-1,n.z-O*$[0]+S*$[2]),D.set(n.pitch*.9-.07+n.ly*.8,n.a+Math.PI+n.lx,n.roll*.8),U.setFromEuler(D);return}let P=B.type==="velo"?Math.sin(n.ped*2)*.008*Ae(n.v/5,0,1):Math.sin(n.t*70)*8e-4,ee=n.off?Math.sin(n.dist*7)*.006:0,k=1.63+(B.type==="moto"?-.08:0)+P+ee,Q=-.12;if(n.wh>0){let $=n.wh,ae=k,q=Q+.52;k=ae*Math.cos($)+q*Math.sin($),Q=q*Math.cos($)-ae*Math.sin($)-.52}z.set(n.x+O*Q,n.y+k,n.z+S*Q);let G=B.type==="moto"?n.roll*.18:0;z.x-=S*G,z.z+=O*G,D.set(n.pitch*.8-(B.type==="moto"?.13:.17)+n.ly+n.wh*.55,n.a+Math.PI+n.lx,-n.roll*(B.type==="moto"?.62:.75)+(B.type==="velo"?Math.sin(n.ped)*.004:0)),U.setFromEuler(D)}return document.body.dataset.veh="velo",{ride:M,poser:Y,camera:Z,changer:p,cacher:m,vue:x,modele:f,get ext(){return h},set ext(z){z!==h&&x()},meshes:()=>[d.p,d.e],mouille(z){R=z},get record(){return l}}}var In,hd=pn(()=>{qn();ei();ks();Da();Ol();In={velo:{nom:"V\xE9lo",type:"velo",top:9.5,sprint:15,R:.42},moto:{nom:"Moto 125",type:"moto",top:22,acc:6.2,emp:1.28,braq:.5,lat:6.8,frein:10.5,hors:.6,R:.48,cam:[3.9,1.75]},puce:{nom:"Petite citadine",type:"auto",top:25,acc:4.6,emp:2.45,braq:.56,lat:6.4,frein:10,hors:.45,R:.84,av:1,cam:[6,2.5],teinte:"#c9ccd0"},ravi:{nom:"Petit 4x4",type:"auto",top:27,acc:5.2,emp:2.47,braq:.56,lat:6,frein:10,hors:.82,R:.88,av:1.15,cam:[6.6,2.8],teinte:"#2f6f7e"}}});function xg({scene:n,aller:e,S:t,eco:i,places:s,toast:r,conduite:o,son:a,keys:c,secours:u}){let h=0,l=()=>i.etat(),f=Math.random,d=s.find(q=>/Volo/.test(q.n)),p=i.kmf,x=null,m=null,g=0,_=null;{let q=null,se=1e9;for(let le of ji)if(!(le.c>1||le.len<20))for(let ie=8;ie<le.len-8;ie+=9){let K=On(le,ie),C=Math.hypot(K.x-d.x,K.z-d.z);if(!(C<150||C>520))for(let pe of[1,-1]){let F=K.dz*pe,J=-K.dx*pe,ce=le.w/2+5.2,fe=K.x+F*ce,oe=K.z+J*ce,A=Math.abs(C-210)+Math.abs(De(fe,oe)-De(K.x,K.z))*40;if(A>=se)continue;let w=!0;for(let re of[-5,-2.5,0,2.5,5])for(let me of[-3.2,0,3.2])(!Io(fe+K.dx*re+F*me,oe+K.dz*re+J*me,.7)||Ht(fe+K.dx*re+F*me,oe+K.dz*re+J*me)&1)&&(w=!1);cn(fe,oe,5,3)&&(w=!1),w&&(se=A,q={x:fe,z:oe,a:Math.atan2(-F,-J),px:K.x+F*(le.w/2-1.2),pz:K.z+J*(le.w/2-1.2),pa:Math.atan2(K.dx,K.dz)})}}if(x=q,x){let le=Math.max(De(x.x,x.z),De(x.px,x.pz)-.2),ie=new nt,K=(w,te,re,me,ne)=>ie.add(new vt(w,te,re),me,ne);K(10.4,.5,6.4,"#a8a196",V(0,-.17,0));for(let w of[-5,5])for(let te of[-2.9,2.9])K(.16,3.2,.16,"#5b6166",V(w,1.6,te));K(10.2,2.7,.12,"#c9b48f",V(0,1.4,-2.95)),K(10.8,.07,6.8,"#8c9396",V(0,3.3,0,.07));for(let w=-9;w<=9;w++)K(.05,.05,6.8,"#787f83",V(w*.58,3.35,0,.07));K(2.4,.9,.6,"#7a5a3a",V(-3.4,.5,-2.3));for(let w=0;w<4;w++)ie.add(new nn(.26,.09,7,16),"#1c1c1d",V(4.4,.18+w*.18,-2.2,Math.PI/2));K(.5,.7,.4,"#b3221d",V(-1.6,.4,-2.4));let C=new Rt,pe=new je(ie.geo(),lt.solid);pe.castShadow=pe.receiveShadow=!0,C.add(pe);let F=Bl(lt.solid,!1);F.position.set(-1.4,.1,.6),F.rotation.y=.5,C.add(F);let J=new Rn(Gs("puce"),lt.solid,1);J.setMatrixAt(0,V(2.3,.09,.2,0,-.25,0)),J.setColorAt(0,new Ke("#d8712a")),J.castShadow=J.receiveShadow=!0,J.frustumCulled=!1,C.add(J);let ce=document.createElement("canvas");ce.width=1024,ce.height=160;let fe=ce.getContext("2d");fe.fillStyle="#1f5a7a",fe.fillRect(0,0,1024,160),fe.fillStyle="#fbf7ec",fe.font='800 92px Figtree,"Segoe UI",sans-serif',fe.textAlign="center",fe.textBaseline="middle",fe.fillText("GARAGE \xB7 PERMIS",512,84);let oe=new ci(ce);oe.colorSpace=_t,oe.anisotropy=4;let A=new je(new An(6.4,1),new yi({map:oe,side:Qt}));A.position.set(0,3.75,3.35),C.add(A),C.position.set(x.x,le,x.z),C.rotation.y=x.a,n.add(C),qs({x:x.x,z:x.z,a:x.a,hx:5.2,hz:3.1}),x.pose=[x.px,x.pz,x.pa]}}let y=(()=>{try{let q=new URLSearchParams(location.search).get("concepteur");return q!==null&&localStorage.setItem("mv_concepteur",q==="0"?"0":"1"),localStorage.getItem("mv_concepteur")==="1"}catch{return!1}})(),v=null;if(y){let le=Math.PI/2,ie=new Rt,K=new nt,C=(fe,oe,A,w,te)=>K.add(new vt(fe,oe,A),w,te),pe=(fe,oe)=>De(fe,oe);for(let[fe,oe,A,w,te]of[[-366-5.2,249-.4,0,"#2f6f8f","#285f7b"],[-366-.6,249+3.6,Math.PI/2,"#a4452c","#8d3a25"]]){let re=pe(fe,oe)+1.3,me=(ne,xe,_e)=>V(fe,re,oe,0,A,0).multiply(V(ne,xe,_e));C(2.44,2.6,6.06,w,me(0,0,0));for(let ne=-9;ne<=9;ne++)for(let xe of[-1,1])C(.05,2.3,.14,te,me(xe*1.235,0,ne*.31));for(let ne of[-1,1])C(.05,2.4,.05,"#d9d9d2",me(ne*.25,0,3.06));qs({x:fe,z:oe,a:A,hx:1.25,hz:3.05})}let F=new je(K.geo(),lt.solid);F.castShadow=F.receiveShadow=!0,ie.add(F);let J=new Rn(Gs("puce"),lt.solid,1);J.setMatrixAt(0,V(-366,pe(-366,249)+.02,249,0,le,0)),J.setColorAt(0,new Ke("#2e8b57")),J.castShadow=J.receiveShadow=!0,J.frustumCulled=!1,ie.add(J),n.add(ie);let ce={x:-366,z:249,a:le,hx:.85,hz:1.9};qs(ce),v={x:-366,z:249,a:le,libre:()=>!l().vehicules.includes("puce"),yAller(){i.fermer(),m&&(m=null),e(-366+5.2,249+.2,-Math.PI/2)},maj(){let fe=!l().vehicules.includes("puce");J.visible=fe,ce.x=fe?-366:1e6},prendre(){let fe=l();fe.vehicules.includes("puce")||(fe.vehicules.push("puce"),fe.essaiAuto=!0,t.x=-366,t.z=249,t.a=le,t.v=0,P("puce"),v.maj(),r("Voiture d\u2019essai","Mode concepteur : rien \xE0 payer. Pour la rendre : bouton \xAB Travail \xBB."))},rendre(){let fe=l();fe.vehicules=fe.vehicules.filter(oe=>oe!=="puce"),fe.essaiAuto=!1,t.veh==="puce"?P("velo"):i.sauver(),v.maj(),r("Voiture rendue","Elle est de nouveau cach\xE9e derri\xE8re la douane.")}},v.maj()}let b=new Rt,M=new jn({color:"#f3c659",transparent:!0,opacity:.85,depthWrite:!1}),R=new jn({color:"#f3c659",transparent:!0,opacity:.22,depthWrite:!1,side:Qt,blending:lr}),D=new je(new $c(2.3,2.8,40).rotateX(-Math.PI/2),M),T=new je(new Yt(2.5,2.5,1,28,1,!0),R);{let q=T.geometry.attributes.position,se=new Float32Array(q.count*3);for(let le=0;le<q.count;le++)se.fill(q.getY(le)>0?0:1,le*3,le*3+3);T.geometry.setAttribute("color",new It(se,3)),R.vertexColors=!0}b.add(D,T),b.visible=!1,n.add(b);let E=(q,se)=>{let le=cn(q,se,60,2);return le?{x:le.x,z:le.z,rue:le.s.n||""}:null},I=(q,se)=>{let le="",ie=900;for(let K of de.pois)if(K[0]==="q"&&K[1]!=="Moroni"){let C=Math.hypot(K[2]-q,K[3]-se);C<ie&&(ie=C,le=K[1])}return le||"Moroni"};function H(q,se,le=t.x,ie=t.z){for(let K=0;K<60;K++){let C=f()*6.283,pe=q+f()*(se-q),F=le+Math.cos(C)*pe,J=ie+Math.sin(C)*pe;if(F<de.x0+90||F>de.x1-90||J<de.z0+90||J>de.z1-90)continue;let ce=cn(F,J,70,1);if(!(!ce||Math.hypot(ce.x-le,ce.z-ie)<q*.8||De(ce.x,ce.z)<.8))return{x:ce.x,z:ce.z,rue:ce.s.n||"",q:I(ce.x,ce.z)}}return null}let Y=q=>q.rue&&q.q?`${q.rue}, ${q.q}`:q.rue||q.q,Z={velo:[300,850,125,.42,3.6],moto:[700,2300,200,.42,7.5],auto:[900,3200,300,.5,8]};function z(){let q=In[t.veh].type,[se,le,ie,K,C]=Z[q],pe=q==="auto",F=mg[f()*mg.length|0],J=pe?H(60,240):null,ce=J||t,fe=H(se,le,ce.x,ce.z);if(!fe||pe&&!J){r("Pas de course ici","Essaie un peu plus pr\xE8s du centre-ville.");return}let oe=Math.hypot(fe.x-ce.x,fe.z-ce.z);m={taxi:pe,nom:F,quoi:gg[f()*gg.length|0],dep:J,arr:fe,phase:pe?0:1,paie:Math.max(150,Ys(ie+oe*K)),temps:25+oe*1.35/C,t:0,chocs:t.chocs,veh:t.veh},g=0,pe?r(`Course de taxi : ${p(m.paie)}`,`${F} t\u2019attend : ${Y(J)}. Suis le rep\xE8re dor\xE9.`):r(`Livraison : ${p(m.paie)}`,`Porte ${m.quoi} \xE0 ${F}, ${Y(fe)}. Suis le rep\xE8re dor\xE9.`)}function U(){let q=m,se=t.chocs-q.chocs,le=q.t<q.temps,ie=q.paie,K="";le&&(ie+=q.paie*.2,K="\xC0 l\u2019heure : +20 %. "),se>0&&(ie-=q.paie*Math.min(.5,se*.1),K+=se>1?`${se} chocs : \xE7a enl\xE8ve un peu. `:"Un choc : \xE7a enl\xE8ve un peu. "),ie=Ys(ie),i.gagner(ie),le&&!se&&i.bien(1),l().courses=(l().courses||0)+1,i.sauver(),m=null,g=14,i.etape(4),ae.surMerci&&ae.surMerci(),r(`+${ie.toLocaleString("fr-FR")} KMF`,`${K}${q.nom} te remercie.${le&&!se?" +1 Bien.":""}`)}function X(q){let se=[],le=cn(t.x,t.z,60,1);if(!le)return se;let ie=le.s.r,K=ie.cum[le.s.i]+Math.hypot(le.x-le.s.ax,le.z-le.s.az),C=On(ie,K),pe=Math.sin(t.a)*C.dx+Math.cos(t.a)*C.dz>=0?1:-1,F=0,J=new Set([ie]);for(let ce=0;ce<4e3&&se.length<q;ce++){if(K+=pe*4,F+=4,K<=0||K>=ie.len){let fe=K<=0?0:ie.p.length/2-1,oe=(Mr.get(To(ie.p[fe*2],ie.p[fe*2+1]))||[]).filter(([re])=>re!==ie&&re.c<=1&&re.len>12);if(!oe.length){pe*=-1,K=Ae(K,.1,ie.len-.1);continue}let A=oe.filter(([re])=>!J.has(re)),[w,te]=(A.length?A:oe)[f()*(A.length||oe.length)|0];J.add(w),ie=w,K=Ae(ie.cum[te],.1,ie.len-.1),pe=te===0?1:te===ie.p.length/2-1?-1:f()<.5?1:-1}F>=95&&(F=0,C=On(ie,Ae(K,0,ie.len)),De(C.x,C.z)>.7&&C.x>de.x0+60&&C.x<de.x1-60&&C.z>de.z0+60&&C.z<de.z1-60&&se.push({x:C.x,z:C.z}))}return se}function B(q){let se=za[q];if(!i.payer(se.prix))return;i.fermer();let le=t.veh;if(o.changer(se.veh),_={id:q,P:se,avant:le,L:[],i:0,t:0,chocs:t.chocs},_.L=X(se.n),m=null,_.L.length<3){i.gagner(se.prix),O("Le parcours est bloqu\xE9 ici","On te rend ton argent.");return}r(se.nom,`Passe les ${_.L.length} rep\xE8res dor\xE9s. 3 chocs au plus, et tiens ta droite.`)}function O(q,se){o.changer(_.avant),_=null,r(q,se)}function S(){i.page("Garage",(q,{el:se,btn:le,refaire:ie})=>{let K=l();q.append(se("p",{textContent:`Tu as ${p(K.argent)} et ${K.bien} de Bien. Ici, tout se paie d\u2019un coup : pas de cr\xE9dit.`}));for(let C in za){let pe=za[C],F=K.permis[C],J=C==="auto"&&!K.vehicules.includes("moto");q.append(se("div",{className:"ecop-l"},se("span",{textContent:pe.nom}),F?se("small",{className:"ok",textContent:"Obtenu"}):se("small",{textContent:J?"Il faut d\u2019abord avoir une moto":p(pe.prix)}),...F||J?[]:[le("Passer l\u2019examen",()=>{if(K.argent<pe.prix){r("Pas assez d\u2019argent",`L\u2019examen co\xFBte ${p(pe.prix)}.`);return}B(C)},K.argent>=pe.prix?"ecop-go":"")]))}for(let C in fd){let pe=fd[C],F=K.vehicules.includes(C),J=[];K.vehicules.includes(pe.avant)||J.push(`d\u2019abord : ${In[pe.avant].nom.toLowerCase()}`),K.permis[pe.permis]||J.push(za[pe.permis].nom.toLowerCase()),K.argent<pe.prix&&J.push(`encore ${p(pe.prix-K.argent)}`),K.bien<pe.bien&&J.push(`encore ${pe.bien-K.bien} de Bien`),q.append(se("h3",{textContent:In[C].nom}),se("p",{className:"ecop-s",textContent:pe.txt})),F?q.append(se("div",{className:"ecop-l"},se("span",{textContent:"\xC0 toi"}),t.veh===C?se("small",{className:"ok",textContent:"Tu l\u2019utilises"}):le("Prendre",()=>{P(C),i.fermer()},"ecop-go"))):q.append(se("div",{className:"ecop-l"},se("span",{textContent:`${p(pe.prix)} et ${pe.bien} de Bien`}),J.length?se("small",{className:"moy",textContent:"Il te manque : "+J.join(", ")}):le("Acheter",()=>{i.payer(pe.prix)&&(K.vehicules.push(C),i.sauver(),P(C),i.fermer(),i.etape(C==="moto"?5:C==="puce"?6:99),r(`${In[C].nom} : \xE0 toi !`,C==="moto"?"Roule prudemment, casque sur la t\xEAte.":"Tu peux faire le taxi : bouton \xAB Courses \xBB."))},"ecop-go")))}})}function N(){i.page("Travail et v\xE9hicules",(q,{el:se,btn:le})=>{let ie=l(),K=In[t.veh].type;if(_)q.append(se("p",{textContent:"Examen en cours."}),le("Abandonner l\u2019examen",()=>{O("Examen arr\xEAt\xE9","Tu pourras le repasser au garage."),i.fermer()}));else{m?q.append(se("p",{textContent:m.taxi?`Course en cours pour ${m.nom} : ${p(m.paie)}.`:`Livraison en cours pour ${m.nom} : ${p(m.paie)}.`}),le("Annuler",()=>{m=null,i.fermer()})):q.append(se("p",{textContent:K==="auto"?"Va chercher un client, puis d\xE9pose-le. Conduis doucement : les chocs font baisser le prix.":"Porte un colis \xE0 quelqu\u2019un. Plus c\u2019est loin, mieux c\u2019est pay\xE9."}),le(K==="auto"?"Prendre une course de taxi":"Prendre une livraison",()=>{i.fermer(),z()},"ecop-go")),q.append(se("h3",{textContent:"Tes v\xE9hicules"}));for(let C of ie.vehicules)q.append(se("div",{className:"ecop-l"},se("span",{textContent:In[C].nom}),t.veh===C?se("small",{className:"ok",textContent:"Tu l\u2019utilises"}):le("Prendre",()=>{if(Math.abs(t.v)>1){r("Arr\xEAte-toi d\u2019abord","");return}P(C),i.fermer()})));v&&q.append(se("h3",{textContent:"Mode concepteur"}),ie.essaiAuto?le("Rendre la voiture d\u2019essai",()=>{if(Math.abs(t.v)>1){r("Arr\xEAte-toi d\u2019abord","");return}i.fermer(),v.rendre()}):v.libre()?le("M\u2019emmener \xE0 la voiture d\u2019essai",v.yAller,"ecop-go"):se("p",{className:"ecop-s",textContent:"Tu as d\xE9j\xE0 cette voiture."})),ie.vehicules.length<4&&q.append(se("p",{className:"ecop-s",textContent:"Pour une moto ou une voiture : le garage, pr\xE8s du march\xE9 Volo-Volo (voir la carte)."}))}})}function P(q){m&&(m=null),o.changer(q),l().veh=q,i.sauver(),i.majHud()}{let q=l();q.vehicules.includes(q.veh)||(q.veh="velo"),q.veh!=="velo"&&o.changer(q.veh)}let ee=()=>_?_.L[_.i]:m?m.phase?m.arr:m.dep:null;function k(q){if(t.coince>2.2||h>0)return{txt:"Se remettre sur la rue",faire(){h=0,t.coince=0,u()}};if(_)return null;if(m){let se=ee();return Math.hypot(se.x-t.x,se.z-t.z)<8?q<2.6?{txt:m.taxi?m.phase?`D\xE9poser ${m.nom}`:`Faire monter ${m.nom}`:`Donner le colis \xE0 ${m.nom}`,faire(){m.phase?U():(m.phase=1,m.t=0,m.chocs=t.chocs,r(`${m.nom} est mont\xE9(e)`.replace("mont\xE9(e)","\xE0 bord"),`Destination : ${Y(m.arr)}.`))}}:{txt:"Ralentis, c\u2019est ici"}:null}return v&&!l().vehicules.includes("puce")&&Math.hypot(v.x-t.x,v.z-t.z)<6?q<2.6?{txt:"Prendre la voiture d\u2019essai",faire:v.prendre}:{txt:"Ralentis, elle est l\xE0"}:x&&Math.hypot(x.px-t.x,x.pz-t.z)<9?q<2.6?{txt:"Entrer au garage",faire:S}:{txt:"Ralentis pour le garage"}:g>0&&q<2.6?{txt:In[t.veh].type==="auto"?"Prendre une autre course":"Prendre une autre livraison",faire:z}:null}let Q=document.querySelector("#mission");function G(q,se){t.coince>2.2?h=4:h>0&&(h-=q,Math.abs(t.v)>2&&(h=0)),g>0&&(g-=q);let le=ee();if(b.visible=!!le&&t.mode==="ride",!le){Q.hidden=!0;return}let ie=De(le.x,le.z),K=Math.hypot(le.x-t.x,le.z-t.z);b.position.set(le.x,ie+.3,le.z),D.scale.setScalar(1+Math.sin(se*3)*.06);let C=Ae(K*.12,4,60);if(T.scale.set(1,C,1),T.position.y=C/2,R.opacity=Ae(K/40,.12,.34),_){_.t+=q;let pe=t.chocs-_.chocs;if(Q.hidden=!1,Q.textContent=`${_.P.nom} : ${_.i}/${_.L.length} \xB7 ${pe} choc${pe>1?"s":""} sur 3`,pe>3){let F=_.P;O("Examen rat\xE9","Trop de chocs. Entra\xEEne-toi \xE0 freiner avant les virages, puis reviens.");return}if(K<6.5&&(_.i++,a&&a.sonnette(),_.i>=_.L.length)){let F=_.id;l().permis[F]=!0,i.bien(3),i.sauver(),O(za[F].nom+" obtenu !","+3 Bien. Retourne au garage quand tu as l\u2019argent.")}return}if(m){if(m.t+=q,m.veh!==t.veh){m=null;return}let pe=Math.max(0,Math.round(m.temps-m.t));Q.hidden=!1,Q.textContent=(m.taxi?m.phase?`D\xE9pose ${m.nom}`:`Va chercher ${m.nom}`:`Colis : ${m.nom}`)+` \xB7 ${K>950?(K/1e3).toFixed(1).replace(".",",")+" km":Math.round(K/10)*10+" m"}`+(m.phase?` \xB7 ${pe?`prime ${pe} s`:"sans prime"}`:"")}}let ae={update:G,action:k,marques:()=>{let q=[];x&&q.push({x:x.x,z:x.z,n:"Garage",c:"#2f7fb5"}),v&&v.libre()&&q.push({x:v.x,z:v.z,n:"Voiture d\u2019essai",c:"#2e8b57"});let se=ee();return se&&q.push({x:se.x,z:se.z,n:_?"Examen":m.phase?"Arriv\xE9e":m.nom,c:"#f3c659"}),q},cible:ee,courses:N,page:S,lieu:x,cache:v,nouvelle:z,examen:B,get job(){return m},get essai(){return _},sac:()=>t.veh==="velo"?12:fd[t.veh].sac};return ae}var fd,za,mg,gg,vg=pn(()=>{qn();ei();ks();Da();ud();hd();Ol();fd={moto:{prix:22500,bien:60,permis:"moto",avant:"velo",txt:"Deux fois plus rapide que le v\xE9lo. Des livraisons plus longues et mieux pay\xE9es.",sac:20},puce:{prix:125e3,bien:150,permis:"auto",avant:"moto",txt:"Une petite voiture ronde. Elle ouvre les courses de taxi.",sac:40},ravi:{prix:225e3,bien:250,permis:"auto",avant:"puce",txt:"Un petit 4x4 qui passe bien sur les pistes.",sac:40}},za={moto:{nom:"Permis moto",prix:2500,veh:"moto",n:7},auto:{nom:"Permis voiture",prix:5e3,veh:"puce",n:9}},mg=["Fatima","Said","Mariama","Ali","Zaharia","Nassur","Echata","Ibrahim","Rachida","Moussa","Halima","Abdou","Faouzia","Hamada"],gg=["des m\xE9dicaments","un sac de riz","des cahiers d\u2019\xE9cole","du poisson frais","un g\xE2teau de f\xEAte","des tissus","des mangues","une pi\xE8ce de moto","un repas chaud","du pain"]});function yg({snd:n,S:e,traffic:t,stalls:i,heure:s,nuit:r}){let o=null,a,c,u,h,l,f=0,d={coq:6,chevre:14,marteau:9,oiseau:3,klaxon:8,chien:20},p={n:0,t:0},x=Math.random,m=.5;function g(){if(o||!n.c)return!!o;o=n.c,a=o.createGain(),a.gain.value=0;let U=o.createDynamicsCompressor();U.threshold.value=-18,a.connect(U).connect(o.destination),c=o.createBuffer(1,o.sampleRate*2,o.sampleRate);let X=c.getChannelData(0);for(let S=0;S<X.length;S++)X[S]=x()*2-1;let B=()=>{let S=o.createBufferSource();return S.buffer=c,S.loop=!0,S.start(0,x()*2),S},O=(S,N)=>{let P=o.createOscillator(),ee=o.createOscillator(),k=o.createBiquadFilter(),Q=o.createGain(),G=B(),$=o.createBiquadFilter(),ae=o.createGain(),q=o.createStereoPanner();return P.type="sawtooth",ee.type="square",k.type="lowpass",k.frequency.value=S,k.Q.value=N,$.type="bandpass",$.frequency.value=S*1.6,$.Q.value=.6,ae.gain.value=.5,Q.gain.value=0,P.connect(k),ee.connect(k),k.connect(Q),G.connect($).connect(ae).connect(Q),Q.connect(q).connect(a),P.start(),ee.start(),{o:P.frequency,o2:ee.frequency,lp:k.frequency,g:Q.gain,p:q.pan}};return u=O(420,1.2),h=[O(260,.7),O(260,.7),O(260,.7)],l=[430,820,1350].map(S=>{let N=B(),P=o.createBiquadFilter(),ee=o.createGain();return P.type="bandpass",P.frequency.value=S,P.Q.value=2.2,ee.gain.value=0,N.connect(P).connect(ee).connect(a),{g:ee.gain,f:S,x:x()*9}}),!0}let _=(U,X,B)=>{let O=U-e.x,S=X-e.z,N=Math.hypot(O,S)||1,P=e.a+e.lx;return{v:Ae(1/(1+(N/B)**2),0,1),p:Ae(-(O*Math.cos(P)-S*Math.sin(P))/N,-1,1)*.8,d:N}},y=(U,X)=>{let B=o.createGain(),O=o.createStereoPanner();return B.gain.value=X*U.v,O.pan.value=U.p,B.connect(O).connect(a),B},v=(U,X,B)=>{U.setValueAtTime(1e-4,X);for(let[O,S]of B)U.linearRampToValueAtTime(Math.max(1e-4,S),X+O)};function b(U,X,B=0,O=1,S=1){if(!g())return;let N=y(_(U,X,26),.13*S),P=[[415,520],[350,440],[610,735],[300,372]][B%4],ee=o.currentTime+.01;for(let k=0;k<O;k++){let Q=O>1?.11+x()*.05:.24+x()*.25;for(let G of P){let $=o.createOscillator(),ae=o.createBiquadFilter(),q=o.createGain();$.type="sawtooth",$.frequency.value=G,ae.type="bandpass",ae.frequency.value=1500,ae.Q.value=.7,v(q.gain,ee,[[.012,.55],[Q-.03,.5],[Q,1e-4]]),$.connect(ae).connect(q).connect(N),$.start(ee),$.stop(ee+Q+.02)}ee+=Q+.09}}function M(){if(!g())return;let U=y({v:1,p:0},.1);for(let X of[0,.13]){let B=o.currentTime+.01+X;for(let[O,S]of[[2350,.6],[3520,.35],[5230,.18]]){let N=o.createOscillator(),P=o.createGain();N.frequency.value=O,P.gain.setValueAtTime(S,B),P.gain.exponentialRampToValueAtTime(1e-4,B+.55),N.connect(P).connect(U),N.start(B),N.stop(B+.6)}}}function R(U,X,B,O,S,N,P=0){let ee=y(_(U,X,B),O),k=o.currentTime+.02,Q=S[S.length-1][0],G=o.createOscillator(),$=o.createGain();G.type="sawtooth",G.frequency.setValueAtTime(S[0][1],k),v($.gain,k,S.map(ae=>[Math.max(.01,ae[0]),ae[2]]));for(let ae of S)G.frequency.linearRampToValueAtTime(ae[1],k+Math.max(.01,ae[0]));if(P){let ae=o.createOscillator(),q=o.createGain();ae.frequency.value=P,q.gain.value=S[0][1]*.07,ae.connect(q).connect(G.frequency),ae.start(k),ae.stop(k+Q)}for(let ae of N){let q=o.createBiquadFilter();q.type="bandpass",q.frequency.value=ae,q.Q.value=4,G.connect(q).connect($)}$.connect(ee),G.start(k),G.stop(k+Q+.05)}let D=(U,X)=>R(U,X,60,.16,[[0,480,0],[.05,560,.7],[.17,600,.6],[.2,650,.1],[.26,760,.8],[.42,800,.7],[.46,700,.15],[.52,900,1],[.85,980,.95],[1.35,700,.5],[1.6,480,0]],[1100,2300]),T=(U,X)=>R(U,X,34,.13,[[0,360,0],[.06,400,.9],[.5,385,.8],[.8,330,0]],[750,1700],9+x()*3),E=(U,X)=>{for(let B=0,O=2+(x()*3|0);B<O;B++)setTimeout(()=>{o&&R(U,X,55,.12,[[0,300,0],[.03,480,1],[.1,330,.6],[.16,210,0]],[620,1300])},B*(330+x()*120))};function I(U,X){let B=y(_(U,X,40),.1),O=900+x()*700,S=3+(x()*5|0),N=.36+x()*.2;for(let P=0;P<S;P++){let ee=o.currentTime+.02+P*N+x()*.03;for(let[k,Q]of[[1,.5],[2.76,.3],[5.4,.16]]){let G=o.createOscillator(),$=o.createGain();G.frequency.value=O*k,$.gain.setValueAtTime(Q*(.7+x()*.3),ee),$.gain.exponentialRampToValueAtTime(1e-4,ee+.11),G.connect($).connect(B),G.start(ee),G.stop(ee+.13)}}}function H(U,X){let B=y(_(U,X,30),.035),O=2600+x()*1600;for(let S=0,N=2+(x()*5|0);S<N;S++){let P=o.currentTime+.02+S*(.11+x()*.05),ee=o.createOscillator(),k=o.createGain();ee.frequency.setValueAtTime(O,P),ee.frequency.exponentialRampToValueAtTime(O*(1.15+x()*.35),P+.05),v(k.gain,P,[[.012,.8],[.07,1e-4]]),ee.connect(k).connect(B),ee.start(P),ee.stop(P+.09)}}function Y(U,X){if(!g()||!n.on)return;let B=y({v:1,p:0},.5*Ae(U,.15,1)),O=o.currentTime,S=o.createBufferSource(),N=o.createBiquadFilter(),P=o.createGain();S.buffer=c,N.type="lowpass",N.frequency.value=X==="roue"?240:620,P.gain.setValueAtTime(1,O),P.gain.exponentialRampToValueAtTime(1e-4,O+.2),S.connect(N).connect(P).connect(B),S.start(O,x()),S.stop(O+.25),X==="auto"&&I(e.x,e.z)}let Z=(U,X)=>{let B=x()*6.283,O=U+x()*(X-U);return[e.x+Math.cos(B)*O,e.z+Math.sin(B)*O]};function z(U){if(f+=U,!g())return;let X=o.currentTime,B=n.on&&e.mode==="ride";if(a.gain.setTargetAtTime(B?m:0,X,.25),!B)return;let O=e.veh==="velo"?0:1,S=e.moteur||0,N=e.veh==="moto",P=N?34+S*92:26+S*62;u.o.setTargetAtTime(P,X,.05),u.o2.setTargetAtTime(P*.5,X,.05),u.lp.setTargetAtTime((N?380:210)+S*(N?900:420),X,.06),u.g.setTargetAtTime(O*(N?.11:.075)*(.55+S*.6),X,.08);let ee=[];for(let G of t.cars)if(G.R){let $=(G.x-e.x)**2+(G.z-e.z)**2;$<4900&&ee.push([$,G])}if(ee.sort((G,$)=>G[0]-$[0]),h.forEach((G,$)=>{let ae=ee[$]&&ee[$][1];if(!ae){G.g.setTargetAtTime(0,X,.2);return}let q=_(ae.x,ae.z,9),se=Ae(ae.v/9,0,1);G.o.setTargetAtTime(27+se*34+ae.i%5*2,X,.12),G.o2.setTargetAtTime(13+se*17+ae.i%5,X,.12),G.lp.setTargetAtTime(170+se*260,X,.1),G.p.setTargetAtTime(q.p,X,.1),G.g.setTargetAtTime(.17*q.v*(.5+se*.6),X,.12)}),f-p.t>1){p.t=f,p.n=0;for(let G of i.h.near(e.x,e.z,45)){let $=Math.hypot(G[0]-e.x,G[2]-e.z);$<50&&(p.n+=1-$/50)}for(let G of t.ppl)if(G.R){let $=Math.hypot(G.x-e.x,G.z-e.z);$<22&&(p.n+=(1-$/22)*.5)}}let k=1-r(),Q=Ae(p.n/14,0,1)*(.25+.75*k);l.forEach((G,$)=>{G.g.setTargetAtTime(Q*.055*(.45+.55*Math.max(0,Math.sin(f*(3.1+$*.9)+G.x)*Math.sin(f*(1.3+$*.4)+$))),X,.05)});for(let G of t.cars)G.R&&G.att>1.1&&!(G.klax>f)&&Math.hypot(G.x-e.x,G.z-e.z)<40&&(G.klax=f+3.5+x()*4,b(G.x,G.z,G.i,2,.8));for(let G in d)if((d[G]-=U)<=0){let $=s();if(G==="klaxon"){d[G]=(7+x()*16)*(1+r()*2);let ae=ee.length&&ee[x()*ee.length|0][1];if(ae)b(ae.x,ae.z,ae.i,1+(x()*2.4|0),.7);else{let[q,se]=Z(60,150);b(q,se,x()*4|0,1+(x()*2|0),1.6)}}else G==="coq"?(d[G]=$>4&&$<10?9+x()*16:35+x()*60,$>4&&$<18&&D(...Z(25,110))):G==="chevre"?(d[G]=22+x()*40,k>.4&&T(...Z(10,45))):G==="chien"?(d[G]=r()>.5?18+x()*30:70+x()*80,E(...Z(35,120))):G==="marteau"?(d[G]=14+x()*30,k>.6&&I(...Z(25,90))):(d[G]=2.5+x()*6,k>.35&&!(e.ville=Ht(e.x,e.z)&1)&&H(...Z(8,40)))}}return{update:z,klaxon:b,sonnette:M,choc:Y}}var _g=pn(()=>{ei();ks()});function Mg({snd:n,S:e,traffic:t,stalls:i,camera:s,enTaxi:r,sansClient:o}){let a={},c={},u={},h=[],l=Math.random,f=.95,d,p,x=0,m=e.chocs||0,g=0,_=0,y=document.querySelector("#bulles"),v=new W,b=fetch("./voix/voix.json").then(O=>O.ok?O.json():[]).then(O=>{for(let S of O)(a[S.s]=a[S.s]||[]).push(S);return O.length}).catch(()=>0),M=O=>O.b||(O.b=fetch("./voix/"+O.f).then(S=>{if(!S.ok)throw Error(O.f);return S.arrayBuffer()}).then(S=>new Promise((N,P)=>p.decodeAudioData(S,N,P))).catch(()=>(O.mort=1,null))),R=O=>O.car?"c":O.t===0?"h":O.t===1?"j":O.t===void 0?"":"f",D=(O,S)=>{let N=R(S);return(a[O]||[]).filter(P=>!P.mort&&(P.q===N||N!=="c"&&P.q!=="c"&&(!N||N!=="f"&&P.q!=="f")))},T=(O,S)=>D(O,S).length>0;function E(O,S){let N=R(S),P=D(O,S);if(N&&P.some(G=>G.q===N)&&(P=P.filter(G=>G.q===N)),!P.length)return null;if(S.voix){let G=P.filter($=>$.v===S.voix);G.length&&(P=G)}let ee=c[O]=c[O]||[],k=P.filter(G=>!ee.includes(G)),Q=(k.length?k:P)[l()*(k.length||P.length)|0];for(ee.push(Q);ee.length>Math.max(1,Math.min(6,(a[O].length-1)/2|0));)ee.shift();return Q}function I(O,S,N=0){if(!n.on||!n.c||e.mode!=="ride"||O.parle>x||h.length>=2||!N&&(u[S]||0)>x)return!1;let P=E(S,O);if(!P||h.some(k=>k.e===P))return!1;p||(p=n.c,d=p.createGain(),d.gain.value=f,d.connect(p.destination)),!O.voix&&O.t!==void 0&&(O.voix=P.v),O.parle=x+P.d+7+l()*8,u[S]=x+P.d+(wb[S]||6)*(.8+l()*.7);let ee={p:O,e:P,sit:S,fin:x+P.d+4,h:O.t===void 0?2.1:1.95};return h.push(ee),M(P).then(k=>{let Q=h.indexOf(ee);if(!k){Q>=0&&h.splice(Q,1);return}if(Q<0||e.mode!=="ride")return;let G=p.createBufferSource(),$=ee.lp=p.createBiquadFilter(),ae=ee.g=p.createGain(),q=ee.pn=p.createStereoPanner();if(G.buffer=k,G.playbackRate.value=.97+l()*.06,$.type="lowpass",ae.gain.value=0,G.connect($).connect(ae).connect(q).connect(d),H(ee,1),G.start(),ee.s=G,ee.fin=x+k.duration/G.playbackRate.value+.15,P.t&&P.t[0]&&y){let se=ee.dom=document.createElement("div");if(se.textContent=P.t[0],P.t[1]){let le=document.createElement("small");le.textContent=P.t[1],se.append(le)}y.append(se),Y(ee)}}),!0}function H(O,S){let N=O.p.x-e.x,P=O.p.z-e.z,ee=Math.hypot(N,P)||1,k=Eb[O.sit]||9,Q=e.a+e.lx,G=p.currentTime,$=(ae,q)=>S?ae.setValueAtTime(q,G):ae.setTargetAtTime(q,G,.08);$(O.g.gain,1/(1+(ee/k)**2)),$(O.pn.pan,Ae(-(N*Math.cos(Q)-P*Math.sin(Q))/ee,-1,1)*Math.min(.75,ee/6)),$(O.lp.frequency,Ae(15e3-ee*280,3200,15e3)),O.d=ee}function Y(O){v.set(O.p.x,De(O.p.x,O.p.z)+O.h,O.p.z).project(s);let S=v.z<1&&Math.abs(v.x)<1.05&&v.y>-1&&O.d<32;if(O.dom.style.opacity=S?1:0,!S)return;let N=innerWidth,P=Math.min(120,N*.32);O.dom.style.left=Ae((v.x+1)/2*N,P,N-P)+"px",O.dom.style.top=Ae((1-v.y)/2*innerHeight,150,innerHeight*.72)+"px"}let Z=(O,S,N,P)=>{let ee=O.x-e.x,k=O.z-e.z,Q=ee*Math.sin(e.a)+k*Math.cos(e.a),G=Math.abs(ee*Math.cos(e.a)-k*Math.sin(e.a));return Q>S&&Q<N&&G<P};function z(O,S=()=>!0){let N=null,P=O;for(let ee of t.ppl){if(!ee.R||ee.parle>x)continue;let k=Math.hypot(ee.x-e.x,ee.z-e.z);k<P&&S(ee)&&(P=k,N=ee)}return N}let U=(O,S,N=1)=>{let P=z(S,ee=>T(O,ee));return!!P&&I(P,O,N)};function X(O){x+=O;for(let N=h.length-1;N>=0;N--){let P=h[N];if(x>P.fin||e.mode!=="ride"||!n.on){if(P.s&&x<=P.fin)try{P.s.stop()}catch{}P.dom&&P.dom.remove(),h.splice(N,1);continue}P.s&&H(P),P.dom&&Y(P)}if(e.mode!=="ride"||!n.on||!n.c)return;let S=Math.abs(e.v);e.chocs>m&&l()<.75&&U("choc",14),m=e.chocs,e.chute>0&&!g&&U("chute",26),g=e.chute>0?1:0,e.wh>.35&&e.whd>5&&!((u.cabrer||0)>x)&&U("cabrer",24,0);for(let N of t.ppl)if(N.R&&N.fuite>.8&&S>2.5&&!(N.parle>x)&&Math.hypot(N.x-e.x,N.z-e.z)<5&&l()<O*5&&I(N,"attention"))break;if(!((_-=O)>0)&&(_=.35,!h.length)){if(r()&&o()&&S<14){let N=z(24,P=>P.stand&&Z(P,3,24,9)&&T("taxi",P));if(N&&I(N,"taxi"))return}if((u.vente||0)<=x){let N=z(26,k=>k.t===3&&T("vente",k));if(N&&I(N,"vente"))return;let P=null,ee=26;for(let k of i.h.near(e.x,e.z,26)){let Q=Math.hypot(k[0]-e.x,k[2]-e.z);Q<ee&&Q>4&&l()<.4&&(ee=Q,P=k)}if(P&&I({x:P[0],z:P[2]},"vente"))return}if(S<7){let N=z(6.5,P=>Z(P,-1,6.5,5)&&T("salut",P));if(N&&l()<.35&&I(N,"salut"))return}if((u.causer||0)<=x){let N=z(13,P=>{if(P.vit>.3&&!P.stand||!T("causer",P))return!1;for(let ee of t.ppl)if(ee!==P&&ee.R&&Math.abs(ee.x-P.x)<2.6&&Math.abs(ee.z-P.z)<2.6)return!0;return!1});N&&I(N,"causer")}}}return{update:X,klaxon:()=>{let O=null,S=26;for(let P of t.cars)if(P.R&&!(P.parle>x)&&Z(P,2,26,4.5)&&T("klaxon",P)){let ee=Math.hypot(P.x-e.x,P.z-e.z);ee<S&&(S=ee,O=P)}if(O){setTimeout(()=>I(O,"klaxon",1),300+l()*300);return}let N=z(15,P=>Z(P,0,15,5)&&T("klaxon",P));N&&l()<.7&&setTimeout(()=>I(N,"klaxon",1),350+l()*350)},dire:I,reagir:U,charge:b,get actifs(){return h},L:a}}var Eb,wb,bg=pn(()=>{qn();ei();Eb={vente:15,taxi:12,klaxon:14},wb={salut:11,causer:16,vente:9,taxi:12,attention:4,klaxon:3,cabrer:5,chute:3,choc:4,merci:0}});var Gb=kg(()=>{qn();ei();va();A0();Gf();ks();Ml();Jf();k0();ud();hd();vg();_g();bg();Da();var ut=n=>document.querySelector(n),Lr=new URLSearchParams(location.search),Tb=matchMedia("(pointer:coarse)").matches,$s=(n,e)=>{ut("#bar i").style.width=(n*100).toFixed(1)+"%",e&&(ut("#step").textContent=e)},Sb=new Ke("#c4d3dc"),Vn,_n,ot,Jt,ka,Yl,Yn,Ir,Va,bi,Zs,Ei,js,dd,ki,Vi,we={mode:"load",x:0,z:0,a:0,v:0,st:0,lx:0,ly:0,ped:0,wheel:0,y:0,pitch:0,roll:0,t:0,dist:0},jl=[{pr:1.6,sh:2048,R:230},{pr:1.25,sh:1536,R:200},{pr:1,sh:1536,R:170},{pr:.85,sh:1024,R:140},{pr:.7,sh:1024,R:110},{pr:.62,sh:0,R:80}],jt=Tb?2:devicePixelRatio>1?1:2,Ba=0,Oa=0,ql=0;try{let n=+localStorage.getItem("mv_q2");localStorage.getItem("mv_q2")!==null&&n>=0&&n<6&&(jt=n)}catch{}Lr.has("q")&&(jt=+Lr.get("q"));function Kl(n){jt=Ae(n,0,5);let e=jl[jt];Vn.setPixelRatio(Math.min(e.pr,devicePixelRatio*(e.pr<1?e.pr:1))),Lg(),e.sh!==Jt.shadow.mapSize.x&&e.sh&&(Jt.shadow.mapSize.set(e.sh,e.sh),Jt.shadow.map?.dispose(),Jt.shadow.map=null),Jt.castShadow=!!e.sh&&we.mode!=="load",Jt.shadow.needsUpdate=!0,!rt.perso&&Vi&&(Object.assign(rt,dl(jt)),yo(),Zl("*"));try{localStorage.setItem("mv_q2",jt)}catch{}}var pd=0,Xl=0,Eg={};function Ab(n){if(we.mode!=="ride"||document.hidden||Lr.has("q")){Xl=5,Ba=Oa=0;return}if((Xl-=n)>0||(Ba+=Math.min(n,.1),++Oa<50))return;let e=Ba/Oa;Ba=Oa=0,e>1/28?(ql=0,++pd>1&&jt<5&&(pd=0,Eg[jt]=we.t,Kl(jt+1),Xl=1.5)):(pd=0,e<1/38&&jt>0&&!(we.t-Eg[jt-1]<120)?++ql>5&&(ql=0,Kl(jt-1),Xl=1.5):ql=0)}function Lg(){let n=innerWidth,e=innerHeight;Vn.setSize(n,e,!1),ot.aspect=n/e,ot.fov=n<e?82:68,ot.updateProjectionMatrix()}function Rb(){let n=new Rt,e=new Rt,t=new nt,i=new nt,s="#1b1b1d",r="#c9ccd0",o="#1f7a4d",a="#8d6247",c="#f1ede2",u=new oa([[-.33,.03,-.13],[-.24,.035,-.04],[-.1,.02,.02],[0,0,.03],[.1,.02,.02],[.24,.035,-.04],[.33,.03,-.13]].map(p=>new W(...p)));t.add(new Zc(u,30,.0125,8),r),t.add(new Yt(.021,.021,.12,10),s,V(0,-.04,.03)),t.add(new vt(.05,.045,.07),s,V(0,0,.03));for(let p of[-1,1]){let x=V(p*.3,.034,-.095,0,p*-.72,0),m=(g,_,y)=>t.add(g,_,x.clone().multiply(y));m(new Yt(.018,.018,.13,10),s,V(0,0,-.02,Math.PI/2)),m(new vt(.012,.01,.13),r,V(-p*.012,-.018,.06,.12,-p*.25)),m(new zn(.045,12,9),a,V(0,.014,-.028,0,0,0,[.92,.62,1.12]));for(let g=0;g<4;g++)m(new Ot(.0115,.034,3,7),a,V(p*.024-p*.004,.004,-.062+g*.023,0,0,p*.55));m(new Ot(.0125,.036,3,7),a,V(-p*.022,.004,.012,Math.PI/2,-p*.4,0)),t.add(new Yt(.036,.075,.95,14),c,V(p*.375,-.045,-.61,Math.PI/2-.12,-p*.12,0)),t.add(new Yt(.03,.034,.06,10),a,V(p*.325,.03,-.15,Math.PI/2-.12,-p*.2,0))}t.add(new Yt(.026,.026,.02,16),"#b9bcc0",V(.09,.045,.02)),t.add(new zn(.026,14,7,0,7,0,1.5),"#d8dadd",V(.09,.052,.02)),t.add(new vt(.2,.12,.012),"#8a5a34",V(0,-.12,.13));for(let p=0;p<4;p++){t.add(new vt(.34,.012,.012),"#9c6b3f",V(0,-.06-p*.045,.33)),t.add(new vt(.34,.012,.012),"#9c6b3f",V(0,-.06-p*.045,.11));for(let x of[-1,1])t.add(new vt(.012,.012,.22),"#8a5a34",V(x*.17,-.06-p*.045,.22))}for(let p=0;p<9;p++)for(let x of[.11,.33])t.add(new vt(.01,.17,.01),"#8a5a34",V(-.16+p*.04,-.13,x));t.add(new vt(.33,.01,.22),"#7a4e2c",V(0,-.21,.22)),t.add(new an(.055,1),"#d98a2b",V(-.07,-.15,.2)),t.add(new an(.055,1),"#c9a63a",V(.03,-.16,.25)),t.add(new an(.05,1),"#d98a2b",V(.08,-.16,.17));for(let p of[-1,1])t.add(new Yt(.012,.012,.7,7),o,V(p*.055,-.42,.17,-.3,0,0,[1,1.2,1]));e.add(new je(t.geo(),lt.solid)),e.position.set(0,1.14,.72);let h=new Rt,l=.335;i.add(new nn(l,.021,7,36),s),i.add(new nn(l-.024,.009,5,36),r);for(let p=0;p<14;p++)i.add(new vt(.003,l*2-.05,.003),r,V(0,0,0,0,0,p*Math.PI/14));let f=new je(i.geo(),lt.solid);f.rotation.y=Math.PI/2,h.add(f),h.position.set(0,-.8,.36),e.add(h);let d=new nt;return d.add(new Yt(.017,.017,.75,8),o,V(0,.8,.28,1.25)),n.add(new je(d.geo(),lt.solid)),n.add(e),n.traverse(p=>{p.isMesh&&(p.castShadow=!0)}),n.userData={bar:e,w:h},n}var es={},Dt={joy:null,regard:null,frein:!1,cabre:!1};function Cb(){addEventListener("keydown",r=>{r.metaKey||r.ctrlKey||(es[r.code]=1,/Arrow|Space/.test(r.code)&&r.preventDefault(),Js(),r.code==="KeyM"&&Ag(),r.code==="KeyP"&&Vi&&(Vi.ouvert()?Vi.fermer():Vi.ouvrir()),r.code==="Escape"&&Vi&&Vi.fermer(),r.code==="Escape"&&(ut("#map").hidden=!0),r.code==="KeyR"&&Ug(),r.code==="KeyV"&&!r.repeat&&we.mode==="ride"&&Yn.vue(),r.code==="KeyB"&&!r.repeat&&wg(),Sg())}),addEventListener("keyup",r=>es[r.code]=0),addEventListener("blur",()=>{for(let r in es)es[r]=0});let n=ut("#view"),e=ut("#stick"),t=ut("#stick i");n.addEventListener("pointerdown",r=>{Js(),n.setPointerCapture(r.pointerId),r.pointerType!=="mouse"&&!Dt.joy&&r.clientX<innerWidth*.55?(Dt.joy={id:r.pointerId,x:r.clientX,y:r.clientY,dx:0,dy:0},e.style.left=r.clientX+"px",e.style.top=r.clientY+"px",e.classList.add("on"),Sg()):Dt.regard||(Dt.regard={id:r.pointerId,x:r.clientX,y:r.clientY})}),n.addEventListener("pointermove",r=>{if(Dt.joy&&r.pointerId===Dt.joy.id){let o=(r.clientX-Dt.joy.x)/56,a=(r.clientY-Dt.joy.y)/56,c=Math.max(1,Math.hypot(o,a));Dt.joy.dx=o/c,Dt.joy.dy=a/c,t.style.transform=`translate(${Dt.joy.dx*44}px,${Dt.joy.dy*44}px)`}else Dt.regard&&r.pointerId===Dt.regard.id&&(we.lx=Ae(we.lx-(r.clientX-Dt.regard.x)*.0045,-2.7,2.7),we.ly=Ae(we.ly-(r.clientY-Dt.regard.y)*.0035,-.7,.9),Dt.regard.x=r.clientX,Dt.regard.y=r.clientY,Dt.regard.t=1)});let i=r=>{Dt.joy&&r.pointerId===Dt.joy.id&&(Dt.joy=null,e.classList.remove("on"),e.style.left=e.style.top="",t.style.transform=""),Dt.regard&&r.pointerId===Dt.regard.id&&(Dt.regard=null)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i);let s=(r,o)=>{let a=ut(r);a.onpointerdown=c=>{Js(),Dt[o]=!0,a.classList.add("on"),a.setPointerCapture(c.pointerId)},a.onpointerup=a.onpointercancel=()=>{Dt[o]=!1,a.classList.remove("on")}};s("#brake","frein"),s("#cabre","cabre"),ut("#klax").onpointerdown=()=>{Js(),wg()},ut("#vueb").onclick=()=>{we.mode==="ride"&&Yn.vue()},n.addEventListener("contextmenu",r=>r.preventDefault()),ut("#mini").onclick=Ag,ut("#close").onclick=()=>ut("#map").hidden=!0,ut("#snd").onclick=()=>{Js(),zt.on=!zt.on,ut("#snd").textContent=zt.on?"Son activ\xE9":"Son coup\xE9"},addEventListener("resize",Lg)}var wg=()=>{if(we.mode!=="ride")return;we.veh==="velo"?Ir.sonnette():Ir.klaxon(we.x,we.z,we.veh==="moto"?2:0,2,.8),Va.klaxon();let n=Math.sin(we.a),e=Math.cos(we.a);for(let t of Zs.ppl)if(t.R){let i=t.x-we.x,s=t.z-we.z,r=i*n+s*e,o=i*e-s*n;if(r>0&&r<14&&Math.abs(o)<2.2){let a=Math.sign(o||1);t.fuite=1.3,t.fu=[e*a,-n*a]}}},Tg=0,Sg=()=>{we.mode==="ride"&&!Tg&&(Tg=1,setTimeout(()=>ut("#help").classList.add("off"),3500))},zt={on:!0};function Js(){if(zt.c){zt.c.state==="suspended"&&zt.c.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;let e=zt.c=new n,t=e.createBuffer(1,e.sampleRate*4,e.sampleRate),i=t.getChannelData(0),s=0;for(let o=0;o<i.length;o++)s=s*.96+(Math.random()*2-1)*.2,i[o]=s;let r=(o,a,c)=>{let u=e.createBufferSource(),h=e.createBiquadFilter(),l=e.createGain();return u.buffer=t,u.loop=!0,h.type=o,h.frequency.value=a,h.Q.value=c,l.gain.value=0,u.connect(h).connect(l).connect(e.destination),u.start(0,Math.random()*3),{g:l.gain,f:h.frequency}};zt.wind=r("bandpass",420,.5),zt.sea=r("lowpass",520,.3),zt.tyre=r("highpass",1500,.4),zt.pluie=r("highpass",900,.2)}var wd=0;function Pb(n){if(!zt.wind)return;let e=zt.c.currentTime,t=zt.on&&we.mode==="ride"?1:0,i=Math.abs(we.v);zt.wind.g.setTargetAtTime(t*(.015+i*i*.0022),e,.2),zt.wind.f.setTargetAtTime(300+i*45,e,.2),zt.tyre.g.setTargetAtTime(t*i*.007*(we.off?2.2:1),e,.1),zt.pluie.g.setTargetAtTime(t*Ve.pluie.value*.16,e,.6),zt.sea.g.setTargetAtTime(t*(.03+.42*wd*(.62+.38*Math.sin(n*.7))),e,.3)}var Ga=new W,Fa=new W,md=new tn,gd=new tn,ti=null;function zo(n,e,t,i,s=0){we.x=n,we.z=e,we.a=t,we.v=we.st=we.lx=we.ly=we.roll=we.pitch=0,we.wh=we.whv=0,we.camA=null,we.y=De(n,e)+.17,ti={t:0,dur:i,arc:s,p:ot.position.clone(),q:ot.quaternion.clone()},we.mode="fly",Yn.cacher(),document.body.classList.remove("riding")}function Ib(n){ti.t+=Math.min(n,.05);let e=Ae(ti.t/ti.dur,0,1),t=e*e*e*(e*(e*6-15)+10);Yn.camera(Fa,gd,!0);let i=Fs(0,.86,e),s=ti.p.y,r=Fa.y+(s-Fa.y)*Math.pow(1-t,1.35)+Math.sin(e*Math.PI)**2*ti.arc;ot.position.set(Ge(ti.p.x,Fa.x,i),r,Ge(ti.p.z,Fa.z,i));let o=De(ot.position.x,ot.position.z)+Ge(14,1.4,Fs(.8,1,e));ot.position.y<o&&(ot.position.y=o),Ga.set(we.x+Math.sin(we.a)*14,we.y+1.2,we.z+Math.cos(we.a)*14);let a=new tt().lookAt(ot.position,Ga,ot.up);md.setFromRotationMatrix(a),ot.position.distanceTo(Ga)<6&&md.copy(gd);let c=Fs(0,.35,e);ot.quaternion.copy(ti.q).slerp(md,c).slerp(gd,Fs(.72,1,e)),e>=1&&(we.mode="ride",ti=null,document.body.classList.add("riding"),Ba=Oa=0)}function Dg(n,e,t,i){let s=i===0&&cn(n,e,170,0)||cn(n,e,160,1)||cn(n,e,400,2);if(!s)return[n,e,t||0];let r=Math.atan2(s.s.dx,s.s.dz);t===void 0&&s.d>3&&(t=Math.atan2(n-s.x,e-s.z)),t!==void 0&&Math.cos(r-t)<0&&(r+=Math.PI);let o=Math.min(1.6,s.s.w*.22);return[s.x-Math.cos(r)*o,s.z+Math.sin(r)*o,r]}function Md(n,e,t,i){ut("#map").hidden=!0,Js();let[s,r,o]=Dg(n,e,t,i),a=Math.hypot(s-we.x,r-we.z);zo(s,r,o,Ae(2.6+a/900,3,6.5),Ae(a*.35,60,900))}function bd(n){ut("#map").hidden=!0,Js();let e=Math.hypot(n[0]-we.x,n[1]-we.z);zo(...n,Ae(2.6+e/900,3,6.5),Ae(e*.35,60,900))}function Ug(){if(we.mode!=="ride")return;let[n,e,t]=Dg(we.x,we.z,we.a);we.x=n,we.z=e,we.a=t,we.v=0}var dn=3,_s;function Lb(){let n=_s=document.createElement("canvas");n.width=Math.ceil((de.x1-de.x0)/dn),n.height=Math.ceil((de.z1-de.z0)/dn);let e=n.getContext("2d"),t=de.nx,i=new ImageData(de.nx,de.nz),s=[[222,211,189],[176,190,132],[128,160,102],[240,224,180],[120,112,104]];for(let a=0;a<de.H.length;a++){let c=de.H[a],u=c<0?[92,160,186]:s[de.G[a]],h=c<0?1+Math.max(c,-20)*.012:Ae(1+((de.H[a+1]||c)-c)*.05,.8,1.15);i.data.set([u[0]*h,u[1]*h,u[2]*h,255],a*4)}let r=document.createElement("canvas");r.width=t,r.height=de.nz,r.getContext("2d").putImageData(i,0,0),e.drawImage(r,-de.cell/dn/2,-de.cell/dn/2,t*de.cell/dn,de.nz*de.cell/dn);let o=Wm();o&&e.drawImage(o.img,(o.x0-de.x0)/dn,(o.z0-de.z0)/dn,o.size/dn,o.size/dn),e.lineCap=e.lineJoin="round";for(let[a,c]of[[1,"#5b4f3e"],[0,"#fffdf5"]])for(let u of ji)if(!(u.c>2)){e.strokeStyle=!a&&u.c===0?"#f6cf6b":c,e.lineWidth=[3.6,2,1.2][u.c]+a*1.2,e.beginPath();for(let h=0;h<u.p.length;h+=2)e.lineTo((u.p[h]-de.x0)/dn,(u.p[h+1]-de.z0)/dn);e.stroke()}}function Db(){let n=ut("#mini"),e=n.getContext("2d"),t=n.width;e.save(),e.fillStyle="#5ca0ba",e.fillRect(0,0,t,t),e.translate(t/2,t*.62),e.rotate(we.a-Math.PI),e.scale(1.5,1.5),e.drawImage(_s,-(we.x-de.x0)/dn,-(we.z-de.z0)/dn),e.restore(),e.fillStyle="#c0392b",e.strokeStyle="#fff",e.lineWidth=3,e.beginPath(),e.moveTo(t/2,t*.62-13),e.lineTo(t/2+9,t*.62+9),e.lineTo(t/2,t*.62+4),e.lineTo(t/2-9,t*.62+9),e.closePath(),e.stroke(),e.fill();let i=bi&&bi.cible();if(i){let s=i.x-we.x,r=i.z-we.z,o=we.a-Math.PI,a=1.5/dn,c=(s*Math.cos(o)-r*Math.sin(o))*a,u=(s*Math.sin(o)+r*Math.cos(o))*a,h=t/2+c,l=t*.62+u,f=h-t/2,d=l-t/2,p=Math.hypot(f,d),x=t/2-18,m=p>x?x/p:1;e.fillStyle="#f3c659",e.strokeStyle="#1c2a30",e.lineWidth=4,e.beginPath(),e.arc(t/2+f*m,t/2+d*m,11,0,7),e.stroke(),e.fill()}}var Ng;function Ag(){if(we.mode!=="ride")return;ut("#map").hidden=!1;let n=ut("#big"),e=n.getBoundingClientRect(),t=Math.min(2,devicePixelRatio);n.width=e.width*t,n.height=e.height*t;let i=n.getContext("2d"),s=Math.min(n.width/_s.width,n.height/_s.height),r=(n.width-_s.width*s)/2,o=(n.height-_s.height*s)/2;Ng={k:s,ox:r,oy:o,d:t},i.fillStyle="rgb(70,122,141)",i.fillRect(0,0,n.width,n.height),i.drawImage(_s,r,o,_s.width*s,_s.height*s);let a=h=>r+(h-de.x0)/dn*s,c=h=>o+(h-de.z0)/dn*s;i.font=`600 ${12*t}px Figtree,"Segoe UI",sans-serif`,i.textAlign="center",i.lineJoin="round";let u=[];for(let h of di){let l=a(h.x),f=c(h.z);i.fillStyle="#c0392b",i.strokeStyle="#fff",i.lineWidth=2*t,i.beginPath(),i.arc(l,f,5*t,0,7),i.fill(),i.stroke();let d=i.measureText(h.n).width,p=[l-d/2,f-20*t,l+d/2,f-6*t];u.some(x=>p[0]<x[2]&&p[2]>x[0]&&p[1]<x[3]&&p[3]>x[1])||(u.push(p),i.lineWidth=3.5*t,i.strokeText(h.n,l,f-9*t),i.fillStyle="#2b2620",i.fillText(h.n,l,f-9*t))}if(js)for(let h of js.marques()){let l=a(h.x),f=c(h.z);i.fillStyle=h.c,i.strokeStyle="#1c2a30",i.lineWidth=2.5*t,i.beginPath(),i.arc(l,f,7*t,0,7),i.fill(),i.stroke(),i.lineWidth=3.5*t,i.strokeStyle="#fff",i.strokeText(h.n,l,f+22*t),i.fillStyle="#2b2620",i.fillText(h.n,l,f+22*t)}i.save(),i.translate(a(we.x),c(we.z)),i.rotate(Math.PI-we.a),i.fillStyle="#17324a",i.strokeStyle="#fff",i.beginPath(),i.moveTo(0,-11*t),i.lineTo(7*t,8*t),i.lineTo(0,4*t),i.lineTo(-7*t,8*t),i.closePath(),i.stroke(),i.fill(),i.restore()}var di=[];function Ub(){let n=(a,c,u,h)=>{let l=de.pois.find(f=>c.test(f[1]));l&&di.push({n:a,x:l[2],z:l[3],look:u,info:h})};n("Ancienne Mosqu\xE9e du Vendredi",/^Ancienne Mosqu/,void 0,"Au bord du vieux port, elle remonte \xE0 1427."),n("Grande Mosqu\xE9e",/^Grande Mosquée$/,void 0,"La nouvelle mosqu\xE9e du Vendredi (1998), au pied de la m\xE9dina.");let e=wo.find(a=>a.k===21),t=di.find(a=>a.n==="Grande Mosqu\xE9e");e&&t&&(t.x=e.cx,t.z=e.cz),n("March\xE9 Volo-Volo",/Volovolo/i,void 0,"Le grand march\xE9 de Moroni.");let i=(a,c)=>{for(let u of[-2,0,2])for(let h of[-2,0,2])if(Ht(a+u,c+h)&1)return!1;return De(a,c)>.8},s=(a,c,u,h=34)=>{let l=null;for(let f=h;f>8&&!l;f-=2)for(let d of[0,.12,-.12,.25,-.25,.4,-.4,.6,-.6]){let[p,x]=c.monde(d*c.w,c.d/2+f);if(!i(p,x))continue;let m=!0;for(let g=2;g<f-6&&m;g+=2)for(let _ of[-.22,0,.22]){let[y,v]=c.monde(d*c.w*(1-g/f*.5)+_*g,c.d/2+f-g);Ht(y,v)&1&&(m=!1)}if(m){l=[p,x];break}}l||(l=c.monde(0,c.d/2+12)),di.push({n:a,x:c.x,z:c.z,info:u,pose:[...l,Math.atan2(c.x-l[0],c.z-l[1])]})};s("Place Badjanani",{x:25,z:38,d:0,monde:()=>[25,20]},"Le c\u0153ur de la m\xE9dina, l\xE0 o\xF9 se f\xEAtent les grands mariages.",0),di[di.length-1].pose=[27,19,Math.atan2(17.5-27,32)],s("Place de France",Fi.banqueFrance,"Le rond-point des banques, au centre-ville."),s("Banque centrale",Fi.banqueCentrale,"",34),s("Palais de Justice",Fi.justice,"",34),s("Mus\xE9e des Comores",Fi.musee,"L\u2019histoire et les objets de l\u2019archipel.",34),s("H\xF4pital El Maarouf",Fi.hopital,"Le nouvel h\xF4pital, avec son toit en vague.",84),s("Palais du Peuple",Fi.palaisPeuple,"La grande salle des assembl\xE9es, \xE0 Hamramba.",70),s("Palais Kavhiridjewo",Fi.kavhiridjewo,"Les ruines du palais des sultans du Bambao, \xE0 Iconi.",34),n("Universit\xE9",/^Université des Comores/),n("Corniche",/^Café de la Corniche/,void 0,"La route du bord de mer."),n("Gare du Nord",/^Gare du Nord/),n("Itsandra",/Itsandra Sim|^Sim Sim/,void 0,"Le village voisin, avec sa plage."),n("Iconi",/Poste d.Iconi/,void 0,"L\u2019ancienne capitale du Bambao."),n("Mvouni",/^Mvouni/),n("Hamramba",/^École Française/);let r=di.find(a=>/Volo/.test(a.n));if(r){let a=-1;for(let c=0;c<6.28;c+=.1)for(let u=10;u<125;u+=12){let h=cn(r.x+Math.cos(c)*u,r.z+Math.sin(c)*u,9,1);if(h)for(let l of[0,Math.PI]){let f=Math.atan2(h.s.dx,h.s.dz)+l,d=h.x-Math.cos(f)*1.2,p=h.z+Math.sin(f)*1.2,x=0;for(let m of Ei.stalls.h.near(d,p,50)){let g=m[0]-d,_=m[2]-p,y=Math.hypot(g,_);y<48&&(g*Math.sin(f)+_*Math.cos(f))/y>.8&&!(Ht(d+g/2,p+_/2)&1)&&(x+=1.5-y/48)}x>a&&(a=x,r.pose=[d,p,f])}}}let o=ut("#list");for(let a of di){let c=document.createElement("button");c.textContent=a.n,c.onclick=()=>a.pose?bd(a.pose):Md(a.x,a.z,a.look,a.info?0:1),o.append(c)}ut("#big").onclick=a=>{let c=a.target.getBoundingClientRect(),u=Ng,h=((a.clientX-c.left)*u.d-u.ox)/u.k*dn+de.x0,l=((a.clientY-c.top)*u.d-u.oy)/u.k*dn+de.z0;if(!(h<de.x0||h>de.x1||l<de.z0||l>de.z1)){for(let f of di)if(Math.hypot(f.x-h,f.z-l)<14*u.d/u.k*dn){if(f.pose)return bd(f.pose);h=f.x,l=f.z;break}Md(h,l)}}}var Rg,xd="";function $l(n,e){if(xd===n)return;xd=n;let t=ut("#toast");t.innerHTML="";let i=document.createElement("b");i.textContent=n,t.append(i,e||""),t.classList.add("on"),clearTimeout(Rg),Rg=setTimeout(()=>{t.classList.remove("on"),setTimeout(()=>xd="",4e3)},4200)}var Cg=new Set,vd=0;function Nb(n){if(vd+=n,ut("#kmh").textContent=Math.round(Math.abs(we.v)*3.6),vd<.12)return;vd=0,Db();let e=we.road,t="",i=750;for(let o of de.pois)if(o[0]==="q"){let a=Math.hypot(o[2]-we.x,o[3]-we.z);a<i&&o[1]!=="Moroni"&&(i=a,t=o[1])}let s=e&&e.s.n?e.s.n:"";ut("#street").textContent=s||t||"Moroni",ut("#area").textContent=s&&t?t:s?"Moroni":"";for(let o of di)o.info&&!Cg.has(o.n)&&Math.hypot(o.x-we.x,o.z-we.z)<60&&(Cg.add(o.n),$l(o.n,o.info));let r=0;for(let o=0;o<6.2;o+=.785)for(let a of[25,70,140])De(we.x+Math.cos(o)*a,we.z+Math.sin(o)*a)<0&&(r+=a===25?.3:a===70?.14:.06);wd=Math.min(1,r)}function zb(){if(!Jt.castShadow)return;let n=ot.position.y-De(ot.position.x,ot.position.z),e=Ae(45+n*1.3,58,1500),t=Jt.shadow.camera,i=Ga.set(0,0,-1).applyQuaternion(ot.quaternion);i.y=0,i.normalize();let s=ot.position.x+i.x*e*.68,r=ot.position.z+i.z*e*.68,o=2*e/Jt.shadow.mapSize.x*4;s=Math.round(s/o)*o,r=Math.round(r/o)*o;let a=De(s,r);Math.abs(t.right-e)>e*.02&&(t.left=t.bottom=-e,t.right=t.top=e,t.near=1,t.far=e*6+600,t.updateProjectionMatrix()),Jt.shadow.normalBias=Ae(e*.0016,.05,1.2),Jt.target.position.set(s,a,r),Jt.position.copy(Vs).multiplyScalar(e*3+200).add(Jt.target.position),Jt.target.updateMatrixWorld()}var Ha=!1,Ql=0;function Fb(){let n=Date.now()+(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&+Lr.get("decal")||0)*6e4,e=F0(n),t=ut("#bande"),i=ut("#priere");if(e&&e.bientot){let s=e.bientot,r=Math.max(1,Math.ceil((s.debut-n)/6e4));t.textContent=`La pri\xE8re de ${s.nom} commence dans ${r} min (${Ao(s.debut)}, ${Ta()}). Le jeu s\u2019arr\xEAtera \xE0 ce moment-l\xE0 pour que chacun aille prier, et reprendra vers ${Ao(s.fin)}.`,t.hidden=!1}else t.hidden=!0;document.body.classList.toggle("bande",!t.hidden),Ha=!!(e&&e.ferme),i.hidden=!Ha;for(let s of["#ecop","#fxp","#map","#act"])ut(s).inert=Ha;if(Ha){let s=e.ferme;ut("#pr-t").textContent=`C\u2019est l\u2019heure de la pri\xE8re de ${s.nom}`,ut("#pr-m").innerHTML="",ut("#pr-m").append("Va prier, le jeu est en pause jusqu\u2019\xE0 ",Object.assign(document.createElement("b"),{textContent:Ao(s.fin)}),`, ${Ta()}.`);for(let o in es)es[o]=0;zt.c&&zt.c.state==="running"&&zt.c.suspend()}else zt.c&&zt.c.state==="suspended"&&document.hasFocus()&&zt.c.resume()}var Wa=null;function Zl(n){if((n==="*"||n==="matiere")&&Wa!==rt.matiere){let e={...lt};Wa=rt.matiere,Xf(Wa),_n.traverse(t=>{for(let i in e)t.material===e[i]&&(t.material=lt[i]),t.customDepthMaterial===e[i]&&(t.customDepthMaterial=lt[i])})}if(n==="*"||n==="ombres"){let e=rt.ombres?rf:fa;Vn.shadowMap.type!==e&&(Vn.shadowMap.type=e,Jt.shadow.needsUpdate=!0,_n.traverse(t=>{if(t.material)for(let i of[].concat(t.material))i.needsUpdate=!0}))}}var Bb=new W(-2500,1750,1500),Ob=new W(420,60,-60),Pg=0,Ed=0,Jl=0,Ig=0,Hb=0;function zg(n){requestAnimationFrame(zg);let e=(n-Ed)/1e3;if(Ed=n,n-Ql>1e3&&(Ql=n,Fb()),Ha)return;if(we.mode==="load"){if(n-Ig<130)return;Ig=n}let t=Ae(e,.001,we.mode==="load"?.2:.05);we.t+=t,sn.time.value=we.t,Fg(t),Ab(Math.min(e,.25))}function Fg(n){if(sn.wave.value<Jl&&(sn.wave.value=Math.min(Jl,sn.wave.value+n*Math.max(260,(Jl-sn.wave.value)*1.4))),we.mode==="load"){Pg+=n;let s=1-Math.exp(-Pg*.03);ot.position.copy(Bb).lerp(Ga.set(-900,760,620),s),ot.lookAt(Ob)}else we.mode==="fly"&&Ib(n);if(we.mode==="ride"){let s=Math.ceil(n/.02);for(let r=0;r<s;r++)Yn.ride(n/s);Yn.poser(),Yn.camera(ot.position,ot.quaternion),Nb(n)}js&&(js.update(n,we.t),bi.update(n,we.t),Ir.update(n),Va.update(n));let e=ot.position.y-Math.max(0,De(ot.position.x,ot.position.z)),t=we.mode==="ride"?.12:Ae(e*.05,.3,20);if(Math.abs(ot.near-t)>t*.1&&(ot.near=t,ot.updateProjectionMatrix()),Yl.position.copy(ot.position),ka.position.x=ot.position.x,ka.position.z=ot.position.z,we.mode!=="load"){let s=we.mode==="ride"||ti&&ti.t/ti.dur>.45;if(rg(we.x,we.z,jl[jt].R,s),s&&lg(we.x,we.z),Zs.update(n,we.x,we.z,we.t,we,we.mode==="fly"&&ti.t<.1),Ei.wires.visible=e<120,we.mode==="ride"){let r=[9e3,7e3,6e3,5e3,4e3,3e3][jt];for(let a of Ia)a.visible=a.boundingSphere.center.distanceTo(ot.position)<r;let o=[9e3,6e3,4200,3e3,2300,1800][jt];for(let a of ba){let c=a.geometry.boundingSphere;a.visible=c.center.distanceTo(ot.position)-c.radius<(a.userData.det?260:o)}}else{for(let r of Ia)r.visible=!0;for(let r of ba)r.visible=!r.userData.det||e<250}Ei.boats.position.y=Math.sin(we.t*1.1)*.08,Ei.dhows.position.y=Math.sin(we.t*.8)*.12}we.mode!=="load"&&qm(ot.position.x,ot.position.z,e<600),ki.update(n,{S:we,traffic:Zs,stalls:Ei&&Ei.stalls,h:e,onSlope:Vl}),(++Hb%[1,1,2,2,3,3][jt]===0||ki.update.pas)&&(zb(),Jt.shadow.needsUpdate=!0,ki.update.pas=!1),Pb(we.t),ot.updateMatrixWorld(),Ve.sunV.value.copy(Vs).transformDirection(ot.matrixWorldInverse);let i=Ve.mouille.value>.15&&we.mode==="ride"?De(we.x,we.z)+.19:wd>.02&&e<60?0:null;rt.reflets&&we.mode==="ride"&&i!==null?Rm(Vn,_n,ot,i,[...Yn.meshes(),Ei.wires,...ki.cacher,...i?[]:[ka]],jt<2?.5:.33,i?170:420):Ve.refOn.value=0,Im(Vn,_n,ot,Vs,Math.abs(we.v),we.t,jt,we.mode==="load"),Vi&&Vi.image(n)}var yd=()=>new Promise(n=>{let e=new MessageChannel;e.port1.onmessage=n,e.port2.postMessage(0)}),Pr=()=>new Promise(n=>{let e=0,t=()=>e++||n();requestAnimationFrame(t),setTimeout(t,120)});function _d(){let n=Sr();ut("#prlieu").textContent="Lieu des pri\xE8res : "+(n.choisi?n.geo?"ma position":n.nom:"\xE0 choisir")}async function kb(){H0()&&Qf(()=>{Ql=0,_d()}),_d(),ut("#prlieu").onclick=()=>Qf(()=>{Ql=0,_d()}),Vn=new zc({canvas:ut("#view"),antialias:!0,powerPreference:"high-performance"}),Vn.shadowMap.enabled=!0,Vn.shadowMap.type=fa,Vn.toneMapping=af,Vn.toneMappingExposure=1.02,Vn.info.autoReset=!0,_n=new zs,_n.fog=new Fc(Sb,6e-5),ot=new wn(68,1,8,6e4),Jt=new el("#ffe9c8",3.5),Jt.castShadow=!1,Jt.shadow.autoUpdate=!1,dd=new Qc("#bcd7f2","#a8967a",1.8),_n.add(Jt,Jt.target,dd),Kl(jt),Sm(jt),yo(),await gm(t=>$s(t*.22,"Le relief de Ngazidja")),$s(.24,"La photo vue du ciel"),await Vm(Vn),i0(),y0(),xm(),Wa=rt.matiere,Xf(Wa),b0(_n),Yl=w0(),ka=T0(),_n.add(Yl,ka),ki=S0({renderer:Vn,scene:_n,camera:ot,sun:Jt,hemi:dd,ciel:Yl}),$s(.3,"Les rues"),requestAnimationFrame(t=>{Ed=t,zg(t)}),await Pr(),await Pr(),document.body.classList.add("seen"),_0(),await yd(),M0(_n),await Pr();let n=performance.now();for(let t of v0(_n))Jl=t.d,$s(.35+t.p*.4,`${Math.round(t.p*de.nb).toLocaleString("fr-FR")} b\xE2timents`),performance.now()-n>45&&(await yd(),n=performance.now());Am(vm(),de.x0,de.z0),await Pr();for(let t of sg(_n,Vn))$s(.76+t*.16,"Cocotiers et manguiers"),performance.now()-n>45&&(await yd(),n=performance.now());if($s(.94,"March\xE9s, taxis et bateaux"),await Pr(),Ei=cg(_n),Zs=new Gl(_n),Ir=yg({snd:zt,S:we,traffic:Zs,stalls:Ei.stalls,heure:()=>ki.heure,nuit:()=>Ve.nuit?Ve.nuit.value:0}),Yn=pg({S:we,keys:es,entree:Dt,toast:$l,scene:_n,traffic:Zs,makeBike:Rb,son:Ir}),Yn.mouille(()=>Ve.mouille.value),ki.preparer(),ki.poserLampes([...Ei.lampes,...f0]),ki.creerFaisceaux(25),Lb(),Ub(),Cb(),Vi=Lm(Zl,()=>jt,()=>ki.pleuvoir()),ut("#fxb").onclick=()=>{ut("#map").hidden=!0,Vi.ouvrir()},Zl("*"),js=dg({scene:_n,S:we,keys:es,toast:$l,places:di,recommence:()=>Yn.changer("velo")}),bi=xg({scene:_n,S:we,eco:js,places:di,toast:$l,conduite:Yn,son:Ir,keys:es,secours:Ug,aller:(t,i,s)=>{ut("#map").hidden=!0,Js(),zo(t,i,s,4,160)}}),bi.cache){let t=document.createElement("button");t.textContent="Voiture d\u2019essai (douane)",t.onclick=()=>bi.cache.yAller(),ut("#list").prepend(t)}if(js.brancher(bi),Va=Mg({snd:zt,S:we,traffic:Zs,stalls:Ei.stalls,camera:ot,enTaxi:()=>In[we.veh].type==="auto",sansClient:()=>!bi.job}),bi.surMerci=()=>Va.reagir("merci",14),bi.lieu){let t=bi.lieu,i=document.createElement("button");i.textContent="Garage",i.onclick=()=>bd(t.pose),ut("#list").insertBefore(i,ut("#list").children[3]||null)}$s(.98,"On descend"),await Pr();let e=Vb();for(Lr.has("pos")&&(e=Lr.get("pos").split(",").map(Number));sn.wave.value<3200;)await Pr();$s(1),document.body.classList.add("ready"),we.mode="fly",Jt.castShadow=!!jl[jt].sh,Lr.has("pos")?zo(...e,.2):zo(...e,8.5),window.G={S:we,eco:js,amb:ki,FX:rt,FXU:Ve,appliquerFX:Zl,syncU:yo,props:Ei,camera:ot,renderer:Vn,scene:_n,W:de,goTo:Md,PLACES:di,keys:es,tick:Fg,TIERS:jl,setTier:Kl,get tier(){return jt},landmarks:wo,lieux:Fi,nearRoad:cn,flyTo:zo,traffic:Zs,occAt:Ht,far:Ia,ride:t=>Yn.ride(t),vehicule:t=>Yn.changer(t),cond:Yn,garage:bi,sons:Ir,voix:Va,snd:zt,entree:Dt,obstacles:La,buildings:Ji,roads:ji,ground:De}}function Vb(){let n=wo.find(o=>o.k===20),e=null,t=-1e9;for(let o=0;o<6.28;o+=.13)for(let a of[40,50,60,75,90,105]){let c=cn(n.cx+Math.cos(o)*a,n.cz+Math.sin(o)*a,14,1);if(!c)continue;let u=Math.atan2(n.cx-c.x,n.cz-c.z),h=Math.atan2(c.s.dx,c.s.dz);Math.cos(h-u)<0&&(h+=Math.PI);let l=0;for(let p=.1;p<.85;p+=.05)Ht(Ge(c.x,n.cx,p),Ge(c.z,n.cz,p))&1&&l++;let f=Math.hypot(n.cx-c.x,n.cz-c.z),d=Math.cos(h-u)*7-l*.6-(f<32?3:0)-(c.s.c,0);d>t&&(t=d,e=[c.x,c.z,h])}let[i,s,r]=e;return[i-Math.cos(r)*1.2,s+Math.sin(r)*1.2,r]}kb().catch(n=>{console.error(n),ut("#step").textContent=/WebGL/i.test(n.message)?"Ce navigateur ne sait pas afficher la 3D. Essaie avec Chrome ou Safari \xE0 jour.":"Le chargement a \xE9chou\xE9. V\xE9rifie ta connexion et recharge la page.",ut("#bar").style.display="none"})});export default Gb();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

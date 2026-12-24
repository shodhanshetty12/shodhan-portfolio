// bounds.js – shared pose envelopes and per-form special modes
const modeBounds=[[1.0939,0.0272,-1.9937,0.9804,1.5037,0.5676,0.9752,1.5021,0.5899,0.9553,1.4998,0.6333,0.9186,1.4932,0.6872,0.8033,1.4116,0.8048,0.0236,1.8993,1.3253,0.0236,1.8993,1.3253,0.0236,1.8993,1.3253,-0.0142,1.8987,1.3269,-0.0142,1.8987,1.3269,-0.0142,1.8987,1.3269,-0.0176,1.9164,1.3251,-0.0299,1.9237,1.3159,-0.6408,1.3374,0.7119,-0.7005,1.2124,0.6228,-0.7005,1.2124,0.6228,-1.3948,0.3281,-2.5333,-1.3948,0.3281,-2.5333,-1.3943,0.3228,-2.5363,-1.3943,0.3228,-2.5363,-1.3943,0.3228,-2.5363,-1.3218,0.0062,-2.6334,-1.3176,0.0074,-2.6375,-1.2677,0.0053,-2.6702,-1.2282,0.0094,-2.6886,-0.4477,0.2422,-2.8335,-0.1186,0.0249,-2.8463,0.1326,0.0186,-2.8274,0.3898,0.0086,-2.7515,0.6443,0.1047,-2.6333,0.8055,0.129,-2.5246,0.939,-0.0168,-2.3899,1.0321,-0.0123,-2.2591,1.0596,-0.0107,-2.1943,1.0859,0.0139,-2.0787,0,-0.2445,0,0,2.6536,0],[0.8516,1.1284,0.2038,0.8472,1.0866,0.2652,0.835,1.1292,0.3076,0.8313,1.1385,0.3175,0.0634,1.6089,1.352,0.0634,1.6089,1.352,0.0634,1.6089,1.352,0.0506,1.613,1.3592,0.0403,1.6139,1.3621,0.0099,1.7434,1.3638,-0.0124,1.729,1.3628,-0.0177,1.7462,1.3612,-0.0177,1.7462,1.3612,-0.0303,1.7523,1.3515,-0.8777,1.1822,0.3662,-0.8777,1.1822,0.3662,-0.8777,1.1822,0.3662,-0.8777,1.1822,0.3662,-0.8777,1.1822,0.3662,-0.7977,0.2508,-1.233,-0.6579,0.2808,-1.8884,-0.6579,0.2808,-1.8884,-0.5705,0.2455,-2.0132,-0.5705,0.2455,-2.0132,-0.0919,0.0327,-2.3733,-0.0919,0.0327,-2.3733,-0.0758,0.0326,-2.3771,-0.0758,0.0326,-2.3771,0.1466,0.0282,-2.354,0.1466,0.0282,-2.354,0.1466,0.0282,-2.354,0.1466,0.0282,-2.354,0.1515,0.029,-2.3497,0.1538,0.0299,-2.3458,0.2622,0.0821,-2.066,0.8481,1.1561,0.1676,0,-0.0337,0,0,2.3236,0],[0.6819,0.6558,0.3224,0.6819,0.6558,0.3224,0.6811,0.6543,0.3263,0.6542,0.6708,0.3927,0.1072,1.6587,1.2681,0.0875,1.6688,1.2898,0.0743,1.6457,1.2992,0.0577,1.6225,1.3067,0.0228,1.5769,1.3155,-0.0148,1.5542,1.3207,-0.0273,1.5556,1.3202,-0.0535,1.5577,1.3147,-0.0689,1.5649,1.3069,-0.0712,1.5715,1.3053,-0.0984,1.6268,1.2748,-0.6445,0.5599,0.4155,-0.8032,-0.0036,0.0717,-0.8032,-0.0036,0.0717,-1.141,-0.0537,-1.9047,-1.141,-0.0537,-1.9047,-1.0272,-0.0597,-2.3795,-0.9678,0.0012,-2.5084,-0.9066,0.0529,-2.5958,-0.8315,0.105,-2.6717,-0.7466,0.152,-2.7328,-0.6094,0.2071,-2.7957,-0.4882,0.2364,-2.8269,-0.2767,0.2421,-2.8458,-0.2591,0.2436,-2.8453,-0.2591,0.2436,-2.8453,-0.2591,0.2436,-2.8453,-0.0801,0.2515,-2.7149,-0.0801,0.2515,-2.7149,0.6023,0.1627,-1.8506,0.6023,0.1627,-1.8506,0.6472,0.2377,-1.6846,0,-0.1352,0,0,2.3604,0],[0.8612,1.0915,0.4224,0.8591,1.1431,0.4394,0.8577,1.1533,0.4435,0.8488,1.1566,0.4629,0.8488,1.1566,0.4629,0.0638,1.9679,1.2667,0.0638,1.9679,1.2667,0.0523,1.9727,1.2726,0.0425,1.9743,1.2756,0.0305,1.9733,1.2768,0.0208,1.97,1.2757,0.0092,1.9633,1.2722,0.0092,1.9633,1.2722,0.0092,1.9633,1.2722,-0.8831,1.2083,0.5046,-0.8831,1.2083,0.5046,-0.8831,1.2083,0.5046,-0.8831,1.2083,0.5046,-0.8831,1.2083,0.5046,-0.7977,0.2508,-1.233,-0.6579,0.2808,-1.8884,-0.6579,0.2808,-1.8884,-0.5705,0.2455,-2.0132,-0.5705,0.2455,-2.0132,-0.0919,0.0327,-2.3733,-0.0919,0.0327,-2.3733,-0.0758,0.0326,-2.3771,-0.0758,0.0326,-2.3771,0.1466,0.0282,-2.354,0.1466,0.0282,-2.354,0.1466,0.0282,-2.354,0.1466,0.0282,-2.354,0.1515,0.029,-2.3497,0.1538,0.0299,-2.3458,0.2622,0.0821,-2.066,0.8592,1.0866,0.4055,0,-0.0337,0,0,2.3475,0],[0.9037,1.0993,0.4615,0.9032,1.0983,0.4676,0.9032,1.0983,0.4676,0.8996,1.0923,0.4767,0.8529,1.1139,0.5419,0.0644,1.838,1.276,0.0553,1.8187,1.2819,0.0425,1.8228,1.2892,0.0322,1.8238,1.2921,0.0229,1.823,1.2924,0.0226,1.8267,1.2924,0.0127,1.8201,1.2902,-0.0139,1.9762,1.279,-0.8949,1.1875,0.5861,-0.9029,1.1994,0.5784,-0.9029,1.1994,0.5784,-0.9115,1.2126,0.5629,-0.9179,1.2232,0.5417,-0.9201,1.2276,0.5171,-0.722,0.247,-1.7967,-0.7,0.2777,-1.8745,-0.6961,0.2748,-1.8817,-0.6191,0.2426,-2.0038,-0.4114,0.2314,-2.1798,-0.152,0.0299,-2.3802,-0.152,0.0299,-2.3802,-0.1359,0.0299,-2.3845,-0.1359,0.0299,-2.3845,0.0881,0.0276,-2.3666,0.2062,0.0285,-2.3416,0.2062,0.0285,-2.3416,0.2062,0.0285,-2.3416,0.211,0.0292,-2.3372,0.211,0.0292,-2.3372,0.3171,0.0778,-2.0515,0.9019,1.1009,0.4479,0,-0.0337,0,0,2.3558,0],[0.9047,1.0986,0.4899,0.9041,1.0978,0.496,0.9041,1.0978,0.496,0.8906,1.1518,0.5219,0.8866,1.1638,0.5279,0.0366,1.6392,1.3665,0.0259,1.628,1.3737,0.0259,1.628,1.3737,0.0259,1.628,1.3737,0.0012,1.646,1.3759,0.0012,1.646,1.3759,-0.0177,1.6224,1.3717,-0.0177,1.6224,1.3717,-0.0313,1.645,1.3629,-0.9155,1.2237,0.5686,-0.9155,1.2237,0.5686,-0.9155,1.2237,0.5686,-0.9155,1.2237,0.5686,-0.9155,1.2237,0.5686,-0.6832,0.2494,-1.8163,-0.6832,0.2494,-1.8163,-0.6832,0.2494,-1.8163,-0.5928,0.2185,-1.9376,-0.4597,0.1818,-2.0811,-0.4597,0.1818,-2.0811,-0.4597,0.1818,-2.0811,-0.2575,0.1414,-2.1484,-0.0962,0.1193,-2.1718,0.1254,0.0986,-2.1424,0.1254,0.0986,-2.1424,0.2291,0.0902,-2.1025,0.2291,0.0902,-2.1025,0.2572,0.0836,-2.0726,0.2622,0.0821,-2.066,0.2622,0.0821,-2.066,0.8783,1.1189,0.286,0,-0.0337,0,0,2.3553,0],[0.8331,1.0711,0.3809,0.8317,1.0971,0.3963,0.8317,1.0971,0.3963,0.8234,1.0984,0.4162,0.8234,1.0984,0.4162,0.0634,1.8439,1.3001,0.0634,1.8439,1.3001,0.0515,1.8442,1.3067,0.0425,1.8429,1.3096,0.0305,1.8416,1.3104,0.0208,1.8423,1.3087,0.0208,1.8423,1.3087,0.0087,1.8399,1.3039,0.0087,1.8399,1.3039,-0.8607,1.1412,0.4614,-0.8607,1.1412,0.4614,-0.8607,1.1412,0.4614,-0.8607,1.1412,0.4614,-0.8607,1.1412,0.4614,-0.6832,0.2494,-1.8163,-0.6832,0.2494,-1.8163,-0.6832,0.2494,-1.8163,-0.5928,0.2185,-1.9376,-0.4597,0.1818,-2.0811,-0.4597,0.1818,-2.0811,-0.4597,0.1818,-2.0811,-0.2575,0.1414,-2.1484,-0.0962,0.1193,-2.1718,0.1254,0.0986,-2.1424,0.1254,0.0986,-2.1424,0.2291,0.0902,-2.1025,0.2291,0.0902,-2.1025,0.2572,0.0836,-2.0726,0.2622,0.0821,-2.066,0.2622,0.0821,-2.066,0.8235,1.054,0.2879,0,-0.0337,0,0,2.2589,0],[0.8728,1.1013,0.415,0.8724,1.1002,0.4211,0.8724,1.1002,0.4211,0.8567,1.1521,0.4497,0.8522,1.1636,0.4565,0.0366,1.4022,1.3892,0.0366,1.4022,1.3892,0.0259,1.3904,1.3953,0.0221,1.4113,1.3961,0.0012,1.4082,1.3991,0.0012,1.4082,1.3991,-0.0194,1.4061,1.3937,-0.0194,1.4061,1.3937,-0.0313,1.4084,1.3862,-0.8961,1.2196,0.4987,-0.8961,1.2196,0.4987,-0.8961,1.2196,0.4987,-0.8961,1.2196,0.4987,-0.8961,1.2196,0.4987,-0.7977,0.1538,-1.233,-0.6579,0.1838,-1.8884,-0.6579,0.1838,-1.8884,-0.5705,0.1485,-2.0132,-0.5705,0.1485,-2.0132,-0.0919,-0.0643,-2.3733,-0.0919,-0.0643,-2.3733,-0.0758,-0.0644,-2.3771,-0.0758,-0.0644,-2.3771,0.1466,-0.0688,-2.354,0.1466,-0.0688,-2.354,0.1466,-0.0688,-2.354,0.1466,-0.0688,-2.354,0.1515,-0.068,-2.3497,0.1538,-0.0671,-2.3458,0.2622,-0.0149,-2.066,0.8725,1.1021,0.4113,0,-0.078,0,0,2.3361,0]]
;
// model.js
// GLB reader for the supplied gojira.glb. Matrices are column-major.
function product(a,b,out=new Float32Array(16),offset=0){
 for(let i=0;i<16;i+=4)for(let k=0;k<4;k++)
  out[offset+i+k]=a[k]*b[i]+a[k+4]*b[i+1]+a[k+8]*b[i+2]+a[k+12]*b[i+3]
 return out
}
function transform(n){
 if(n.matrix)return n.matrix
 const [x,y,z,w]=n.rotation||[0,0,0,1],[a,b,c]=n.scale||[1,1,1],[u,v,d]=n.translation||[0,0,0]
 return [(1-2*y*y-2*z*z)*a,2*(x*y+w*z)*a,2*(x*z-w*y)*a,0,
  2*(x*y-w*z)*b,(1-2*x*x-2*z*z)*b,2*(y*z+w*x)*b,0,
  2*(x*z+w*y)*c,2*(y*z-w*x)*c,(1-2*x*x-2*y*y)*c,0,u,v,d,1]
}
function parseModel(data){
 const header=new DataView(data),len=header.getUint32(12,true)
 const json=JSON.parse(new TextDecoder().decode(new Uint8Array(data,20,len)))
 const base=28+len, nodes=json.nodes,skin=json.skins[0],anim=json.animations[0]
 function read(i){
  const acc=json.accessors[i],v=json.bufferViews[acc.bufferView],Type=({5126:Float32Array,5123:Uint16Array,5125:Uint32Array})[acc.componentType]
  return new Type(data,base+(v.byteOffset||0)+(acc.byteOffset||0),acc.count*({SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16})[acc.type])
 }
 const textures=json.images.map(img=>{
  const v=json.bufferViews[img.bufferView],bytes=new Uint8Array(data,base+v.byteOffset,v.byteLength)
  let binary=''
  for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384))
  return 'data:'+img.mimeType+';base64,'+btoa(binary)
 })
 const tracks=anim.channels.map(({target,sampler})=>{
  const {input,output}=anim.samplers[sampler],q=target.path==='rotation'
  const value=nodes[target.node][target.path]=new Float32Array(q?4:3)
  return {q,value,time:read(input),keys:read(output)}
 })
 const duration=Math.max(...tracks.map(s=>s.time.at(-1)))
 const bind=read(skin.inverseBindMatrices),bones=new Float32Array(16*skin.joints.length)
 const inv=skin.joints.map((_,i)=>bind.subarray(16*i,16*i+16))
 for(const n of nodes){n.world=new Float32Array(16);for(const i of n.children||[])nodes[i].parent=n}
 function update(t,lift=0,spread=0,bend=0,jaw=0,step=null,unfurl=0,sink=0){
  for(const {q,time,keys,value} of tracks){
   let l=0,r=time.length-1
   while(r-l>1){const m=(l+r)>>1;if(time[m]<=t)l=m;else r=m}
   const s=value.length,f=Math.max(0,Math.min(1,(t-time[l])/(time[r]-time[l])||0))
   let a=1-f,b=f
   if(q){
    let dot=0
    for(let i=0;i<4;i++)dot+=keys[4*l+i]*keys[4*r+i]
    if(Math.abs(dot)<.9995){
     const ang=Math.acos(Math.abs(dot)),den=Math.sin(ang)
     a=Math.sin(a*ang)/den;b=Math.sin(b*ang)/den
    }
    if(dot<0)b=-b
   }
   for(let i=0;i<s;i++)value[i]=a*keys[s*l+i]+b*keys[s*r+i]
   if(q){const mag=Math.hypot(...value)||1;for(let i=0;i<4;i++)value[i]/=mag}
  }
  for(let id=0;id<nodes.length;id++){
   const n=nodes[id]
   if(n.parent)product(n.parent.world,transform(n),n.world)
   else n.world.set(transform(n))
   // Lift the chest six degrees, keeping the head level and feet anchored.
   let rx=id===17?-.24*lift:id>=18&&id<=20?-.37*lift:id===21?-.46*lift:id===15?bend:id===22?jaw:0
   if(sink){
    if(id===105||id===121)rx-=.26*sink
    if(id===106||id===122)rx+=.49*sink
    if(id===107||id===123)rx-=.23*sink
    if(id===12)n.world[13]-=.097*sink
   }
   if(id===13)rx-=.052
   if(id===15)rx-=.061
   if(id===19||id===20)rx+=.044
   if(step!==null){
    const side=id>=121?-1:1,phase=step+(side<0?Math.PI:0)
    const lift=Math.max(0,Math.cos(phase)),hip=-.18*Math.sin(phase)-.18*lift,knee=.41*lift
    if(id===105||id===121)rx+=hip
    if(id===106||id===122)rx+=knee
    if(id===107||id===123)rx-=hip+knee
    if(id===26||id===47)rx+=(id===26?1:-1)*.19*Math.sin(step)
    if(id===12){n.world[12]+=.046*Math.sin(step);n.world[13]+=.018*Math.cos(step*2)}
    if(id===105||id===121){n.world[13]+=.055*lift-.018*Math.cos(step*2);n.world[12]-=.036*Math.sin(step)}
   }
   const release=unfurl
   const finger=id>51?id-21:id
   const fan=({32:-.16,35:.13,38:.025,43:-.10}[finger]||0)*release
   const rz=id===26?spread:id===47?-spread:(id>51?-fan:fan)
   if(rx||rz){
    const m=n.world,c=Math.cos(rx||rz),s=Math.sin(rx||rz)
    for(let j=0;j<12;j+=4){
     const k=j+(rx?1:0),v=m[k],w=m[k+1]
     m[k]=c*v-s*w;m[k+1]=s*v+c*w
    }
   }
  }
  skin.joints.forEach((id,i)=>product(nodes[id].world,inv[i],bones,i*16))
 }
 const prim=json.meshes[0].primitives[0],attr=prim.attributes
 const wave=new Float32Array(read(attr.POSITION).length/3)
 const ids=read(attr.JOINTS_0),wt=read(attr.WEIGHTS_0)
 for(let v=0;v<wave.length;v++)for(let j=4*v;j<4*v+4;j++){
  const id=skin.joints[ids[j]]
  wave[v]+=wt[j]*(id>=67&&id<=104?(104-id)*.016:id>=12&&id<=24?Math.min(1,.6+(id-12)*.044):id>=105?.61:.81)
 }
 // Bake a dorsal mask in a fixed reference pose so it follows the skin.
 update(2.63,0,0,.061)
 const pos=read(attr.POSITION),ridge=new Float32Array(wave.length)
 for(let i=0;i<wave.length;i++){
  let x=0,y=0,z=0
  for(let b=i*4;b<i*4+4;b++){
   const j=ids[b]*16,w=wt[b],x0=pos[i*3],y0=pos[i*3+1],z0=pos[i*3+2]
   x+=w*(x0*bones[j]+y0*bones[j+4]+z0*bones[j+8]+bones[j+12])
   y+=w*(x0*bones[j+1]+y0*bones[j+5]+z0*bones[j+9]+bones[j+13])
   z+=w*(x0*bones[j+2]+y0*bones[j+6]+z0*bones[j+10]+bones[j+14])
  }
  const border=z<-.79?.14+.23*(z+2.15):z<-.37?.46+1.94*(z+.79):z<.32?1.275+.84*(z+.37):1.855+.129*(z-.32)
  const center=z<-.71?1:Math.max(0,Math.min(1,(.39-Math.abs(x))*9))
  ridge[i]=i>=json.plateStart?.83:center*Math.max(0,Math.min(1,(y-border)/(z<-.79?.045:.114)))
 }
 function lips(){return [[21,.253,11.46,7.81],[22,.243,11.13,7.59]].map(([id,x,y,z])=>{const k=skin.joints.indexOf(id)*16;return [0,1,2].map(i=>bones[k+i]*x+bones[k+i+4]*y+bones[k+i+8]*z+bones[k+i+12])})}
 return {bodyCount:json.bodyCount,lips,wave,ridge,textures,bones,update,duration,nodes,position:read(attr.POSITION),normal:read(attr.NORMAL),uv:read(attr.TEXCOORD_0),tangent:read(attr.TANGENT),joint:read(attr.JOINTS_0),weight:read(attr.WEIGHTS_0),index:read(prim.indices)}
}

;
// gpu.js
// One skinned draw call. Each joint occupies four texels in the float palette.
function gpu(gl,m,images){
 const program=gl.createProgram()
 function compile(type,source){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,'#version 300 es\nprecision highp float;\n'+source)
  gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(program,shader)
 }
 compile(gl.VERTEX_SHADER,`
 layout(location=0) in vec3 pos;
 layout(location=1) in vec3 norm;
 layout(location=2) in vec4 tangent;
 layout(location=3) in vec2 uv;
 layout(location=4) in vec4 joints;
 layout(location=5) in vec4 weights;
 layout(location=6) in float along;out float dist;layout(location=7) in float ridge;out float plate;
 uniform highp sampler2D palette;
 uniform mat3 camera;
 uniform vec3 framing;
 out vec2 tex;
 out vec3 N;
 out vec4 T;
 mat4 joint(float id){
  int j=int(id);
  return mat4(texelFetch(palette,ivec2(0,j),0),texelFetch(palette,ivec2(1,j),0),
              texelFetch(palette,ivec2(2,j),0),texelFetch(palette,ivec2(3,j),0));
 }
 void main(){
  mat4 skin=weights.x*joint(joints.x)+weights.y*joint(joints.y)+weights.z*joint(joints.z)+weights.w*joint(joints.w);
  vec3 p=camera*(skin*vec4(pos,1.)).xyz;
  gl_Position=vec4(p.xy*framing.z+framing.xy,-p.z*.19,1.);
  N=normalize(camera*mat3(skin)*norm);
  T=vec4(normalize(camera*mat3(skin)*tangent.xyz),tangent.w);
  tex=uv;dist=along;plate=ridge;
 }`)
 compile(gl.FRAGMENT_SHADER,`
 in vec2 tex;in float dist;in float plate;uniform float charge;uniform bool thermal;uniform bool rose;
 in vec3 N;
 in vec4 T;
 out vec4 color;
 uniform sampler2D baseMap,ormMap,emissionMap,normalMap;
 void main(){
  vec3 base=texture(baseMap,tex).rgb;
  vec3 orm=texture(ormMap,tex).rgb;
  vec3 glow=texture(emissionMap,tex).rgb;
  vec3 z=normalize(N), x=normalize(T.xyz-z*dot(T.xyz,z));
  vec3 n=normalize(mat3(x,cross(z,x)*T.w,z)*(texture(normalMap,tex).xyz*2.-1.));
  vec3 L=normalize(vec3(-.68,.86,.62));
  float key=max(dot(n,L),0.);
  float edge=pow(1.-clamp(z.z,0.,1.),2.);
  float sky=max(0.,dot(n,normalize(vec3(.9,.55,-.5))));
  float rough=orm.g*.163636;
  float spec=pow(max(0.,dot(n,normalize(L+vec3(0,0,1)))),mix(95.,18.,rough));
  vec3 lit=base*(vec3(.46,.59,.83)+vec3(1.55,1.63,1.78)*key)*(.35+.65*orm.r);
  lit+=vec3(.06,.37,.94)*(sky*.65+edge*.62)*(.45+orm.r*.55);
  lit+=vec3(.65,.81,1.)*spec*(.25+.28*orm.b);
  float pulse=charge<0.?1.:.04+smoothstep(dist-.07,dist+.04,charge)*3.8;
  lit+=glow*1.55*pulse;
  if(charge>=0.)lit+=vec3(.04,.40,1.)*exp(-45.*abs(charge-dist))*min(1.,glow.b*6.);
  if(rose){
   float mask=step(.5,tex.x)*smoothstep(.025,.24,base.r-max(base.g,base.b)*.94);
   float energy=max(plate*(.38+1.35*base.r),max(glow.b*.78,mask*.65));
   float f=min(1.08,energy*(.64+.13*pulse));
   lit=base*vec3(.91,.99,1.13)*(.53+1.32*key)+vec3(.26,.48,.79)*(sky*.5+edge*.44)
       +vec3(1.37*f,.15*f+.31*f*f,.68*f+.21*f*f)+vec3(.68,.82,1.)*spec*.56;
  }
  if(thermal){
   float seams=smoothstep(.075,.38,1.-orm.r)*(.32+.68*smoothstep(.11,.34,base.r));
   float ember=max(plate*(.25+.82*base.r+.19*(1.-orm.r)),glow.b*(.34+.65*plate));
   float f=(ember+.39*seams+.06)*charge;
   lit=base*vec3(1.22,.91,.76)*(.43+1.49*key)*(.15+.85*orm.r)
       +vec3(.79,.225,.047)*(edge*.39+sky*.4)*charge
       +vec3(2.04*f,.75*f*f+.24*f,.18*f*f*f)+vec3(1.,.52,.21)*spec*.47;
  }
  color=vec4(lit,1.);
 }`)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 const vao=gl.createVertexArray(),textures=[]
 gl.bindVertexArray(vao)
 const loc=name=>gl.getUniformLocation(program,name)
 function buffer(target,data){
  gl.bindBuffer(target,gl.createBuffer());gl.bufferData(target,data,gl.STATIC_DRAW)
 }
 ;[m.position,m.normal,m.tangent,m.uv,m.joint,m.weight,m.wave,m.ridge].forEach((a,i)=>{
  buffer(gl.ARRAY_BUFFER,a);gl.enableVertexAttribArray(i)
  gl.vertexAttribPointer(i,[3,3,4,2,4,4,1,1][i],i===4?gl.UNSIGNED_SHORT:gl.FLOAT,false,0,0)
 })
 buffer(gl.ELEMENT_ARRAY_BUFFER,m.index)
 ;['baseMap','ormMap','emissionMap','normalMap','palette'].forEach((name,i)=>{
  gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,textures[i]=gl.createTexture())
  gl.uniform1i(loc(name),i)
  if(i===4){
   gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA32F,4,m.bones.length/16)
   for(const param of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,param,gl.NEAREST)
  }else{
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,images[i]);gl.generateMipmap(gl.TEXTURE_2D)
  }
 })
 gl.enable(gl.DEPTH_TEST)
 const camera=loc('camera'),framing=loc('framing')
 const power=loc('charge'),thermal=loc('thermal')
 return (a,fit,charge,fire=false,pink=false)=>{
  gl.useProgram(program);gl.bindVertexArray(vao)
  textures.forEach((tex,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex)})
  gl.uniform1i(loc('rose'),pink?1:0)
  gl.uniform1i(thermal,fire?1:0)
  gl.uniform1f(power,charge)
  gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight)
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,4,m.bones.length/16,gl.RGBA,gl.FLOAT,m.bones)
  gl.uniformMatrix3fv(camera,false,[a[0],a[3],a[6],a[1],a[4],a[7],a[2],a[5],a[8]])
  gl.uniform3fv(framing,fit)
  gl.drawElements(gl.TRIANGLES,pink?m.index.length:m.bodyCount,gl.UNSIGNED_INT,0)
 }
}

;
// cpu.js
// Same skeleton and UV maps when hardware acceleration is unavailable.
function software(canvas,m,images){
 const ctx=canvas.getContext('2d'), maps=images.map(img=>{
  const c=document.createElement('canvas');c.width=2048;c.height=1024
  const g=c.getContext('2d');g.drawImage(img,0,0,2048,1024)
  return g.getImageData(0,0,2048,1024).data
 })
 const [base,orm,emission,detail]=maps
 const {bones,position:p,normal:n,weight,joint,index,uv}=m
 const pts=new Float32Array(p.length*2),mat=new Float32Array(12)
 let width,frame,depth
 return (a,[ox,oy,scale],charge=-1,fire=false,pink=false)=>{
  if(width!==canvas.width){
   width=canvas.width;depth=new Float32Array(width*width);frame=ctx.createImageData(width,width)
  }
  const rgb=frame.data
  depth.fill(-100);rgb.fill(0)
  for(let i=0,l=0;i<p.length;i+=3,l+=4){
   mat.fill(0)
   for(let c=l;c<l+4;c++){
    const w=weight[c];if(!w)continue
    let off=joint[c]*16
    for(let j=0;j<12;j+=3,off+=4){
     mat[j]+=bones[off]*w;mat[j+1]+=bones[off+1]*w;mat[j+2]+=bones[off+2]*w
    }
   }
   const k=i*2
   for(let d=0;d<2;d++){
    const v=d?n:p,x=v[i],y=v[i+1],z=v[i+2]
    const u=mat[0]*x+mat[3]*y+mat[6]*z+(d?0:mat[9])
    const q=mat[1]*x+mat[4]*y+mat[7]*z+(d?0:mat[10])
    const r=mat[2]*x+mat[5]*y+mat[8]*z+(d?0:mat[11])
    const f=d?1/Math.sqrt(u*u+q*q+r*r):1
    for(let j=0;j<3;j++)pts[k+d*3+j]=f*(a[j*3]*u+a[j*3+1]*q+a[j*3+2]*r)
   }
   pts[k]=(1+ox+scale*pts[k])*width*.5
   pts[k+1]=(1-oy-scale*pts[k+1])*width*.5
  }
  for(let i=0;i<(pink?index.length:m.bodyCount);i+=3){
   const A=index[i]*6,B=index[i+1]*6,C=index[i+2]*6
   const x=pts[A],y=pts[A+1],z=pts[A+2],u=pts[B]-x,v=pts[B+1]-y,w=pts[B+2]-z,h=pts[C]-x,k=pts[C+1]-y,j=pts[C+2]-z
   const det=u*k-v*h
   if(Math.abs(det)<.0001)continue
   const x0=Math.max(0,Math.ceil(x+Math.min(0,u,h))),x1=Math.min(width-1,Math.floor(x+Math.max(0,u,h)))
   const y0=Math.max(0,Math.ceil(y+Math.min(0,v,k))),y1=Math.min(width-1,Math.floor(y+Math.max(0,v,k)))
   if(x0>x1||y0>y1)continue
   const du=k/det,dv=-v/det,eu=-h/det,ev=u/det
   const U=A/3,V=B/3,W=C/3
   const gain=charge<0?1.55:.06+5.9*Math.min(1,Math.max(0,(charge-m.wave[A/6]+.07)*9))
   for(let row=y0;row<=y1;row++){
    let b=(x0-x)*du+(row-y)*eu,c=(x0-x)*dv+(row-y)*ev,l=row*width+x0
    for(let col=x0;col<=x1;col++,l++,b+=du,c+=dv){
     if(b<-.00001||c<-.00001||b+c>1.00001)continue
     const zz=z+w*b+j*c
     if(zz<depth[l])continue
     depth[l]=zz
     const s=1-b-c,tx=(uv[U]*s+uv[V]*b+uv[W]*c)*2048|0,ty=(uv[U+1]*s+uv[V+1]*b+uv[W+1]*c)*1024|0
     const off=(ty*2048+tx)*4
     const nx=pts[A+3]*s+pts[B+3]*b+pts[C+3]*c+(detail[off]-128)*.004
     const ny=pts[A+4]*s+pts[B+4]*b+pts[C+4]*c+(detail[off+1]-128)*.004
     const nz=pts[A+5]*s+pts[B+5]*b+pts[C+5]*c
     const key=Math.max(0,-.54*nx+.68*ny+.48*nz),ambient=.35+orm[off]*.00255
     const rim=(Math.max(0,.78*nx+.47*ny-.42*nz)*.65+(1-Math.max(0,nz))**2*.62)*ambient
     if(pink){
      const pulse=Math.max(m.ridge[A/6]*.72,tx>=1024?(base[off]-base[off+1])/90:0,0)*(.53+gain*.11)
      const shade=.56+1.48*key
      rgb[4*l]=base[off]*shade+45*rim+298*pulse
      rgb[4*l+1]=base[off+1]*shade+78*rim+81*pulse*pulse
      rgb[4*l+2]=base[off+2]*shade+138*rim+178*pulse
     }else if(fire){
      const plate=m.ridge[A/6]*s+m.ridge[B/6]*b+m.ridge[C/6]*c
      const seam=Math.min(1,Math.max(0,(236-orm[off])/78))*(.32+.68*Math.min(1,Math.max(0,(base[off]-28)/59)))
      const f=(Math.max(plate*(.25+.00322*base[off]+.19*(1-orm[off]/255)),emission[off+2]*(.34+.65*plate)/255)+.39*seam+.06)*charge
      const shading=(.43+1.49*key)*(.15+.00333*orm[off])
      rgb[4*l]=base[off]*1.22*shading+rim*charge*132+520*f
      rgb[4*l+1]=base[off+1]*.91*shading+rim*charge*38+191*f*f+61*f
      rgb[4*l+2]=base[off+2]*.76*shading+rim*charge*8+46*f*f*f
     }else{
     rgb[4*l]=base[off]*(.46+1.55*key)*ambient+15*rim+emission[off]*gain
     rgb[4*l+1]=base[off+1]*(.59+1.63*key)*ambient+94*rim+emission[off+1]*gain
     rgb[4*l+2]=base[off+2]*(.83+1.78*key)*ambient+240*rim+emission[off+2]*gain
     }
     rgb[4*l+3]=255
    }
   }
  }
  ctx.putImageData(frame,0,0)
 }
}

;
// gojira.js
(()=>{
let canvas=$('#actor3d')
const control=$('#pause'),stage=$('.stage'),{sin,cos,PI}=Math
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduced.matches,visible=false,frame=0,last=0,t=2.2,zoom=1,panX=0,panY=0
let actor,draw,hardware=false,transition=null,orbit=false
function framing(a,zoom,panX,panY,envelope){
 let left=10,right=-10,top=-10,bottom=10
 for(let i=0;i<envelope.length;i+=3){
  const x=envelope[i],y=envelope[i+1],z=envelope[i+2]
  const u=a[0]*x+a[1]*y+a[2]*z,v=a[3]*x+a[4]*y+a[5]*z
  left=Math.min(left,u);right=Math.max(right,u);bottom=Math.min(bottom,v);top=Math.max(top,v)
 }
 const s=1.84*zoom/Math.max(right-left,top-bottom)
 return [2*panX-(left+right)*s*.5,-2*panY-(top+bottom)*s*.5,s]
}
const identity=()=>[1,0,0,0,1,0,0,0,1]
let basis=identity(),vx=0,vy=0,lastMove=0
const fingers=new Map(), readout=$('#scale')
function rotate(_,delta){
 if(delta)basis=camera(Math.atan2(basis[2],basis[0])+delta)
}
function request(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(animate)}
function camera(angle,tilt=0){
 const c=cos(angle),s=sin(angle),u=cos(tilt),v=sin(tilt)
 return [c,0,s,v*s,u,-v*c,-u*s,v,u*c]
}
const home=()=>camera(-.42)
basis=home()
const lab=$('#lab'),statusLine=$('#status'),fx=$('#effects'),pen=fx.getContext('2d')
const buttons=all('#lab .views button')
let prior=0,mode=0,elapsed=0,blend=1,pose=[2.2,0,0,0,0],previous=pose,loading=false
function manual(){orbit=false;transition=null}
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
let hot=false,pink=false,form=0,baseModel,baseDraw
const variants=all('.variants button')
const haze=document.createElement('canvas')
haze.id='haze';haze.setAttribute('aria-hidden','true');canvas.before(haze)
const mist=haze.getContext('2d')
function variant(on){
 form=on;hot=on===1;pink=on===2
 lab.classList.toggle('pink',pink)
 lab.classList.toggle('hot',hot);lab.classList.toggle('pulse',hot&&mode===5)
 variants.forEach((b,i)=>b.setAttribute('aria-pressed',i===on))
 buttons[5].textContent=pink?'Ice Emergence':hot?'Nuclear Pulse':'Hollow Earth Drill'
 actor=baseModel;draw=baseDraw
 if(!draw)init()
 else statusLine.textContent=''
 if(!pink)updateSound()
 if(mode===5)select(5)
 else request()
}
variants.forEach((b,i)=>b.onclick=()=>variant(i))
function point(i){
 const m=actor.nodes[i].world
 return [m[12],m[13],m[14]]
}
const flareMap=document.createElement('canvas')
flareMap.width=flareMap.height=192
{
 const c=flareMap.getContext('2d'),g=c.createRadialGradient(96,96,0,96,96,96)
 g.addColorStop(0,'#fff2ae');g.addColorStop(.13,'#ffb225');g.addColorStop(.38,'#ff5005af');g.addColorStop(1,'#e8270000')
 c.fillStyle=g;c.fillRect(0,0,192,192)
}
function atmosphere(a,fit,heat){
 const t=elapsed,v=t%8,pulse=mode===5
 const build=ease((v-.2)/3)*(1-ease((v-3.5)/2.3))
 const kick=ease((v-3.05)/.25)*(1-ease((v-3.38)/.92))
 const w=fx.width,s=w*fit[2]/2,base=w*(1-fit[1])/2,cx=w*(1+fit[0])/2
 const proj=([x,y,z])=>[cx+s*(a[0]*x+a[2]*z),base-s*y]
 if(haze.width!==w)haze.width=haze.height=w
 stage.style.setProperty('--ground',100*base/w+'%');stage.style.setProperty('--base',100*cx/w+'%')
 mist.clearRect(0,0,w,w)
 mist.save();pen.save();mist.globalCompositeOperation=pen.globalCompositeOperation='lighter'
 function glow(c,x,y,r,alpha,stretch=1){
  if(r<=0||alpha<=0)return
  const saved=c.globalAlpha
  c.globalAlpha=Math.min(1,alpha)
  c.drawImage(flareMap,x-r,y-r*stretch,2*r,2*r*stretch)
  c.globalAlpha=saved
 }
 const [X,Y]=proj(point(16))
 glow(mist,X,Y,s*1.87,.36*heat)
 glow(mist,cx,base,1.53*s,.77,.074)
 for(let k=0;k<42;k++){
  const u=k/42,q=point(67+Math.floor(u*37)),[x,y]=proj(q)
  glow(mist,x,y-s*(.09+.21*(1-u)),s*.21,(.045+.021*sin(k+t*4))*heat,1.28)
 }
 for(let k=0;k<108;k++){
  const f=((sin(k*235.31)*.5+.5)+t*(.13+.026*(k%7)))%1,x=cx+s*(sin(78*k)*1.41+.14*sin(3*f+k)),y=base-s*f*2.75
  const c=mist
  glow(c,x,y,s*(.009+.007*(k%4)),sin(f*PI)*.78,1.6)
 }
 if(pulse){
  // Hot, curling fronts split into streamers as they travel away from the chest.
  const front=v-3.12
  if(front>0&&front<1.85){
   const r=s*2.95*(1-Math.exp(-front*1.43)),fade=(1-front/1.85)**2
   for(const side of [-1,1])for(let k=0;k<28;k++){
    pen.beginPath()
    for(let n=0;n<=55;n++){
     const f=n/55,swirl=sin(f*12-7*front+k*.16)*.056+.012*sin(45*f+4*k)
     const y=Y+r*f*(.23*cos(f*3.6)+.36*sin(k*7.2)*f+swirl)
     pen.lineTo(X+side*r*f*(1-.012*k),y)
    }
    pen.globalAlpha=fade*(k<5?.38:.095)
    pen.lineWidth=s*(k<5?.024:.009)
    pen.strokeStyle=k<5?'#fff396':'#ff781c';pen.stroke()
   }
   glow(pen,X,Y,s*.8,fade*.25)
  }
  glow(pen,X,Y+s*.17,s*(.26+build*.53),build*.26+kick*.32)
  for(let k=0;k<3;k++){
   const age=v-3.12-k*.29
   if(age<=0||age>1.96)continue
   const u=age/1.96,r=s*(.08+3.35*(1-(1-u)**2)),fade=(1-u)**1.6/(1+k*.47)
   glow(mist,X,Y,r*1.28,fade*.8);glow(pen,X,Y,r*.93,fade*.11)
   for(let j=0;j<6;j++){
    const c=j<3?mist:pen
    c.beginPath()
    for(let n=0;n<=180;n++){
     const angle=n*PI/90,l=r*(1+.028*sin(17*angle+age*8)+.013*sin(47*angle+j)+.018*cos(29*angle-j)+j*.018)
     c.lineTo(X+l*cos(angle),Y+l*sin(angle)*(j<3?.92:.42))
    }
    c.closePath();c.strokeStyle=['#ff3800','#ff8700','#fffeb3'][j%3];c.lineWidth=s*[.26,.11,.027][j%3];c.globalAlpha=fade*[.22,.54,.84][j%3];c.stroke()
   }
   for(let n=0;n<74;n++){
    const b=n*2.4,l=r*(.74+.35*sin(n*9))
    glow(pen,X+cos(b)*l,Y+sin(b)*l*.59,s*.072,fade*.55)
   }
  }
 }
 mist.restore();pen.restore()
}

// Charge overhead, coil through the shoulders, then hold a focused cut.
function drillPhase(t){
 const v=t%10,lock=ease((v-.65)/1.9)*(1-ease((v-3.12)/1.24))
 const dive=ease((v-3.18)/1.24)*(1-ease((v-8.1)/1.46))
 const fire=ease((v-4.34)/.29)*(1-ease((v-7.65)/.47))
 return {v,lock,dive,fire,charge:1.15*ease(v/2.8)*(1-ease((v-7.85)/1.36))}
}
// A tight core with an irregular, fast-moving outer plume and incandescent spray.
function plume(length,r,time,alpha){
 if(length<.1||r<.01)return
 pen.save()
 for(let layer=9;layer>=0;layer--){
  pen.beginPath()
  for(let k=0;k<=180;k++){
   const f=1-Math.abs(90-k)/90,sign=k<90?-1:1
   const q=f*length/r-time*17+sign*3
   const noise=.095*sin(q*2.2)+.054*sin(4.24*q)+.076*cos(q*.84+time*7)+.09*sin(1.2*q+layer)
   const wide=(.255+.46*ease(f*length/(r*2.5))+.6*Math.sqrt(f))
   pen.lineTo(f*length,sign*r*wide*(1+noise*(layer===0?.31:1))*[.43,.62,.78,1,1.23,1.5,1.8,2.1,2.55,3.4][layer])
  }
  pen.globalAlpha=alpha*[1,.95,.75,.66,.38,.19,.115,.075,.045,.03][layer]
  pen.fillStyle=['#ffffff','#c2faff','#76eaff','#24baff','#108cff'][Math.min(layer,4)]
  pen.fill()
 }
 for(let k=0;k<65;k++){
  const f=(time*(.8+.16*(k%5))+k*.618)%1
  const y=(.7+f)*sin(15*k)*r*(.88+k%7*.24)
  pen.globalAlpha=alpha*(1-f)*.81;pen.strokeStyle='#9feaff';pen.lineWidth=.01*r*(k%4+1)
  pen.beginPath();pen.moveTo(f*length,y);pen.lineTo(f*length+r*.26,y*1.012);pen.stroke()
 }
 pen.restore()
}
function drillBeam(a,fit,project,flare){
 const {v,lock,dive,fire}=drillPhase(elapsed),s=fx.width*fit[2]/2
 const [x,y]=project(21,0,.197*lock-.207*dive-.054*(1-lock-dive),.22-.14*lock-.167*dive)
 flare(x,y,s*(.11+.13*lock),ease((v-1.75)/1.06)*(1-ease((v-7.82)/.55))*.7)
 if(lock>.2){
  for(let k=0;k<26;k++){
   const p=1-(v*1.36+k*.618)%1
   flare(x+s*.44*p*sin(k*21+v*3),y-s*.78*p,s*.024,lock*(1-p))
  }
 }
 const ground=fx.width*(1-fit[1])/2
 const hit=x+(ground-y)*a[2]*.3
 const age=v-4.55,impact=ease(age/.18)*(1-ease((v-7.86)/1.32))
 if(impact>0){
  pen.save();pen.translate(hit,ground);pen.scale(1,.29)
  pen.globalCompositeOperation='source-over'
  pen.globalAlpha=impact;pen.fillStyle='#010615';pen.beginPath();pen.arc(0,0,s*.36,0,2*PI);pen.fill()
  pen.globalCompositeOperation='lighter'
  for(let j=0;j<3;j++){
   const f=(age*1.45+j/3)%1
   pen.beginPath();pen.arc(0,0,s*(.25+.64*f),0,PI*2)
   pen.strokeStyle='#47dfff';pen.lineWidth=s*.024;pen.globalAlpha=impact*(1-f)**2;pen.stroke()
  }
  for(let j=0;j<19;j++){
   const angle=j*2.4,len=s*(.4+.53*(.5+.5*cos(13*j)))*ease(age/.43)
   pen.beginPath();pen.moveTo(0,0)
   for(let k=1;k<=9;k++){
    const r=len*k/9,b=angle+.105*sin(76*j+33*k)
    pen.lineTo(r*cos(b),r*sin(b))
   }
   pen.strokeStyle='#278dff';pen.lineWidth=s*.009;pen.globalAlpha=.72*impact;pen.stroke()
  }
  flare(0,0,s*1.14,impact);pen.restore()
  for(let k=0;k<66;k++){
   const p=(age*1.45+k*.627)%1,r=s*(.32+.49*(1+cos(k*23))*.5)
   const dx=hit+r*sin(k*11.2)*p,dy=ground-r*p*(1-p)*2.36
   flare(dx,dy,s*.029,impact*(1-p))
  }
  flare(hit,ground,s*.38,impact)
 }
 if(fire<=0)return
 const d=Math.hypot(hit-x,ground-y),reach=d*ease((v-4.34)/.21)
 pen.save();pen.translate(x,y);pen.rotate(Math.atan2(ground-y,hit-x))
 for(let k=14;k>=0;k--){
  pen.beginPath()
  for(let j=0;j<=96;j++){
   const f=1-Math.abs(48-j)/48
   const radius=s*fire*(.028+.065*ease(f*5)+.044*f)*(.49+k*.188)
   pen.lineTo(f*reach,(j<=48?-1:1)*radius*(1+.045*sin(52*f-38*v)))
  }
  pen.globalAlpha=k>3?.065:.94
  pen.fillStyle=k>3?'#0062ff':k>1?'#00d9ff':'#efffff';pen.fill()
 }
 for(let j=0;j<3;j++){
  pen.beginPath()
  for(let k=0;k<=70;k++){
   const f=k/70
   pen.lineTo(reach*f,s*fire*(.046+.155*f)*sin(24*f-21*v+j*2.09))
  }
  pen.strokeStyle='#79ecff';pen.lineWidth=s*.009;pen.globalAlpha=.79;pen.stroke()
 }
 pen.restore()
}

function clawPhase(){
 const v=elapsed%8
 if(mode===1||mode===4)return ease((v-2.18)/.94)*(1-ease((v-5.85)/1.03))
 if(mode===5&&!hot)return pink?thaw().cry:drillPhase(elapsed).fire
 return 0
}
function poseAt(){
 const u=elapsed
 if(pink&&mode===5){
  const {crouch,brace,cry}=thaw()
  return [2.63,.12-.34*crouch+.30*cry+.009*cry*sin(u*28),.05+.18*cry-.13*crouch,.47*crouch-.045-.085*cry+.08*brace,-.39+.47*cry]
 }
 if(mode===5){
  if(hot){
   const v=u%8,b=ease((v-.2)/3)*(1-ease((v-3.5)/2.3)),k=ease((v-3.05)/.25)*(1-ease((v-3.38)/.92))
   return [2.63,.038+.016*sin(u*2.3)+.13*b+.31*k,.05+.14*b,.006+.042*b-.055*k,-.405+.34*b+.46*k]
  }
  const {v,lock,dive,fire}=drillPhase(u)
  return [2.63,.045+.932*lock-.58*dive+.006*fire*sin(v*36),.11+.2*lock+.27*dive,-.05*lock+.32*dive,-.38+.48*lock+.47*dive]
 }
 if(mode===0)return [(2.2+u)%baseModel.duration,0,0,0,0]
 if(mode===1){
  const v=u%8,brace=ease((v-.21)/1.82)*(1-ease((v-6.1)/1.6))
  const fire=ease((v-2.72)/.47)*(1-ease((v-5.94)/.91))
  const kick=ease((v-3.2)/.12)*(1-ease((v-3.32)/.43))
  const tremor=.007*sin(v*39)*fire
  return [2.63,.06-.117*brace+.208*fire+.037*kick+tremor,.09+.23*brace+.09*fire,.04+.153*brace-.024*fire-.085*kick,-.43+.51*fire+tremor]
 }
 if(mode===2)return [8.69+.58*sin(u*1.35),.09,-.22,.28+.055*cos(u*1.35),0]
 if(mode===3){
  const phase=u%6.8,cry=ease((phase-.52)/.92)*(1-ease((phase-4.3)/1.65))
  const rumble=cry*(.007*sin(27*u)+.003*sin(41*u))
  return [2.63,.13+.29*cry+rumble,.04+.19*cry,-.045-.085*cry-.016*sin(2*u),-.39+.47*cry+rumble]
 }
 const v=u%8,up=ease((v-1.75)/1.48)*(1-ease((v-6)/1.35))
 return [2.63+.055*sin(v*4),up,.08+up*.37,-.04*up,0]
}
function select(i){

 previous=pose.slice();prior=mode;mode=i;lab.classList.toggle("pulse",hot&&i===5);elapsed=0;blend=reduced.matches?1:0
 buttons.forEach((el,k)=>el.setAttribute('aria-pressed',k===i))
 vx=vy=0;transition=null
 if(i===0||i===2)basis=home()
 if(i===1)basis=camera(-.68)
 if(i===3)basis=camera(-.76)
 if(i===5)basis=camera(pink?-.76:hot?-.53:-1.08)
 if(i===4){basis=camera(-1.29)}
 changeZoom(1)
 if(paused){
  elapsed=i===5?(pink?5.25:hot?3.28:5.5):[.43,4.32,1,2.5,4.3][i]
  blend=1
 }
 sync();updateSound()
}
buttons.forEach((b,i)=>b.onclick=()=>select(i))
// Irregular basalt ledges in the same world coordinates as the skeleton.
const rock=document.createElement('canvas'),ctx=rock.getContext('2d')
rock.id='summit';rock.setAttribute('aria-hidden','true');canvas.before(rock)
const facets=[]
let seed=391,rand=()=>((seed=seed*16807%2147483647)/2147483647)
let rim=[],lastRing
const N=44
for(let j=0;j<N;j++)rim.push(.88+.22*rand())
for(const [i,[r,h,noise]] of [[0,.024,0],[.76,.022,.015],[1,.002,.07],[1.09,-.21,.16],[1.29,-.33,.12],[1.37,-.56,.22],[1.88,-.84,.21],[2.3,-1.3,.28],[3.5,-2.4,.15]].entries()){
 const ring=rim.map((d,j)=>{
  const a=(j+.3*rand())*2*PI/N,s=r*d*(.96+.08*rand())
  return [s*cos(a),h-noise*rand(),s*sin(a)*(1+1.43*Math.pow(Math.max(0,-sin(a)),4))]
 })
 if(lastRing)for(let j=0;j<N;j++){
  const k=(j+1)%N
  for(const [p,q,l] of [[lastRing[j],lastRing[k],ring[j]],[ring[j],lastRing[k],ring[k]]]){
   const [x,y,z]=q.map((n,k)=>n-p[k]),[u,v,w]=l.map((n,k)=>n-p[k])
   const A=y*w-z*v,B=z*u-x*w,C=x*v-y*u
   const lit=Math.max(0,(-.55*A+.62*B-.55*C)/(Math.hypot(A,B,C)||1))
   const b=(.09+lit*.78+rand()*.19)*Math.min(1,1.5+h)
   facets.push({p,q,l,color:'rgb('+[10+66*b,18+102*b,36+145*b].join(',')+')'})
  }
 }
 lastRing=ring
}
let rockKey=''
function summit(a,fit){
 const amount=mode===3?ease(blend):prior===3?1-ease(blend):0
 rock.style.opacity=amount
 const key=[fx.width,a[0],a[2],...fit].join('/')
 if(!amount||key===rockKey)return
 rockKey=key
 const w=rock.width=rock.height=fx.width,s=w*fit[2]/2
 ctx.translate(w*(1+fit[0])/2,w*(1-fit[1])/2)
 ctx.scale(s,-s);ctx.lineWidth=.9/s
 const depth=p=>a[6]*p[0]+a[8]*p[2]
 for(const f of facets)f.d=depth(f.p)+depth(f.q)+depth(f.l)
 facets.sort((f,g)=>f.d-g.d)
 for(const {p,q,l,color} of facets){
  ctx.beginPath()
  for(const pt of [p,q,l])ctx.lineTo(a[0]*pt[0]+a[2]*pt[2],pt[1])
  ctx.closePath();ctx.strokeStyle=ctx.fillStyle=color;ctx.stroke();ctx.fill()
 }
 const g=ctx.createLinearGradient(0,0,0,-.91)
 g.addColorStop(0,'#050c2200');g.addColorStop(1,'#030819ee')
 ctx.globalCompositeOperation='source-atop';ctx.fillStyle=g;ctx.fillRect(-4,-4,8,4)
}
modeBounds[3]=[...modeBounds[3],0,-.78,0]
modeBounds[1].push(0,1.6,3.8,0,2.15,0)
modeBounds[4].push(0,4.15,0)
modeBounds[5].push(0,2.72,0,0,-.49,0,0,0,2.07)
modeBounds[6].push(0,-.25,0)
modeBounds[7].push(0,-.22,0,0,2.43,0)
function boundsFor(i){return modeBounds[i===5?5+form:i]}
function effects(a,fit,charge){
 canvas.style.zIndex=(mode===1||mode===5&&!hot)&&a[8]<0?"1":"auto"
 const w=fx.width,scale=fit[2]*w/2
 pen.clearRect(0,0,w,w)
 canvas.style.clipPath=''
 lab.classList.toggle('ice',pink&&mode===5)
 if(pink&&mode===5){canvas.style.zIndex='auto';glacier(a,fit);return}
 if(mode!==4&&mode!==1&&(mode!==5||hot))return
 const v=elapsed%8,power=ease((v-3.2)/.23)*(1-ease((v-5.72)/.34))
 const project=(id,x=0,y=0,z=0)=>{
  if(id===21){
   const [upper,lower]=baseModel.lips()
   const [x,y,z]=upper.map((n,i)=>(n+lower[i])*.5)
   return [w*(1+fit[0])/2+scale*(a[0]*x+a[2]*z),w*(1-fit[1])/2-scale*y]
  }
  const m=actor.nodes[id].world,u=m[12]+x,r=m[13]+y,s=m[14]+z
  return [w*(1+fit[0])/2+scale*(a[0]*u+a[1]*r+a[2]*s),w*(1-fit[1])/2-scale*(a[3]*u+a[4]*r+a[5]*s)]
 }
 pen.save();pen.globalCompositeOperation='lighter'
 function flare(x,y,r,alpha){
  if(r<.2||alpha<=0)return
  const g=pen.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,'#d8ffff');g.addColorStop(.16,'#46dfff');g.addColorStop(.5,'#0084ff88');g.addColorStop(1,'#0057ff00')
  pen.globalAlpha=alpha;pen.fillStyle=g;pen.fillRect(x-r,y-r,2*r,2*r)
 }
 for(let i=0;i<=37;i++){
  const d=charge-i*.016
  if(d<0||d>.21)continue
  const [x,y]=project(104-i,0,.04+i*.006,-.015)
  flare(x,y,scale*(.08+i*.002),.42*(1-d/.21))
 }
 for(let i=12;i<=20;i++){
  const d=charge-(.60+(i-12)*.044)
  if(d<0||d>.22)continue
  const [x,y]=project(i,0,.18,-.21)
  flare(x,y,scale*.29,.62*(1-d/.22))
 }
 if(mode===5){drillBeam(a,fit,project,flare);pen.restore();return}
 if(mode===1){
  const [x,y]=project(21,0,-.087+.40*pose[1],.212)
  const prime=ease((v-2.22)/.95)*(1-ease((v-5.85)/.4))
  const side=Math.abs(a[2]),toward=Math.max(0,a[8])
  pen.translate(x,y);pen.scale(a[2]<0?-1:1,1)
  const r=scale*.178
  flare(0,0,r*(.34+.64*prime),prime*.67)
  for(let k=0;k<26&&prime>0;k++){
   const f=1-(v*1.8+k*.618)%1,theta=k*2.4+v*2
   flare(r*f*cos(theta)*2.7,r*f*sin(theta)*2.7,r*.12,prime*(1-f)*(1-power))
  }
  if(power>.001){
   const reach=ease((v-3.2)/.27)
   const length=scale*5.4*side*reach
   plume(length,r*power*(.26+.74*ease(side*6)),v,power)
   const headOn=ease(1-side*4)*toward
   flare(length,0,r*(2+headOn*2),power*.88)
   flare(0,0,r*(.74+headOn),power*.5)
  }
  pen.restore()
  return
 }
 const [x,tip]=project(21,0,.197,.075),y=tip+.024*scale
 flare(x,y-.05*scale,scale*.16,ease((v-2.78)/.5)*(1-ease((v-5.86)/.4))*.38)
 if(power>.002){
  pen.translate(x,y);pen.rotate(Math.atan2(a[1],a[4]))
  const length=w*1.55*ease((v-3.2)/.29)*Math.hypot(a[1],a[4])
  const r=scale*.142*(.96+.07*sin(v*55))*power
  pen.save();pen.rotate(-PI/2);plume(length,r*1.13,v,power);pen.restore()
  flare(0,-r*.63,r*1.23,.44)
 }
 pen.restore()
}
let slow=0
function animate(now){
 frame=0
 if(!draw||!visible||!lab.open||document.hidden)return
 if(hot&&!paused&&!fingers.size&&now-last<(hardware?15:31)){request();return}
 const dt=Math.min(80,Math.max(0,now-last))
 if(dt>=(hardware?15:32)||paused||fingers.size||transition||blend<1||hot){
  last=now
  if(transition){
   const q=transition
   q.phase=Math.min(1,q.phase+dt/560)
   basis=q.from.slice()
   rotate(...q.axis.map(n=>n*(.5-.5*cos(q.phase*PI))))
   if(q.phase>=1){basis=q.target;transition=null}
  }
  if(!paused&&!fingers.size){
   elapsed+=dt*.001
   if(orbit)rotate(0,dt*.00043)
   rotate(vx*dt,vy*dt)
   const decay=Math.exp(-dt/230);vx*=decay;vy*=decay
  }
  if(pink&&mode===5)updateSound()
  const start=performance.now()
  blend=Math.min(1,blend+dt/630)
  pose=poseAt().map((value,i)=>previous[i]+(value-previous[i])*ease(blend))
  pose[2]+=(.23-pose[2])*clawPhase()
  actor.update(...pose,null,clawPhase(),pink&&mode===5?thaw().crouch:0)
  const fit=framing(basis,zoom,panX,panY,boundsFor(mode))
  if(blend<1){
   const before=framing(basis,zoom,panX,panY,boundsFor(prior))
   for(let k=0;k<3;k++)fit[k]=before[k]+(fit[k]-before[k])*ease(blend)
  }
  const v=elapsed%8,charge=mode===5&&!hot&&!pink?drillPhase(elapsed).charge:(mode===4||mode===1)?1.14*ease(v/3.24)*(1-ease((v-5.75)/1.2)):-1
  summit(basis,fit)
  const heat=1+.085*sin(2.3*elapsed)+(mode===5?.56*ease((v-.2)/3)*(1-ease((v-3.5)/2.3))+.43*ease((v-3.05)/.25)*(1-ease((v-3.38)/.92)):Math.max(0,charge)*.46)
  draw(basis,fit,hot?heat:charge,hot,pink)
  effects(basis,fit,charge)
  if(hot)atmosphere(basis,fit,heat)
  stage.style.setProperty('--ground',((1-fit[1])*.5*100)+'%')
  stage.style.setProperty('--base',((1+fit[0])*.5*100)+'%')
  stage.style.setProperty('--shadow',Math.max(0,1-6*Math.abs(1-basis[4])-Math.max(0,zoom-1)*6))
  $('#poster').hidden=true;
  if(!hardware&&!paused&&canvas.width>520){
   slow=Math.max(0,slow+(performance.now()-start>42?1:-.5))
   if(slow>=7){canvas.width=canvas.height=Math.max(520,Math.round(canvas.width*.82));slow=0;request()}
  }
 }
 if(blend<1||transition||(!paused&&!fingers.size))request()
}
function resize(){
 if(!lab.open)return
 fx.width=fx.height=Math.min(1080,Math.round(stage.clientWidth*2))
 canvas.width=canvas.height=Math.max(1,Math.min(hardware?1280:paused?1040:710,Math.round(canvas.clientWidth*Math.min(2.5,Math.max(1.4,devicePixelRatio)))))
 request()
}
function sync(){
 control.innerHTML=icon(paused?'play':'pause')
 control.setAttribute('aria-label',paused?'Play animation':'Pause animation')
 request()
}
function changeZoom(value,x=0,y=0,dx=0,dy=0){
 const next=Math.min(3.5,Math.max(.4,value)),ratio=next/zoom
 const limit=Math.max(0,(next-1)*.5)
 const clamp=n=>Math.min(limit,Math.max(-limit,n))
 panX=clamp(x+(panX-x)*ratio+dx)
 panY=clamp(y+(panY-y)*ratio+dy)
 zoom=next
 stage.classList.toggle('magnified',zoom>1)
 readout.textContent=Math.round(zoom*100)+'%'
 $('#less').disabled=zoom<=.4
 $('#plus').disabled=zoom>=3.5
 request()
}
function resetView(){

 orbit=false;transition=null;basis=mode===5?camera(pink?-.76:hot?-.53:-1.08):mode===1?camera(-.68):mode===4?camera(-1.29):mode===3?camera(-.76):home();vx=vy=0;elapsed=0;blend=1;changeZoom(1)
}
function fitBody(){
 manual();vx=vy=0
 changeZoom(1)
}
$('#fitBody').onclick=fitBody
$('#reset').onclick=resetView
$('#less').onclick=()=>changeZoom(zoom/1.25)
$('#plus').onclick=()=>changeZoom(zoom*1.25)
control.onclick=()=>{paused=!paused;vx=vy=0;resize();sync();updateSound()}
$('#theme').addEventListener('click',request)
new ResizeObserver(resize).observe(stage)

document.addEventListener('visibilitychange',()=>{sync();updateSound()})
let dragAxis=null
canvas.onpointerdown=e=>{
 if(e.button!==0||fingers.size>=2)return
 dragAxis=null;manual();canvas.setPointerCapture(e.pointerId)
 fingers.set(e.pointerId,e)
 vx=vy=0;lastMove=e.timeStamp
}
canvas.onpointermove=e=>{
 const old=fingers.get(e.pointerId)
 if(!old)return
 const rect=canvas.getBoundingClientRect(),w=rect.width
 const dx=e.clientX-old.clientX,dy=e.clientY-old.clientY
 if(fingers.size===1){
  // Lock each zoomed drag to its dominant direction so vertical motion never tilts the camera.
  if(zoom>1&&!dragAxis){
   if(Math.hypot(dx,dy)<4)return
   dragAxis=Math.abs(dy)>Math.abs(dx)?'pan':'rotate'
  }
  if(zoom>1&&(dragAxis==='pan'||e.shiftKey)){
   vx=vy=0
   changeZoom(zoom,0,0,e.shiftKey?dx/w:0,dy/rect.height)
   fingers.set(e.pointerId,e);lastMove=e.timeStamp
   return
  }
  const x=0,y=dx*5/w,dt=Math.max(8,e.timeStamp-lastMove)
  rotate(x,y)
  const cap=Math.min(1,.006*dt/(Math.hypot(x,y)||1))
  vx=.6*vx+.4*x*cap/dt;vy=.6*vy+.4*y*cap/dt
 }else{
  const other=[...fingers.values()].find(p=>p.pointerId!==e.pointerId)
  const ax=old.clientX-other.clientX,ay=old.clientY-other.clientY
  const bx=ax+dx,by=ay+dy,dist=Math.hypot(ax,ay),next=Math.hypot(bx,by)
  if(Math.min(dist,next)>8){

   changeZoom(zoom*next/dist,((old.clientX+other.clientX)/2-rect.left)/w-.5,
    ((old.clientY+other.clientY)/2-rect.top)/w-.5,dx/(2*w),dy/(2*w))
  }
 }
 fingers.set(e.pointerId,e);lastMove=e.timeStamp;request()
}
function release(e){
 if(!fingers.delete(e.pointerId))return
 dragAxis=null
 if(e.type!=='pointerup'||e.timeStamp-lastMove>70||paused)vx=vy=0
 request()
}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=release
function wheelZoom(e){
 if(e.ctrlKey||e.metaKey)return
 const delta=e.deltaY*(e.deltaMode?16:1)
 if((delta>0&&zoom<=.4)||(delta<0&&zoom>=3.5))return
 e.preventDefault()
 changeZoom(zoom*Math.exp(-delta*.0016),e.offsetX/canvas.clientWidth-.5,e.offsetY/canvas.clientHeight-.5)
}
canvas.addEventListener('wheel',wheelZoom,{passive:false})
canvas.onkeydown=e=>{
 const keys={ArrowUp:()=>changeZoom(zoom,0,0,0,-.085),ArrowDown:()=>changeZoom(zoom,0,0,0,.085),f:fitBody,ArrowLeft:()=>rotate(0,-.2),ArrowRight:()=>rotate(0,.2),Home:resetView,'+':()=>changeZoom(zoom*1.25),'=':()=>changeZoom(zoom*1.25),'-':()=>changeZoom(zoom/1.25)}
 if(!Object.hasOwn(keys,e.key)||e.ctrlKey||e.metaKey)return
 e.preventDefault();if(e.key.startsWith("Arrow"))manual();keys[e.key]();request()
}
// Use same-origin scripts for all hosts and for an extracted offline ZIP.
// No separate fetch of an unsupported model file type or external CDN.
async function loadParts(prefix,count){
 const key='gojiraParts'
 const parts=window[key]=window[key]||[]
 let loaded=0
 const queue=Array.from({length:count},(_,i)=>i)
 async function worker(){
  while(queue.length){
   const i=queue.shift()
   if(!parts[i])await new Promise((ok,fail)=>{
    const script=document.createElement('script')
    script.fetchPriority=lab.open?'high':'low'
    script.src='model/'+prefix+i+'.js'
    script.onload=()=>{script.remove();ok()}
    script.onerror=()=>{script.remove();fail(Error('Missing model part '+i))}
    document.head.append(script)
   })
   statusLine.textContent='Loading model · '+Math.round(++loaded*100/count)+'%'
  }
 }
 await Promise.all(Array.from({length:8},worker))
 const bytes=new Uint8Array((count-1)*540000+atob(parts[count-1]).length)
 for(let k=0;k<count;k++){
  if(bytes.setFromBase64){bytes.subarray(k*540000).setFromBase64(parts[k]);continue}
  const str=atob(parts[k])
  for(let i=0;i<str.length;i++)bytes[k*540000+i]=str.charCodeAt(i)
 }
 delete window[key]
 return bytes
}
let lost=false
async function init(){
 if(baseDraw||loading||lost)return
 statusLine.textContent="Loading model…"
 loading=true
 try{
  baseModel=parseModel(await new Response(new Blob([await loadParts("shared",11)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())
  const images=await Promise.all(baseModel.textures.map(async src=>{
   const img=new Image();img.src=src;await img.decode();return img
  }))
  const trial=document.createElement('canvas')
  const gl=trial.getContext('webgl2',{alpha:true,antialias:true})
  if(gl)try{
   baseDraw=gpu(gl,baseModel,images);hardware=true
   for(const attr of canvas.attributes)trial.setAttribute(attr.name,attr.value)
   for(const event of ['onpointerdown','onpointermove','onpointerup','onpointercancel','onlostpointercapture','onkeydown'])trial[event]=canvas[event]
   canvas.replaceWith(trial);canvas=trial
   canvas.addEventListener('wheel',wheelZoom,{passive:false})
   canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;roar.pause();baseDraw=draw=null;$("#poster").hidden=false;statusLine.textContent="Restoring 3D view…"})
   canvas.addEventListener('webglcontextrestored',()=>{
    lost=false
    try{baseDraw=draw=gpu(gl,baseModel,images);statusLine.textContent='';resize();request()}
    catch{statusLine.textContent='Refresh this page to restore the 3D view.'}
   })
  }catch(error){console.warn(error)}
  if(!baseDraw)baseDraw=software(canvas,baseModel,images)
  actor=baseModel;draw=baseDraw;statusLine.textContent=''
  resize();sync()
 }catch(error){
  console.warn(error)
  const retry=document.createElement('button');retry.textContent='Model could not load. Tap to retry.'
  retry.onclick=init;statusLine.replaceChildren(retry)
 }finally{loading=false}
}
$('#labOpen').onclick=()=>{openLab();visible=true;last=performance.now();resize();sync();init()}
$('#labClose').onclick=()=>lab.close()
lab.onclick=e=>{if(e.target===lab){const r=lab.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)lab.close()}}
function thaw(){
 const t=elapsed%10,gate=(a,b)=>ease((t-a)/(b-a))
 const rise=(.21*gate(.48,1.48)-.07*gate(1.48,1.77)+.69*gate(1.77,2.74)+.17*gate(2.79,3.56))*(1-gate(8.85,10))
 const brace=gate(.5,1.6)*(1-gate(2.38,3.57)),cry=gate(3.54,4.39)*(1-gate(7.25,8.48))
 return {t,rise,brace,cry,crouch:1-rise}
}
// Two depth layers for the glacier rim, flying ice and drifting frost.
const sound=$('#iceSound'),roar=new Audio()
let enabled=false
roar.preload='none';roar.src='ice.mp3';roar.volume=.48
function updateSound(){
 const active=enabled&&pink&&mode===5&&lab.open&&!paused&&!document.hidden&&!fingers.size
 if(!active){roar.pause();return}
 const t=elapsed%10
 if(Math.abs(roar.currentTime-t)>.28)roar.currentTime=t
 if(roar.paused&&t<9.85)roar.play().catch(()=>{})
}
sound.onclick=()=>{
 enabled=!enabled;sound.setAttribute('aria-pressed',enabled)
 sound.setAttribute('aria-label',enabled?'Mute ice and roar':'Play ice and roar')
 updateSound()
}
const shards=Array.from({length:172},(_,i)=>{
 const q=i*2.39996,r=.47+.41*rand()
 return [cos(q)*r,sin(q)*r,.032+.118*rand()**3,rand(),rand(),rand()]
})
// Fracture faces share a small texture atlas. Draw the striations only once.
const floes=[]
function floe(i){
 if(floes[i])return floes[i]
 const tile=document.createElement('canvas')
 tile.width=224;tile.height=200
 const c=tile.getContext('2d')
 let seed=i+43
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const rim=12+rand()*65,peak=48+rand()*114
 c.beginPath();c.moveTo(30,189);c.lineTo(5,94)
 for(let j=0;j<=40;j++){
  const u=12+j*5
  c.lineTo(u,5+Math.abs(u-peak)*.42+rand()*7+rim*(1+sin(j*.17+i))*.21)
 }
 c.lineTo(218,125);c.lineTo(197,192);c.closePath();c.clip()
 const g=c.createLinearGradient(125,10,88,183)
 for(const [t,color] of [[0,'#ffffff'],[.21,'#ccf5ff'],[.39,'#78c3df'],[.65,'#30658c'],[1,'#0c213f']])g.addColorStop(t,color)
 c.fillStyle=g;c.fillRect(0,0,224,200)
 for(let j=0;j<36;j++){
  const x=rand()*224,y=rand()*115
  c.fillStyle=j%3?'#eaffff24':'#03275132'
  c.beginPath();c.moveTo(x,y);c.lineTo(x+rand()*91,y-45);c.lineTo(x-55*rand(),y+105*rand());c.fill()
 }
 for(let j=0;j<14;j++){
  let x=rand()*224,y=rand()*90
  c.beginPath();c.moveTo(x,y)
  for(let l=0;l<11;l++)c.lineTo(x+=rand()*18-12,y+=rand()*14)
  c.strokeStyle='#eaffff88';c.lineWidth=.35+rand();c.stroke()
 }
 for(let j=0;j<3900;j++){
  c.fillStyle=j%3?'#faffff55':'#0933643a';c.fillRect(rand()*224,rand()*200,rand()*3,rand()*2)
 }
 return floes[i]=tile
}
function glacier(a,fit){
 const w=fx.width,s=w*fit[2]/2,X=w*(1+fit[0])/2,Y=w*(1-fit[1])/2
 if(haze.width!==w)haze.width=haze.height=w
 mist.clearRect(0,0,w,w)
 const {t,cry,rise,brace}=thaw(),floor=Y+.012*s
 canvas.style.clipPath='inset(0 0 '+Math.max(0,100-100*(floor+.018*s)/w)+'% 0)'
 for(const c of [mist,pen]){c.save();c.translate(X,floor);c.scale(s,s)}
 function fog(c,x,y,r,color,alpha){
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color+'00')
  c.globalAlpha=alpha;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
 }
 function chip(c,x,y,r,q,b){
  c.save();c.translate(x,y);c.rotate(q);c.scale(r,r)
  const v=[[-1,-.21],[-.41,-1.24-b],[.65,-.66],[1,.23],[.29,.82],[-.68,.49]]
  const colors=['#a0d9ff','#ecfbff','#81bde9','#4273a0','#21406a','#4f8fc4']
  for(let j=0;j<6;j++){
   c.beginPath();c.moveTo(.18,-.3);c.lineTo(...v[j]);c.lineTo(...v[(j+1)%6]);c.closePath()
   const grad=c.createLinearGradient(.18,-.3,v[j][0],v[j][1])
   grad.addColorStop(0,colors[j]);grad.addColorStop(1,j<2?'#ffffff':'#76b9df')
   c.fillStyle=grad;c.fill()
  }
  c.restore()
 }
 fog(mist,0,-1.19,1.56,'#529ddd',.59)
 fog(mist,0,-1.14,1.1,'#ff2589',.12+.45*cry)
 // Load, shear and collapse. The inner shelf gives way first.
 const cover=ease((t-9.08)/.88),burst=ease((t-1.64)/.58)*(1-ease((t-2.38)/1.37))
 for(let layer=0;layer<4;layer++)for(let i=-4;i<=4;i++){
  const h=Math.abs(i)/4,j=.5+.5*sin(i*75.32+layer*27),side=i?Math.sign(i):layer%2?1:-1
  const start=1.36+.57*h+.13*layer+.15*j,fall=ease((t-start)/(.96+.37*j))*(1-cover)
  const x=i*.24+.11*(j-.5)+side*(fall*(.45+.26*j)+brace*.035)
  const height=(1.52-.83*h-.365*layer+.14*j)*(1-fall)+(.06+.09*j)*fall
  pen.save();pen.translate(x,-height);pen.rotate((j-.5)*.65+side*fall*(.48+j))
  pen.globalAlpha=(1-.65*fall)*ease((1.38-Math.abs(x))/.39)
  pen.drawImage(floe((layer*9+i+4)%12),-.27,-.02,.59,.67)
  pen.restore()
 }
 for(let i=0;i<32;i++){
  const u=sin(i*127),v=sin(i*31.1),age=ease((t-1.46-.31*v)/1.86)
  fog(pen,u*(.29+age),-.81-.45*v+.68*age,.2+.46*age,'#d2efff',burst*.24)
 }
 fog(pen,0,-.11,.86,'#a6dfff',.22+.34*sin(rise*PI))
 for(let i=0;i<172;i++){
  const [x,z,r,h,b,k]=shards[i],u=x*a[0]+z*a[2],d=x*a[6]+z*a[8],c=d>0?pen:mist
  if(i<73){
   c.globalAlpha=d>0?.8:.66
   chip(c,u*(1.28+.4*h),d*.095-.03-(d<0?.15:0),r*(d<0?1.3:.68),b*3,k)
  }
  const dt=t-1.31-1.13*h,life=1.04+.85*k,f=dt/life
  if(f>0&&f<1){
   c.globalAlpha=Math.min(1,5*f,6*(1-f))
   chip(c,u*(.29+f*1.52),-(1-f)*(.41+.55*b)-4*f*(1-f)*(.16+.71*b)+.13*f,r*.43,dt*(3+8*b),k)
  }
  const q=(k+t*(.09+b*.14))%1
  c.globalAlpha=.22+.6*h;c.fillStyle='#e9fbff'
  c.fillRect(1.68*u+.061*sin(3*t+h*58),-2.15+q*2.38,.004+.011*h,.007+.014*h)
  if(i<29){
   const p=(t*.57+h)%1
   fog(pen,u*(.66+p),.045-p*(.15+.64*b),.22+.26*p,'#b9e8ff',sin(p*PI)*(.09+.3*sin(PI*rise)))
  }
 }
 const [mx,my,mz]=baseModel.lips()[0]
 fog(pen,a[0]*mx+a[2]*mz,.09-my,.185,'#ff63bc',.37*cry)
 mist.restore();pen.restore()
}

if(queuedForm)variant(queuedForm)

if(queuedMode!==null)select(queuedMode)
if(lab.open)$('#labOpen').onclick()
else init()
lab.onclose=()=>{if(lab.open)return;roar.pause();vx=vy=0;visible=false;fingers.clear();cancelAnimationFrame(frame);frame=0}

})()
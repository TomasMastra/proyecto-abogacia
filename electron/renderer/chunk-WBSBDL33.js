import{a as se}from"./chunk-ZJJHJHFZ.js";import{a as ce}from"./chunk-MHD33QM4.js";import{a as ee}from"./chunk-HUWWZSYV.js";import{c as re}from"./chunk-GZZCXXDY.js";import{b as de}from"./chunk-FGJ6NWK2.js";import{a as pe}from"./chunk-67UTNCNR.js";import"./chunk-DNF3KB65.js";import{d as Z,f as oe,h as ie,l as ae}from"./chunk-X26DMKJ5.js";import{G as te,I as ne}from"./chunk-MMN5IIWA.js";import"./chunk-ELHSG7JP.js";import{$ as K,T as J,aa as Q,ba as X,ca as Y}from"./chunk-YWIWK6Z2.js";import"./chunk-Y5UHT3JL.js";import{d as H,e as W,f as R,g as U,k as G}from"./chunk-6B63AQUN.js";import"./chunk-E2D3TZVW.js";import{c as F}from"./chunk-LST76K5A.js";import{F as A,p as q,u as V}from"./chunk-YGPLWF7T.js";import{$ as S,Ab as O,Lb as _,Ub as a,Vb as s,Zc as $,_b as B,_c as L,ac as b,bc as p,f as k,fd as N,ib as u,lc as g,mc as y,nb as x,rc as T,sc as z,tc as j,ub as E,wa as C,xa as v}from"./chunk-ZGDVWTOE.js";import"./chunk-OOG5DKLB.js";import"./chunk-PPHF4G7X.js";import"./chunk-N6QPFUM3.js";import"./chunk-WZPESILT.js";import"./chunk-4P4INJPR.js";import"./chunk-4U6PRYVA.js";import"./chunk-FXFZIWDD.js";import"./chunk-CSG5OQLY.js";import"./chunk-VMHM3MLJ.js";import"./chunk-346WV5BY.js";import"./chunk-C5RQ2IC2.js";import"./chunk-42C7ZIID.js";import{a as w,b as D,f as ge,i as I}from"./chunk-6SXTDW4T.js";var o=ge(pe());function ue(r,l){if(r&1){let m=B();a(0,"ion-item",9)(1,"ion-label")(2,"h1"),g(3),s()(),a(4,"button",4),b("click",function(){C(m);let t=p().$implicit,n=p();return v(n.eliminarDemandado(t))}),a(5,"mat-icon",5),g(6,"delete"),s()(),a(7,"button",4),b("click",function(){C(m);let t=p().$implicit,n=p();return v(n.modificarDemandado(t))}),a(8,"mat-icon",5),g(9,"edit"),s()()()}if(r&2){let m=p().$implicit;u(3),y(m.nombre)}}function fe(r,l){if(r&1&&(a(0,"ion-item-sliding",9),O(1,ue,10,1,"ion-item",8),s()),r&2){let m=p();u(),_("ngIf",m.hayDemandados&&m.demandados.length>0)}}function he(r,l){if(r&1&&(a(0,"ion-item",9)(1,"ion-label",10),g(2),s()()),r&2){let m=p();u(2),y(m.texto)}}var tt=(()=>{let l=class l{constructor(e,t,n,i,d){this.dialog=i,this.router=d,this.demandados=[],this.demandadosOriginales=[],this.localidades=[],this.hayDemandados=!0,this.busqueda="",this.busquedaAnterior="",this.texto="",this.destroy$=new k,this.demandadosService=e,this.expedientesService=t,this.LocalidadesService=n}ngOnInit(){this.busqueda==""&&(this.cargarDemandados(),this.obtenerLocalidades())}cargarDemandados(){this.demandadosService.getDemandados().subscribe(e=>{this.demandados=e,this.demandadosOriginales=[...e],this.hayDemandados=this.demandados.length>0},e=>{console.error("Error al obtener demandados:",e)},()=>{this.timeoutId=setTimeout(()=>{this.cargarDemandados()},5e3)})}obtenerLista(){this.demandadosService.getDemandados().pipe(S(this.destroy$)).subscribe(e=>{this.demandados=e,this.demandadosOriginales=[...e],this.hayDemandados=this.demandados.length>0},e=>{console.error("Error al obtener demandados:",e)})}goTo(e){this.router.navigate([e])}obtenerDemandados(){this.getDemandados$=this.demandadosService.getDemandados().subscribe(e=>{this.demandados=e,this.demandadosOriginales=[...e],this.hayDemandados=this.demandados.length>0},e=>{console.error("Error al obtener demandados:",e)})}obtenerLocalidades(){this.getLocalidades$=this.LocalidadesService.getLocalidades().subscribe(e=>{this.localidades=e},e=>{console.error("Error al obtener clientes:",e)})}buscar(){return I(this,null,function*(){this.demandadosService.searchDemandados(this.busqueda).subscribe(e=>{this.demandados=e,this.demandadosOriginales=[...e],this.hayDemandados=this.demandados.length>0,this.texto="No se encontraron demandados"},e=>{console.error("Error al obtener demandados:",e)})})}agregarDemandado(){let e=this.localidades.map(t=>`<option value="${t.id}">${t.localidad}</option>`).join("");o.default.fire({title:"Agregar Demandado",html:`
      <style>
        .input-estandar {
          width: 100%;
          background-color: white;
          color: black;
          height: 40px;
          padding: 0 10px;
          border: 1px solid #d9d9d9;
          border-radius: 4px;
          font-size: 16px;
          box-sizing: border-box;
        }
        .checkbox-container {
          display: flex;
          align-items: center;
          margin-top: 4px;
        }
        .checkbox-container input[type="checkbox"] {
          width: 18px;
          height: 18px;
          margin-right: 8px;
          accent-color: white;
        }
      </style>

      <div style="display: flex; flex-direction: column; gap: 12px; text-align: left; margin-top: 10px;">
        <input id="nombre" class="input-estandar" placeholder="Nombre del demandado" />
        <input id="direccion" class="input-estandar" placeholder="Direcci\xF3n" />
        <select id="localidad_id" class="input-estandar">
          <option value="">Seleccione localidad</option>
          ${e}
        </select>
        <div class="checkbox-container">
          <input type="checkbox" id="esOficio" />
          <label for="esOficio" style="font-size: 14px; color: black;">\xBFEs oficiado?</label>
        </div>
      </div>
    `,background:"white",focusConfirm:!1,showCancelButton:!0,confirmButtonText:"Agregar",cancelButtonText:"Cancelar",preConfirm:()=>{let t=document.getElementById("nombre").value.trim(),n=document.getElementById("direccion").value.trim(),i=+document.getElementById("localidad_id").value,d=document.getElementById("esOficio").checked;return!t||!n||!i?(o.default.showValidationMessage("Todos los campos son obligatorios"),null):{nombre:t,direccion:n,localidad_id:i,esOficio:d}}}).then(t=>{if(t.isConfirmed&&t.value){let{nombre:n,direccion:i,localidad_id:d,esOficio:c}=t.value,f={id:"",nombre:n,direccion:i,localidad_id:d,estado:"en gesti\xF3n",esOficio:c};this.demandadosService.addDemandado(f).subscribe({next:()=>{this.cargarDemandados(),o.default.fire({toast:!0,position:"top-end",icon:"success",title:"Demandado agregado correctamente",showConfirmButton:!1,timer:2e3})},error:h=>{console.error("Error al agregar el demandado:",h),o.default.fire({toast:!0,title:"Error",text:"Hubo un problema al agregar al demandado. Intenta nuevamente.",icon:"error"})}})}})}modificarDemandado(e){var i,d;let t=this.localidades.map(c=>`
      <option value="${c.id}" ${c.id.toString()===String(e.localidad_id)?"selected":""}>
        ${c.localidad}
      </option>
    `).join(""),n=e.esOficio?"checked":"";o.default.fire({title:"Modificar Demandado",html:`
      <style>
        .input-estandar {
          width: 100%;
          background-color: white;
          color: black;
          height: 40px;
          padding: 0 10px;
          border: 1px solid #d9d9d9;
          border-radius: 4px;
          font-size: 16px;
          box-sizing: border-box;
        }
        .checkbox-container {
          display: flex;
          align-items: center;
          margin-top: 4px;
        }
        .checkbox-container input[type="checkbox"] {
          width: 18px;
          height: 18px;
          margin-right: 8px;
          accent-color: white;
        }
      </style>

      <div style="display: flex; flex-direction: column; gap: 12px; text-align: left; margin-top: 10px;">
        <input id="nombre" class="input-estandar" placeholder="Nombre" value="${(i=e.nombre)!=null?i:""}">
        <input id="direccion" class="input-estandar" placeholder="Direcci\xF3n" value="${(d=e.direccion)!=null?d:""}">
        <select id="localidad" class="input-estandar">
          <option value="">Seleccione localidad</option>
          ${t}
        </select>
        <div class="checkbox-container">
          <input type="checkbox" id="esOficio" ${n}>
          <label for="esOficio" style="font-size: 14px; color: black;">\xBFEs oficiado?</label>
        </div>
      </div>
    `,background:"white",focusConfirm:!1,showCancelButton:!0,confirmButtonText:"Modificar",cancelButtonText:"Cancelar",preConfirm:()=>{let c=document.getElementById("nombre").value.trim(),f=document.getElementById("direccion").value.trim(),h=+document.getElementById("localidad").value,M=document.getElementById("esOficio").checked;return!c||!f||!h?(o.default.showValidationMessage("Todos los campos son obligatorios"),null):{nombre:c,direccion:f,localidad_id:h,esOficio:M}}}).then(c=>{if(c.isConfirmed&&c.value){let{nombre:f,direccion:h,localidad_id:M,esOficio:le}=c.value,P=D(w({},e),{nombre:f,direccion:h,localidad_id:M,esOficio:le});this.demandadosService.actualizarDemandado(e.id,P).subscribe({next:()=>{this.cargarDemandados(),o.default.fire({toast:!0,title:"Demandado modificado",text:`Se modific\xF3 a ${P.nombre} correctamente.`,icon:"success"})},error:me=>{console.error("Error al modificar el demandado:",me),o.default.fire({toast:!0,title:"Error",text:"Hubo un problema al modificar al demandado. Intenta nuevamente.",icon:"error"})}})}})}eliminarDemandado(e){o.default.fire({toast:!0,title:"\xBFEst\xE1s seguro?",text:"No podr\xE1s revertir esto.",icon:"warning",showCancelButton:!0,confirmButtonText:"S\xED, eliminar",cancelButtonText:"No, cancelar",reverseButtons:!0}).then(t=>{if(t.isConfirmed){if(!e.id){o.default.fire({toast:!0,icon:"error",title:"Error",text:"El demandado no tiene un ID v\xE1lido."});return}this.expedientesService.getExpedientesPorDemandado(e.id).subscribe(n=>{if(n.length>0){o.default.fire({toast:!0,icon:"error",title:"No se puede eliminar",text:"Este demandado est\xE1 asociado a un expediente en gesti\xF3n."});return}e.estado="eliminado",this.demandadosService.actualizarDemandado(e.id,e).subscribe(i=>{console.log("Demandado actualizado:",i),this.cargarDemandados(),o.default.fire({toast:!0,position:"top-end",icon:"success",title:"Demandado eliminado correctamente.",showConfirmButton:!1,timer:3e3})},i=>{console.error("Error al actualizar demandado:",i),o.default.fire({toast:!0,icon:"error",title:"Error",text:"No se pudo eliminar el demandado."})})},n=>{console.error("Error al verificar expedientes:",n),o.default.fire({toast:!0,icon:"info",title:"No hay expedientes en gesti\xF3n",text:"El demandado no est\xE1 asociado a ning\xFAn expediente en gesti\xF3n."})})}else t.dismiss===o.default.DismissReason.cancel&&o.default.fire({toast:!0,position:"top-end",icon:"error",title:"Cancelaste la eliminaci\xF3n.",showConfirmButton:!1,timer:3e3})})}};l.\u0275fac=function(t){return new(t||l)(x(ce),x(de),x(se),x(re),x(F))},l.\u0275cmp=E({type:l,selectors:[["app-demandado"]],decls:18,vars:3,consts:[[1,"content","mat-elevation-z8"],[1,"lista-clientes"],[1,"toolbar"],["placeholder","Buscar por nombre",1,"input-busqueda",3,"ngModelChange","ngModel"],["mat-button","",1,"list-button",3,"click"],[2,"color","#ffffff"],["mat-button","",1,"list-button"],["class","cliente",4,"ngFor","ngForOf"],["class","cliente",4,"ngIf"],[1,"cliente"],["text-center",""]],template:function(t,n){t&1&&(a(0,"div",0)(1,"ion-list",1)(2,"div",2)(3,"ion-input",3),j("ngModelChange",function(d){return z(n.busqueda,d)||(n.busqueda=d),d}),b("ngModelChange",function(){return n.buscar()}),s(),a(4,"button",4),b("click",function(){return n.agregarDemandado()}),a(5,"mat-icon",5),g(6,"backup_table"),s(),a(7,"span",5),g(8,"Agregar demandado"),s()(),a(9,"button",6)(10,"mat-icon",5),g(11,"download"),s()(),a(12,"button",6)(13,"mat-icon",5),g(14,"more_vert"),s()()(),a(15,"div"),O(16,fe,2,1,"ion-item-sliding",7)(17,he,3,1,"ion-item",8),s()()()),t&2&&(u(3),T("ngModel",n.busqueda),u(13),_("ngForOf",n.demandados),u(),_("ngIf",!n.hayDemandados&&n.demandados.length<=0))},dependencies:[G,N,$,L,A,q,V,U,W,R,H,Z,Q,K,te,ne,J,oe,Y,X,ie,ee,ae],styles:['@charset "UTF-8";mat-toolbar[_ngcontent-%COMP%]{background:#004a9f;color:#fff}mat-sidenav[_ngcontent-%COMP%]{margin:16px;width:200px;border-right:none;background:#002b5c;color:#fff;border-radius:10px;padding:16px;text-align:center}.content[_ngcontent-%COMP%]{height:calc(100vh - 98px);border-radius:10px;margin:16px 16px 16px 32px;display:flex;justify-content:center;align-items:center;font-size:2rem;color:#d3d3d3}mat-sidenav-container[_ngcontent-%COMP%]{height:calc(100vh - 65px)}.menu-button[_ngcontent-%COMP%]{width:100%;display:flex;align-items:center;justify-content:flex-start;font-size:1rem}.menu-button[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{margin-right:8px}.avatar[_ngcontent-%COMP%]{margin-top:16px;width:100px;height:100px;border-radius:50%}.name[_ngcontent-%COMP%]{margin-top:8px;font-weight:400}.designation[_ngcontent-%COMP%]{margin-top:2px;font-size:.7rem;color:#d3d3d3}mat-divider[_ngcontent-%COMP%]{margin-top:16px;margin-bottom:16px;background-color:#ffffff80}table[_ngcontent-%COMP%]{width:100%;border-collapse:collapse}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{border:1px solid #ebd248;padding:8px;text-align:left;background-color:#030303}th[_ngcontent-%COMP%]{background-color:#030303}.icon-back[_ngcontent-%COMP%]{margin-right:10px;margin-left:10px;width:40px}ion-content[_ngcontent-%COMP%]{--background: none;background-color:#000}.contenedor-imagen[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center;height:100vh}.contenedor-imagen[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{max-width:100%;max-height:100%}.contenedor-card[_ngcontent-%COMP%]{display:flex;justify-content:center;width:100%}ion-card-content[_ngcontent-%COMP%]{padding:10px;display:flex;flex-direction:row;justify-content:end;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;max-width:100%}.btn-eliminar[_ngcontent-%COMP%]{background-size:20px;padding-left:30px}.lista-clientes[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;width:calc(100% - 270px);height:80vh;border-radius:15px;box-shadow:0 4px 8px #dd63631a;overflow:hidden;background-color:#002b5c}ion-content[_ngcontent-%COMP%]{padding-top:0;padding-right:100%}.button-icon[_ngcontent-%COMP%]{width:24px;height:24px;margin-right:8px;vertical-align:middle}.toolbar[_ngcontent-%COMP%]   ion-text[_ngcontent-%COMP%]{flex-grow:1;text-align:left}.toolbar[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%]{white-space:nowrap}.menu-button[_ngcontent-%COMP%]{white-space:nowrap}.toolbar[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}.input-busqueda[_ngcontent-%COMP%]{flex-grow:1;margin-right:10px;margin-left:10px;--padding-start: 15px;background-color:#015dbb;border-radius:15px}.list-button[_ngcontent-%COMP%]{width:auto;padding:8px 16px;font-size:1rem;display:flex;align-items:center;justify-content:center;text-transform:uppercase;font-weight:700;cursor:pointer;height:auto}.toolbar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-left:auto}ion-item[_ngcontent-%COMP%]{background-color:#00f}.titulo-expediente[_ngcontent-%COMP%]{font-size:1.4rem;font-weight:700;color:#333;margin-bottom:5px}.clientes-container[_ngcontent-%COMP%]{padding:5px;border-left:3px solid #4CAF50;margin-left:10px;animation:_ngcontent-%COMP%_fadeIn .5s ease-in-out}.cliente-nombre[_ngcontent-%COMP%]{font-size:1rem;font-weight:500;color:#4caf50;margin:3px 0;opacity:.9;transition:transform .3s ease-in-out}.cliente-nombre[_ngcontent-%COMP%]:hover{transform:translate(5px);color:#388e3c}@keyframes _ngcontent-%COMP%_fadeIn{0%{opacity:0;transform:translate(-10px)}to{opacity:1;transform:translate(0)}}.cliente-item[_ngcontent-%COMP%]{background-color:red}ion-item.cliente[_ngcontent-%COMP%]{background-color:#f0f0f0!important}ion-item.cliente[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{color:#fff}ion-item.cliente[_ngcontent-%COMP%]   h6[_ngcontent-%COMP%]{color:#666}.lista-clientes[_ngcontent-%COMP%]{--background: #002b5c;background-color:var(--background)}.cliente[_ngcontent-%COMP%]{--ion-item-background: #002b5c;margin-bottom:8px}.lista-clientes[_ngcontent-%COMP%]{overflow-y:auto}.lista-clientes-container[_ngcontent-%COMP%]{max-height:400px;overflow-y:auto}']});let r=l;return r})();export{tt as DemandadoPage};

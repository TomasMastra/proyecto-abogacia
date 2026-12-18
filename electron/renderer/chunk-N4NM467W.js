import{a as le}from"./chunk-4QIVA3W7.js";import{a as se}from"./chunk-4QOASFTB.js";import{a as re}from"./chunk-VB3INMEG.js";import{c as de}from"./chunk-FJ7WOPB4.js";import{a as ue}from"./chunk-5DSALEDD.js";import{b as ce}from"./chunk-LN4ALRNQ.js";import"./chunk-KYJAO5LH.js";import{b as ee,d as oe,h as ie,l as ae}from"./chunk-JJBNH5TW.js";import{H as Y,x as X}from"./chunk-6FMH65ED.js";import"./chunk-5WCH46BM.js";import{R as K,S as Q,aa as Z,ba as te,ca as ne}from"./chunk-3P4HQSW4.js";import"./chunk-Y5UHT3JL.js";import{c as R,d as U,e as G,f as J}from"./chunk-EG2QLH4W.js";import"./chunk-UYYXUUMF.js";import{b as q}from"./chunk-LS3CXNYP.js";import{$a as O,Fc as V,Hb as g,Ib as B,Jb as T,Jc as A,Ka as u,Nb as z,Oa as x,Ob as j,Oc as H,Pb as $,V as k,Va as S,Zc as W,f as I,fb as _,ma as C,mc as L,na as v,nc as N,ob as a,pb as s,ub as E,uc as F,wb as b,xb as p}from"./chunk-46RTWUYA.js";import"./chunk-5OWOWQ7B.js";import"./chunk-7G3TGJZB.js";import"./chunk-WGM3HUVI.js";import"./chunk-AI6CC5FX.js";import"./chunk-4U6PRYVA.js";import"./chunk-DTVZECIZ.js";import"./chunk-CDYJ4NLF.js";import"./chunk-GY7VVEAB.js";import"./chunk-42C7ZIID.js";import{a as P,b as w,e as pe,g as D}from"./chunk-XYZJG5I5.js";var o=pe(ue());function fe(r,l){if(r&1){let m=E();a(0,"ion-item",9)(1,"div",10)(2,"h1",11),g(3),s(),a(4,"div",12)(5,"button",4),b("click",function(){C(m);let t=p().$implicit,n=p();return v(n.eliminarDemandado(t))}),a(6,"mat-icon",5),g(7,"delete"),s()(),a(8,"button",4),b("click",function(){C(m);let t=p().$implicit,n=p();return v(n.modificarDemandado(t))}),a(9,"mat-icon",5),g(10,"edit"),s()()()()()}if(r&2){let m=p().$implicit;u(3),T(" ",m.nombre," ")}}function he(r,l){if(r&1&&(a(0,"ion-item-sliding",9),O(1,fe,11,1,"ion-item",8),s()),r&2){let m=p();u(),_("ngIf",m.hayDemandados&&m.demandados.length>0)}}function xe(r,l){if(r&1&&(a(0,"ion-item",9)(1,"ion-label",13),g(2),s()()),r&2){let m=p();u(2),B(m.texto)}}var ot=(()=>{let l=class l{constructor(e,t,n,i,d){this.dialog=i,this.router=d,this.demandados=[],this.demandadosOriginales=[],this.localidades=[],this.hayDemandados=!0,this.busqueda="",this.busquedaAnterior="",this.texto="",this.destroy$=new I,this.demandadosService=e,this.expedientesService=t,this.LocalidadesService=n}ngOnInit(){this.busqueda==""&&(this.cargarDemandados(),this.obtenerLocalidades())}cargarDemandados(){this.demandadosService.getDemandados().subscribe(e=>{this.demandados=e,this.demandadosOriginales=[...e],this.hayDemandados=this.demandados.length>0},e=>{console.error("Error al obtener demandados:",e)},()=>{this.timeoutId=setTimeout(()=>{this.cargarDemandados()},5e3)})}obtenerLista(){this.demandadosService.getDemandados().pipe(k(this.destroy$)).subscribe(e=>{this.demandados=e,this.demandadosOriginales=[...e],this.hayDemandados=this.demandados.length>0},e=>{console.error("Error al obtener demandados:",e)})}goTo(e){this.router.navigate([e])}obtenerDemandados(){this.getDemandados$=this.demandadosService.getDemandados().subscribe(e=>{this.demandados=e,this.demandadosOriginales=[...e],this.hayDemandados=this.demandados.length>0},e=>{console.error("Error al obtener demandados:",e)})}obtenerLocalidades(){this.getLocalidades$=this.LocalidadesService.getLocalidades().subscribe(e=>{this.localidades=e},e=>{console.error("Error al obtener clientes:",e)})}buscar(){return D(this,null,function*(){this.demandadosService.searchDemandados(this.busqueda).subscribe(e=>{this.demandados=e,this.demandadosOriginales=[...e],this.hayDemandados=this.demandados.length>0,this.texto="No se encontraron demandados"},e=>{console.error("Error al obtener demandados:",e)})})}agregarDemandado(){let e=this.localidades.map(t=>`<option value="${t.id}">${t.localidad}</option>`).join("");o.default.fire({title:"Agregar Demandado",html:`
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
    `,background:"white",focusConfirm:!1,showCancelButton:!0,confirmButtonText:"Modificar",cancelButtonText:"Cancelar",preConfirm:()=>{let c=document.getElementById("nombre").value.trim(),f=document.getElementById("direccion").value.trim(),h=+document.getElementById("localidad").value,M=document.getElementById("esOficio").checked;return!c||!f||!h?(o.default.showValidationMessage("Todos los campos son obligatorios"),null):{nombre:c,direccion:f,localidad_id:h,esOficio:M}}}).then(c=>{if(c.isConfirmed&&c.value){let{nombre:f,direccion:h,localidad_id:M,esOficio:me}=c.value,y=w(P({},e),{nombre:f,direccion:h,localidad_id:M,esOficio:me});this.demandadosService.actualizarDemandado(e.id,y).subscribe({next:()=>{this.cargarDemandados(),o.default.fire({toast:!0,title:"Demandado modificado",text:`Se modific\xF3 a ${y.nombre} correctamente.`,icon:"success"})},error:ge=>{console.error("Error al modificar el demandado:",ge),o.default.fire({toast:!0,title:"Error",text:"Hubo un problema al modificar al demandado. Intenta nuevamente.",icon:"error"})}})}})}eliminarDemandado(e){o.default.fire({toast:!0,title:"\xBFEst\xE1s seguro?",text:"No podr\xE1s revertir esto.",icon:"warning",showCancelButton:!0,confirmButtonText:"S\xED, eliminar",cancelButtonText:"No, cancelar",reverseButtons:!0}).then(t=>{if(t.isConfirmed){if(!e.id){o.default.fire({toast:!0,icon:"error",title:"Error",text:"El demandado no tiene un ID v\xE1lido."});return}this.expedientesService.getExpedientesPorDemandado(e.id).subscribe(n=>{if(n.length>0){o.default.fire({toast:!0,icon:"error",title:"No se puede eliminar",text:"Este demandado est\xE1 asociado a un expediente en gesti\xF3n."});return}e.estado="eliminado",this.demandadosService.actualizarDemandado(e.id,e).subscribe(i=>{console.log("Demandado actualizado:",i),this.cargarDemandados(),o.default.fire({toast:!0,position:"top-end",icon:"success",title:"Demandado eliminado correctamente.",showConfirmButton:!1,timer:3e3})},i=>{console.error("Error al actualizar demandado:",i),o.default.fire({toast:!0,icon:"error",title:"Error",text:"No se pudo eliminar el demandado."})})},n=>{console.error("Error al verificar expedientes:",n),o.default.fire({toast:!0,icon:"info",title:"No hay expedientes en gesti\xF3n",text:"El demandado no est\xE1 asociado a ning\xFAn expediente en gesti\xF3n."})})}else t.dismiss===o.default.DismissReason.cancel&&o.default.fire({toast:!0,position:"top-end",icon:"error",title:"Cancelaste la eliminaci\xF3n.",showConfirmButton:!1,timer:3e3})})}};l.\u0275fac=function(t){return new(t||l)(x(se),x(ce),x(le),x(de),x(q))},l.\u0275cmp=S({type:l,selectors:[["app-demandado"]],decls:18,vars:3,consts:[[1,"content","mat-elevation-z8"],[1,"lista-clientes"],[1,"toolbar"],["placeholder","Buscar por nombre",1,"input-busqueda",3,"ngModelChange","ngModel"],["mat-button","",1,"list-button",3,"click"],[2,"color","#ffffff"],["mat-button","",1,"list-button"],["class","cliente",4,"ngFor","ngForOf"],["class","cliente",4,"ngIf"],[1,"cliente"],[2,"width","100%","display","flex","justify-content","space-between","align-items","center"],[2,"margin","0"],[2,"display","flex","gap","8px"],["text-center",""]],template:function(t,n){t&1&&(a(0,"div",0)(1,"ion-list",1)(2,"div",2)(3,"input",3),$("ngModelChange",function(d){return j(n.busqueda,d)||(n.busqueda=d),d}),b("ngModelChange",function(){return n.buscar()}),s(),a(4,"button",4),b("click",function(){return n.agregarDemandado()}),a(5,"mat-icon",5),g(6,"backup_table"),s(),a(7,"span",5),g(8,"Agregar demandado"),s()(),a(9,"button",6)(10,"mat-icon",5),g(11,"download"),s()(),a(12,"button",6)(13,"mat-icon",5),g(14,"more_vert"),s()()(),a(15,"div"),O(16,he,2,1,"ion-item-sliding",7)(17,xe,3,1,"ion-item",8),s()()()),t&2&&(u(3),z("ngModel",n.busqueda),u(13),_("ngForOf",n.demandados),u(),_("ngIf",!n.hayDemandados&&n.demandados.length<=0))},dependencies:[F,L,N,W,V,A,H,J,U,G,R,ae,Q,K,X,Y,Z,ee,ne,te,oe,re,ie],styles:['@charset "UTF-8";mat-toolbar[_ngcontent-%COMP%]{background:#004a9f;color:#fff}mat-sidenav[_ngcontent-%COMP%]{margin:16px;width:200px;border-right:none;background:#002b5c;color:#fff;border-radius:10px;padding:16px;text-align:center}.content[_ngcontent-%COMP%]{height:calc(100vh - 98px);border-radius:10px;margin:16px 16px 16px 32px;display:flex;justify-content:center;align-items:center;font-size:2rem;font-family:Poppins,sans-serif;color:#d3d3d3}mat-sidenav-container[_ngcontent-%COMP%]{height:calc(100vh - 65px)}.menu-button[_ngcontent-%COMP%]{width:100%;display:flex;align-items:center;justify-content:flex-start;font-size:1rem}.menu-button[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{margin-right:8px}.avatar[_ngcontent-%COMP%]{margin-top:16px;width:100px;height:100px;border-radius:50%}.name[_ngcontent-%COMP%]{margin-top:8px;font-weight:400}.designation[_ngcontent-%COMP%]{margin-top:2px;font-size:.7rem;color:#d3d3d3}mat-divider[_ngcontent-%COMP%]{margin-top:16px;margin-bottom:16px;background-color:#ffffff80}table[_ngcontent-%COMP%]{width:100%;border-collapse:collapse}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{border:1px solid #ebd248;padding:8px;text-align:left;background-color:#030303}th[_ngcontent-%COMP%]{background-color:#030303}.icon-back[_ngcontent-%COMP%]{margin-right:10px;margin-left:10px;width:40px}ion-content[_ngcontent-%COMP%]{--background: none;background-color:#000}.contenedor-imagen[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center;height:100vh}.contenedor-imagen[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{max-width:100%;max-height:100%}.contenedor-card[_ngcontent-%COMP%]{display:flex;justify-content:center;width:100%}ion-card-content[_ngcontent-%COMP%]{padding:10px;display:flex;flex-direction:row;justify-content:end;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;max-width:100%}.btn-eliminar[_ngcontent-%COMP%]{background-size:20px;padding-left:30px}.lista-clientes[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;width:calc(100% - 270px);height:80vh;border-radius:15px;box-shadow:0 4px 8px #dd63631a;overflow:hidden;background-color:#002b5c}ion-content[_ngcontent-%COMP%]{padding-top:0;padding-right:100%}.button-icon[_ngcontent-%COMP%]{width:24px;height:24px;margin-right:8px;vertical-align:middle}.toolbar[_ngcontent-%COMP%]   ion-text[_ngcontent-%COMP%]{flex-grow:1;text-align:left}.toolbar[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%]{white-space:nowrap}.menu-button[_ngcontent-%COMP%]{white-space:nowrap}.toolbar[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}.input-busqueda[_ngcontent-%COMP%]{flex-grow:1;margin-right:10px;margin-left:10px;--padding-start: 15px;background-color:#015dbb;border-radius:15px}.list-button[_ngcontent-%COMP%]{width:auto;padding:8px 16px;font-size:1rem;display:flex;align-items:center;justify-content:center;text-transform:uppercase;font-weight:700;cursor:pointer;height:auto}.toolbar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-left:auto}ion-item[_ngcontent-%COMP%]{background-color:#00f}.titulo-expediente[_ngcontent-%COMP%]{font-size:1.4rem;font-weight:700;color:#333;margin-bottom:5px}.clientes-container[_ngcontent-%COMP%]{padding:5px;border-left:3px solid #4CAF50;margin-left:10px;animation:_ngcontent-%COMP%_fadeIn .5s ease-in-out}.cliente-nombre[_ngcontent-%COMP%]{font-size:1rem;font-weight:500;color:#4caf50;margin:3px 0;opacity:.9;transition:transform .3s ease-in-out}.cliente-nombre[_ngcontent-%COMP%]:hover{transform:translate(5px);color:#388e3c}@keyframes _ngcontent-%COMP%_fadeIn{0%{opacity:0;transform:translate(-10px)}to{opacity:1;transform:translate(0)}}.cliente-item[_ngcontent-%COMP%]{background-color:red}ion-item.cliente[_ngcontent-%COMP%]{background-color:#f0f0f0!important}ion-item.cliente[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{color:#fff}ion-item.cliente[_ngcontent-%COMP%]   h6[_ngcontent-%COMP%]{color:#666}.lista-clientes[_ngcontent-%COMP%]{--background: #002b5c;background-color:var(--background)}.cliente[_ngcontent-%COMP%]{--ion-item-background: #002b5c;margin-bottom:8px}.lista-clientes[_ngcontent-%COMP%]{overflow-y:auto}.lista-clientes-container[_ngcontent-%COMP%]{max-height:400px;overflow-y:auto}']});let r=l;return r})();export{ot as DemandadoPage};

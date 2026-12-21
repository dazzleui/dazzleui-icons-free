const {createElement}=require("react");
const {LinearShapesTicketSimple}=require("../icons/LinearShapesTicketSimple.cjs");
const styles={linear:LinearShapesTicketSimple};
function TicketSimple({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TicketSimple=TicketSimple;

const {createElement}=require("react");
const {LinearEditingPenRuler}=require("../icons/LinearEditingPenRuler.cjs");
const styles={linear:LinearEditingPenRuler};
function PenRuler({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PenRuler=PenRuler;

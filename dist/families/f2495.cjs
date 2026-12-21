const {createElement}=require("react");
const {LinearEditingPenCircle}=require("../icons/LinearEditingPenCircle.cjs");
const styles={linear:LinearEditingPenCircle};
function PenCircle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PenCircle=PenCircle;

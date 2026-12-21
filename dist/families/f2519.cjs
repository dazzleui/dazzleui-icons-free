const {createElement}=require("react");
const {LinearEditingSquareMinus}=require("../icons/LinearEditingSquareMinus.cjs");
const styles={linear:LinearEditingSquareMinus};
function SquareMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareMinus=SquareMinus;

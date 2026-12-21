const {createElement}=require("react");
const {LinearEditingSquareDashed}=require("../icons/LinearEditingSquareDashed.cjs");
const styles={linear:LinearEditingSquareDashed};
function SquareDashed({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareDashed=SquareDashed;

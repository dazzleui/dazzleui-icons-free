const {createElement}=require("react");
const {LinearEditingCircleDashed}=require("../icons/LinearEditingCircleDashed.cjs");
const styles={linear:LinearEditingCircleDashed};
function CircleDashed({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleDashed=CircleDashed;

const {createElement}=require("react");
const {LinearEditingEyeDropperFull}=require("../icons/LinearEditingEyeDropperFull.cjs");
const styles={linear:LinearEditingEyeDropperFull};
function EyeDropperFull({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.EyeDropperFull=EyeDropperFull;

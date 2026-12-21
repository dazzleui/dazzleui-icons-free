const {createElement}=require("react");
const {LinearEditingEyeDropper}=require("../icons/LinearEditingEyeDropper.cjs");
const styles={linear:LinearEditingEyeDropper};
function EyeDropper({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.EyeDropper=EyeDropper;

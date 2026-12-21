const {createElement}=require("react");
const {LinearEditingCrop}=require("../icons/LinearEditingCrop.cjs");
const styles={linear:LinearEditingCrop};
function Crop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Crop=Crop;

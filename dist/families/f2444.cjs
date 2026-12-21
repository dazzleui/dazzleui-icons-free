const {createElement}=require("react");
const {LinearEditingCropSimple}=require("../icons/LinearEditingCropSimple.cjs");
const styles={linear:LinearEditingCropSimple};
function CropSimple({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CropSimple=CropSimple;

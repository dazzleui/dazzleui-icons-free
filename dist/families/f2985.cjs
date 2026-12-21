const {createElement}=require("react");
const {LinearMedicalHealthMaskFace}=require("../icons/LinearMedicalHealthMaskFace.cjs");
const styles={linear:LinearMedicalHealthMaskFace};
function MaskFace({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MaskFace=MaskFace;

const {createElement}=require("react");
const {LinearMedicalHealthWeightScale}=require("../icons/LinearMedicalHealthWeightScale.cjs");
const styles={linear:LinearMedicalHealthWeightScale};
function WeightScale({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WeightScale=WeightScale;

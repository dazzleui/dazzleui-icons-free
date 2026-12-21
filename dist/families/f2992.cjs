const {createElement}=require("react");
const {LinearMedicalHealthSquareH}=require("../icons/LinearMedicalHealthSquareH.cjs");
const styles={linear:LinearMedicalHealthSquareH};
function MedicalHealthSquareH({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MedicalHealthSquareH=MedicalHealthSquareH;

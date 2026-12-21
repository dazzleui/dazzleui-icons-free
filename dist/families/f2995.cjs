const {createElement}=require("react");
const {LinearMedicalHealthSuitcaseMedical}=require("../icons/LinearMedicalHealthSuitcaseMedical.cjs");
const styles={linear:LinearMedicalHealthSuitcaseMedical};
function SuitcaseMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SuitcaseMedical=SuitcaseMedical;

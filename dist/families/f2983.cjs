const {createElement}=require("react");
const {LinearMedicalHealthKitMedical}=require("../icons/LinearMedicalHealthKitMedical.cjs");
const styles={linear:LinearMedicalHealthKitMedical};
function KitMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.KitMedical=KitMedical;

const {createElement}=require("react");
const {LinearBuildingsHospitals}=require("../icons/LinearBuildingsHospitals.cjs");
const styles={linear:LinearBuildingsHospitals};
function Hospitals({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Hospitals=Hospitals;

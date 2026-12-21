const {createElement}=require("react");
const {LinearBuildingsHouseMedicalCheck}=require("../icons/LinearBuildingsHouseMedicalCheck.cjs");
const styles={linear:LinearBuildingsHouseMedicalCheck};
function HouseMedicalCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseMedicalCheck=HouseMedicalCheck;

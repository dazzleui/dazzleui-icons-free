const {createElement}=require("react");
const {LinearBuildingsHouseMedicalFlag}=require("../icons/LinearBuildingsHouseMedicalFlag.cjs");
const styles={linear:LinearBuildingsHouseMedicalFlag};
function HouseMedicalFlag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseMedicalFlag=HouseMedicalFlag;

const {createElement}=require("react");
const {LinearBuildingsHouseMedicalXmark}=require("../icons/LinearBuildingsHouseMedicalXmark.cjs");
const styles={linear:LinearBuildingsHouseMedicalXmark};
function HouseMedicalXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseMedicalXmark=HouseMedicalXmark;

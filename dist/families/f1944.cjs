const {createElement}=require("react");
const {LinearBuildingsHospital}=require("../icons/LinearBuildingsHospital.cjs");
const styles={linear:LinearBuildingsHospital};
function Hospital({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Hospital=Hospital;

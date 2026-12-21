const {createElement}=require("react");
const {LinearBuildingsSchool}=require("../icons/LinearBuildingsSchool.cjs");
const styles={linear:LinearBuildingsSchool};
function School({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.School=School;

const {createElement}=require("react");
const {LinearBuildingsIndustry}=require("../icons/LinearBuildingsIndustry.cjs");
const styles={linear:LinearBuildingsIndustry};
function Industry({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Industry=Industry;

const {createElement}=require("react");
const {LinearBuildingsIndustryWindows}=require("../icons/LinearBuildingsIndustryWindows.cjs");
const styles={linear:LinearBuildingsIndustryWindows};
function IndustryWindows({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.IndustryWindows=IndustryWindows;

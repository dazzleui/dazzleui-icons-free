const {createElement}=require("react");
const {LinearBuildingsLandmark}=require("../icons/LinearBuildingsLandmark.cjs");
const styles={linear:LinearBuildingsLandmark};
function Landmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Landmark=Landmark;

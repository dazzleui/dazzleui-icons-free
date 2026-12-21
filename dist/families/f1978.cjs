const {createElement}=require("react");
const {LinearBuildingsLandmarkDome}=require("../icons/LinearBuildingsLandmarkDome.cjs");
const styles={linear:LinearBuildingsLandmarkDome};
function LandmarkDome({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LandmarkDome=LandmarkDome;

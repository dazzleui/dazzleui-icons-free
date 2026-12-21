const {createElement}=require("react");
const {LinearBuildingsCampground}=require("../icons/LinearBuildingsCampground.cjs");
const styles={linear:LinearBuildingsCampground};
function Campground({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Campground=Campground;

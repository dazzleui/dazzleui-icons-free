const {createElement}=require("react");
const {LinearMapsLocationCrosshairsSlash}=require("../icons/LinearMapsLocationCrosshairsSlash.cjs");
const styles={linear:LinearMapsLocationCrosshairsSlash};
function LocationCrosshairsSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LocationCrosshairsSlash=LocationCrosshairsSlash;

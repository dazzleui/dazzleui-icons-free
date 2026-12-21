const {createElement}=require("react");
const {LinearMapsLocationPinSlash}=require("../icons/LinearMapsLocationPinSlash.cjs");
const styles={linear:LinearMapsLocationPinSlash};
function LocationPinSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LocationPinSlash=LocationPinSlash;

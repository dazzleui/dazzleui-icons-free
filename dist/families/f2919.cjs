const {createElement}=require("react");
const {LinearMapsLocationPinAlt}=require("../icons/LinearMapsLocationPinAlt.cjs");
const styles={linear:LinearMapsLocationPinAlt};
function LocationPinAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LocationPinAlt=LocationPinAlt;

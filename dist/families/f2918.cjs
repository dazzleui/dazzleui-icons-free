const {createElement}=require("react");
const {LinearMapsLocationPinAlt1}=require("../icons/LinearMapsLocationPinAlt1.cjs");
const styles={linear:LinearMapsLocationPinAlt1};
function LocationPinAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LocationPinAlt1=LocationPinAlt1;

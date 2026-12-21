const {createElement}=require("react");
const {LinearMapsMapPin}=require("../icons/LinearMapsMapPin.cjs");
const styles={linear:LinearMapsMapPin};
function MapPin({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MapPin=MapPin;

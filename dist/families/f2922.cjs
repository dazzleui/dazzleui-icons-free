const {createElement}=require("react");
const {LinearMapsLocationPin}=require("../icons/LinearMapsLocationPin.cjs");
const styles={linear:LinearMapsLocationPin};
function LocationPin({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LocationPin=LocationPin;

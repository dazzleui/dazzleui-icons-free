const {createElement}=require("react");
const {LinearMapsMapLocationPin}=require("../icons/LinearMapsMapLocationPin.cjs");
const styles={linear:LinearMapsMapLocationPin};
function MapLocationPin({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MapLocationPin=MapLocationPin;

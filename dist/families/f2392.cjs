const {createElement}=require("react");
const {LinearDevicesTablet}=require("../icons/LinearDevicesTablet.cjs");
const styles={linear:LinearDevicesTablet};
function Tablet({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Tablet=Tablet;

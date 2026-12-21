const {createElement}=require("react");
const {LinearMapsLocationPlus}=require("../icons/LinearMapsLocationPlus.cjs");
const styles={linear:LinearMapsLocationPlus};
function LocationPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LocationPlus=LocationPlus;

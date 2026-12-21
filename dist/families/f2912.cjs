const {createElement}=require("react");
const {LinearMapsLocationArrow}=require("../icons/LinearMapsLocationArrow.cjs");
const styles={linear:LinearMapsLocationArrow};
function LocationArrow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LocationArrow=LocationArrow;

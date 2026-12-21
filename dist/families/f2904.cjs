const {createElement}=require("react");
const {LinearMapsCircleParking}=require("../icons/LinearMapsCircleParking.cjs");
const styles={linear:LinearMapsCircleParking};
function CircleParking({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleParking=CircleParking;

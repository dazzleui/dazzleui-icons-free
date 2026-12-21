const {createElement}=require("react");
const {LinearAutomotiveRocket}=require("../icons/LinearAutomotiveRocket.cjs");
const styles={linear:LinearAutomotiveRocket};
function Rocket({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Rocket=Rocket;

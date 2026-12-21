const {createElement}=require("react");
const {LinearAlertSensor}=require("../icons/LinearAlertSensor.cjs");
const styles={linear:LinearAlertSensor};
function Sensor({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Sensor=Sensor;

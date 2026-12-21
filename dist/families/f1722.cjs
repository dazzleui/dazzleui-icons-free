const {createElement}=require("react");
const {LinearAlertEngineWarning}=require("../icons/LinearAlertEngineWarning.cjs");
const styles={linear:LinearAlertEngineWarning};
function EngineWarning({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.EngineWarning=EngineWarning;

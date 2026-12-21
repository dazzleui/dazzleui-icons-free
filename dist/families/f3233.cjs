const {createElement}=require("react");
const {LinearSpinnersTurnOff}=require("../icons/LinearSpinnersTurnOff.cjs");
const styles={linear:LinearSpinnersTurnOff};
function TurnOff({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TurnOff=TurnOff;

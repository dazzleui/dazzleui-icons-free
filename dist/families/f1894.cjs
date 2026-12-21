const {createElement}=require("react");
const {LinearArrowsSwitchVertical}=require("../icons/LinearArrowsSwitchVertical.cjs");
const styles={linear:LinearArrowsSwitchVertical};
function SwitchVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SwitchVertical=SwitchVertical;

const {createElement}=require("react");
const {LinearArrowsSwitchHorizontal}=require("../icons/LinearArrowsSwitchHorizontal.cjs");
const styles={linear:LinearArrowsSwitchHorizontal};
function SwitchHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SwitchHorizontal=SwitchHorizontal;

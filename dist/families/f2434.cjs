const {createElement}=require("react");
const {LinearEditingBandage}=require("../icons/LinearEditingBandage.cjs");
const styles={linear:LinearEditingBandage};
function Bandage({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Bandage=Bandage;

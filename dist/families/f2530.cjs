const {createElement}=require("react");
const {LinearEditingTrashClock}=require("../icons/LinearEditingTrashClock.cjs");
const styles={linear:LinearEditingTrashClock};
function TrashClock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrashClock=TrashClock;

const {createElement}=require("react");
const {LinearArrowsSortDown}=require("../icons/LinearArrowsSortDown.cjs");
const styles={linear:LinearArrowsSortDown};
function SortDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SortDown=SortDown;

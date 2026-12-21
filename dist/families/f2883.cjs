const {createElement}=require("react");
const {LinearHolidaysTreeDecorated}=require("../icons/LinearHolidaysTreeDecorated.cjs");
const styles={linear:LinearHolidaysTreeDecorated};
function TreeDecorated({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TreeDecorated=TreeDecorated;

const {createElement}=require("react");
const {LinearArrowsCursor}=require("../icons/LinearArrowsCursor.cjs");
const styles={linear:LinearArrowsCursor};
function Cursor({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Cursor=Cursor;

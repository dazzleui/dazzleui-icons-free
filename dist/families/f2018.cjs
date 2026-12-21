const {createElement}=require("react");
const {LinearBusinessGlobeDollar}=require("../icons/LinearBusinessGlobeDollar.cjs");
const styles={linear:LinearBusinessGlobeDollar};
function GlobeDollar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GlobeDollar=GlobeDollar;

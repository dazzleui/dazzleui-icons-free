const {createElement}=require("react");
const {LinearSpinnersSlashFlip}=require("../icons/LinearSpinnersSlashFlip.cjs");
const styles={linear:LinearSpinnersSlashFlip};
function SlashFlip({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SlashFlip=SlashFlip;

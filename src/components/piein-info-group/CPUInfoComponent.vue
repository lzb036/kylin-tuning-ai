<template>

    <div class="main">
        <div class="base-info">
            <div class="head">基础信息</div>
            <div class="base-info-box">
                <span class="text">{{ obj.CPU名称 }}</span>
            </div>
            <div class="base-info-box">
                <span class="text">{{obj.物理CPU个数}}个物理CPU,{{obj.物理核心数}}个物理核心,{{obj.逻辑核心数}}个逻辑核心</span>
            </div>
        </div>

        <el-collapse v-model="activeNames">
            <el-collapse-item title="其他信息" name="1">
                <el-table
                    :data="tableData1"
                    style="width: 100%"
                    :show-header="false">
                    <el-table-column
                        prop="name"
                        label="进程名称"
                        width="100">
                    </el-table-column>
                    <el-table-column
                        prop="rate"
                        label="CPU占用率"
                        width="100">
                    </el-table-column>
                    <el-table-column
                        prop="operator"
                        label="操作">
                    </el-table-column>
                </el-table>
            </el-collapse-item>
            <el-collapse-item title="CPU占用TOP5的进程信息" name="2">
                <el-table
                    :data="tableData2"
                    style="width: 100%">
                    <el-table-column
                        prop="进程名称"
                        label="进程名称"
                        width="150">
                    </el-table-column>
                    <el-table-column
                        prop="CPU使用百分比"
                        label="CPU使用百分比"
                        width="100">
                    </el-table-column>
                    <el-table-column
                        prop="操作"
                        label="操作"
                        cell-class-name="operator-cell">
                    </el-table-column>
                </el-table>
            </el-collapse-item>
        </el-collapse>
    </div>

    

</template>

<script>
export default {
    props:{
        obj:{
            type:Object
        }
    },
    data(){
        return{
            activeNames: [],
            tableData1: [],
            tableData2:[],
        }
    },
    watch:{
        obj(newValue){
            this.tableData2=[]
            newValue.CPU占用Top5进程.forEach(item=>{
                this.tableData2.push({
                    进程名称:item.进程名称,
                    CPU使用百分比:item.CPU使用百分比,
                    操作:"结束"
                })
            })
        }
    }

}
</script>

<style scoped>
.operator-cell {
  color: red;
}
.base-info{
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 10px;
}
.head{
    font-size: 13px;
    margin-left: -10px;
}
.base-info-box{
    display: flex;
    justify-content: space-between;
}
</style>